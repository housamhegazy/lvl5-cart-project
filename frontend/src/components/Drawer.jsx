import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import InboxIcon from "@mui/icons-material/MoveToInbox";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Toolbar from "@mui/material/Toolbar";
import { DarkMode, Home, ShoppingBasket, Sunny } from "@mui/icons-material";
import HomeIcon from "@mui/icons-material/Home";
import { Link, useLocation, useNavigate } from "react-router";
import Badge from "@mui/material/Badge";
import { styled } from "@mui/material/styles";
import IconButton from "@mui/material/IconButton";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { Typography } from "@mui/material";
import { useSelector } from "react-redux";

function ResponsiveDrawer({
  handleDrawerClose,
  handleDrawerTransitionEnd,
  mobileOpen,
  drawerWidth,
  theme,
  handleTheme,
}) {
  const location = useLocation();
  const navigate = useNavigate();
    // @ts-ignore
    const { selectedProducts } = useSelector((state) => state.carttt);


  //styled badge
  const StyledBadge = styled(Badge)(({ theme }) => ({
    "& .MuiBadge-badge": {
      right: -3,
      top: 13,
      border: `2px solid ${(theme.vars ?? theme).palette.background.paper}`,
      padding: "0 4px",
    },
  }));
  //style of selected list
  const SelectedStyle = {
    "&.Mui-selected": {
      backgroundColor:
        theme.palette.mode == "dark"
          ? "rgba(252, 245, 245, 0.23)"
          : "rgba(23, 34, 128, 0.25)", // A subtle grey background
      // color: "primary.main", // Use your theme's primary color for the text
      "&:hover": {
        backgroundColor: "rgba(0, 0, 0, 0.12)", // A slightly darker grey on hover
      },
    },
  };

  //drawer content
  const drawer = (
    <div>
      <Toolbar />
      <IconButton
        onClick={handleTheme}
        sx={{ mx: "auto", display: "block" }}
        color="inherit"
      >
        {theme.palette.mode === "dark" ? <Sunny /> : <DarkMode />}
      </IconButton>
      <Divider />
      <List>
        <ListItemButton
          onClick={() => {
            handleDrawerClose();
            navigate("/");
          }}
          selected={location.pathname === "/"}
          sx={SelectedStyle}
        >
          <ListItemIcon>
            <Home />
          </ListItemIcon>
          <ListItemText primary={"Home"} />
        </ListItemButton>
        <ListItemButton
          onClick={() => {
            handleDrawerClose();
            navigate("/cart");
          }}
          selected={location.pathname === "/cart"}
          sx={SelectedStyle}
        >
          <ListItemIcon>
            <StyledBadge badgeContent={selectedProducts.length || 0} color="secondary">
              <ShoppingCartIcon />
            </StyledBadge>
          </ListItemIcon>
          <ListItemText primary="Cart" />
        </ListItemButton>
      </List>
      <Divider />
      <Box sx={{ position: "absolute", bottom: 0, width: "100%", mb: 2 }}>
        <Typography variant="body2" color="text.secondary" align="center">
          © 2023 Housam Hegazy
        </Typography>
      </Box>
    </div>
  );

  return (
    <Box
      component="nav"
      sx={{ width: { sm: `${drawerWidth}px` }, flexShrink: { sm: 0 } }}
    >
      {/* The implementation can be swapped with js to avoid SEO duplication of links. */}
      <Drawer
        variant="temporary"
        open={mobileOpen} // Mobile drawer open state
        onTransitionEnd={handleDrawerTransitionEnd} // Handle transition end
        onClose={handleDrawerClose} // close drawer when press on any place outside drawer
        sx={{
          display: { xs: "block", sm: "none" },
          "& .MuiDrawer-paper": { boxSizing: "border-box", width: drawerWidth },
        }}
        slotProps={{
          root: {
            keepMounted: true, // Better open performance on mobile.
          },
        }}
      >
        {drawer}
      </Drawer>
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", sm: "block" },
          "& .MuiDrawer-paper": { boxSizing: "border-box", width: drawerWidth },
        }}
        open
      >
        {drawer}
      </Drawer>
    </Box>
  );
}

export default ResponsiveDrawer;
