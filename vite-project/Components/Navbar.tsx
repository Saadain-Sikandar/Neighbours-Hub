import CloseIcon from "@mui/icons-material/Close";
import MenuIcon from "@mui/icons-material/Menu";
import {
    AppBar,
    Avatar,
    Box,
    Button,
    Chip,
    Container,
    Menu,
    MenuItem,
    Toolbar,
    Typography,
} from "@mui/material";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMockState } from "../src/mockState";

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, logout } = useMockState();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleClose();
    logout();
    navigate("/");
  };
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleDrawer = (open: boolean) => {
    setMobileOpen(open);
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          backgroundColor: "white",
          color: "black",
          borderBottom: "1px solid #e5e7eb",
          zIndex: 1000,
        }}
      >
        <Container maxWidth="lg">
          <Toolbar className="flex justify-between items-center py-2">
            {/* Logo */}
            <Box
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => navigate(currentUser ? "/home" : "/")}
            >
              <div className="w-11 h-11 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-black text-xl">
                NH
              </div>

              <Typography
                variant="h6"
                fontWeight="bold"
                color="primary"
                sx={{
                  display: {
                    xs: "none",
                    sm: "block",
                  },
                }}
              >
                NeighbourHub
              </Typography>
            </Box>

            {/* Desktop Navigation */}
            {currentUser && (
              <Box className="hidden md:flex items-center gap-6">
                {(currentUser.role === "Resident" ||
                  currentUser.role === "Provider") && (
                  <>
                    <Typography
                      className="cursor-pointer hover:text-indigo-600"
                      onClick={() => navigate("/home")}
                    >
                      Home
                    </Typography>

                    <Typography
                      className="cursor-pointer hover:text-indigo-600"
                      onClick={() => navigate("/services")}
                    >
                      Services
                    </Typography>

                    <Typography
                      className="cursor-pointer hover:text-indigo-600"
                      onClick={() => navigate("/myrequests")}
                    >
                      My Requests
                    </Typography>
                  </>
                )}

                {currentUser.role === "Moderator" && (
                  <Typography onClick={() => navigate("/moderator")}>
                    Mediate Disputes
                  </Typography>
                )}

                {currentUser.role === "Admin" && (
                  <Typography onClick={() => navigate("/admin")}>
                    Admin Console
                  </Typography>
                )}

                <Typography onClick={() => navigate("/noticeboard")}>
                  Noticeboard
                </Typography>

                <Typography onClick={() => navigate("/messages")}>
                  Messages
                </Typography>

                <Typography onClick={() => navigate("/profile")}>
                  Profile
                </Typography>

                <Typography onClick={() => navigate("/aboutus")}>
                  About Us
                </Typography>
              </Box>
            )}

            {/* Right Side */}
            <Box className="flex items-center gap-2">
              {currentUser && (
                <Chip
                  label={`${currentUser.role} Dashboard`}
                  color={
                    currentUser.role === "Admin"
                      ? "error"
                      : currentUser.role === "Moderator"
                        ? "secondary"
                        : currentUser.role === "Provider"
                          ? "warning"
                          : "success"
                  }
                  size="small"
                  className="hidden md:flex"
                />
              )}

              {/* Desktop User */}
              <Box className="hidden md:flex">
                {currentUser ? (
                  <Box
                    className="flex items-center gap-2 cursor-pointer"
                    onClick={handleMenu}
                  >
                    <Avatar
                      sx={{
                        bgcolor: "#4f46e5",
                      }}
                    >
                      {currentUser.avatar || currentUser.name[0]}
                    </Avatar>

                    <Typography fontWeight="bold">
                      {currentUser.name}
                    </Typography>
                  </Box>
                ) : (
                  <Button variant="contained" onClick={() => navigate("/")}>
                    Sign In
                  </Button>
                )}
              </Box>

              {/* Mobile Hamburger */}
              <IconButton
                onClick={() => toggleDrawer(true)}
                sx={{
                  display: {
                    xs: "flex",
                    md: "none",
                  },
                }}
              >
                <MenuIcon />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Drawer for Mobile  */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => toggleDrawer(false)}
      >
        <Box className="w-72">
          <div className="flex justify-between items-center p-4 border-b">
            <Typography fontWeight="bold">Menu</Typography>

            <IconButton onClick={() => toggleDrawer(false)}>
              <CloseIcon />
            </IconButton>
          </div>

          <List>
            {currentUser && (
              <>
                <ListItemButton onClick={() => navigate("/home")}>
                  <ListItemText primary="Home" />
                </ListItemButton>

                <ListItemButton onClick={() => navigate("/services")}>
                  <ListItemText primary="Services" />
                </ListItemButton>

                <ListItemButton onClick={() => navigate("/myrequests")}>
                  <ListItemText primary="My Requests" />
                </ListItemButton>

                <ListItemButton onClick={() => navigate("/noticeboard")}>
                  <ListItemText primary="Noticeboard" />
                </ListItemButton>

                <ListItemButton onClick={() => navigate("/messages")}>
                  <ListItemText primary="Messages" />
                </ListItemButton>

                <ListItemButton onClick={() => navigate("/profile")}>
                  <ListItemText primary="Profile" />
                </ListItemButton>

                <ListItemButton onClick={() => navigate("/aboutus")}>
                  <ListItemText primary="About Us" />
                </ListItemButton>

                {currentUser.role === "Moderator" && (
                  <ListItemButton onClick={() => navigate("/moderator")}>
                    <ListItemText primary="Disputes Centre" />
                  </ListItemButton>
                )}

                {currentUser.role === "Admin" && (
                  <ListItemButton onClick={() => navigate("/admin")}>
                    <ListItemText primary="Admin Panel" />
                  </ListItemButton>
                )}

                <Box className="p-4">
                  <Chip
                    label={`${currentUser.role} Dashboard`}
                    color={
                      currentUser.role === "Admin"
                        ? "error"
                        : currentUser.role === "Moderator"
                          ? "secondary"
                          : currentUser.role === "Provider"
                            ? "warning"
                            : "success"
                    }
                    className="mb-4"
                  />

                  <Button fullWidth variant="contained" onClick={handleLogout}>
                    Logout
                  </Button>
                </Box>
              </>
            )}

            {!currentUser && (
              <Box className="p-4">
                <Button
                  fullWidth
                  variant="contained"
                  onClick={() => navigate("/")}
                >
                  Sign In
                </Button>
              </Box>
            )}
          </List>
        </Box>
      </Drawer>
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
        <MenuItem
          onClick={() => {
            handleClose();
            navigate("/profile");
          }}
        >
          My Profile
        </MenuItem>

        {currentUser?.role === "Moderator" && (
          <MenuItem
            onClick={() => {
              handleClose();
              navigate("/moderator");
            }}
          >
            Disputes Centre
          </MenuItem>
        )}

        {currentUser?.role === "Admin" && (
          <MenuItem
            onClick={() => {
              handleClose();
              navigate("/admin");
            }}
          >
            Admin Panel
          </MenuItem>
        )}

        <MenuItem onClick={handleLogout}>Logout</MenuItem>
      </Menu>
    </>
  );
};

export default Navbar;
