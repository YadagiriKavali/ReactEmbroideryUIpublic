import React, { useState } from "react";
import {
  AppBar, Toolbar, Box, Container, Typography, Button, IconButton,
  Badge, Drawer, List, ListItem, ListItemButton, ListItemText,
  Divider, InputBase,
} from "@mui/material";
import MenuIcon               from "@mui/icons-material/Menu";
import SearchIcon             from "@mui/icons-material/Search";
import ShoppingCartIcon       from "@mui/icons-material/ShoppingCart";
import AccountCircleIcon      from "@mui/icons-material/AccountCircle";
import CloseIcon              from "@mui/icons-material/Close";
import KeyboardArrowDownIcon  from "@mui/icons-material/KeyboardArrowDown";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import { useApp } from "../context/AppContext";

const PINK   = "#e91e8c";
const MAROON = "#5a0032";
const GOLD   = "#d4a017";

// ── Nav links (static structure, labels are display-only) ─────────────────────
const NAV_LINKS = [
  { label: "Home",       page: "home" },
  { label: "Designs",    page: "designs",    hasArrow: true },
  { label: "Categories", page: "categories", hasArrow: true },
  { label: "Offers",     page: "offers" },
  { label: "About Us",   page: "about" },
  { label: "Contact Us", page: "contact" },
];

const Navbar = ({ onCartClick }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchKw,   setSearchKw]   = useState("");

  const { cartCount, isAdmin, navigate, currentPage, customer, siteSettings } = useApp();

  // ── Dynamic values from siteSettings ─────────────────────────────────────
  const { siteName = "BEST", logoText = "B", logoTagline = "Embroidery Designs" } = siteSettings;

  const handleSearch = (e) => {
    if (e.key === "Enter" && searchKw.trim()) {
      navigate("designs", { search: searchKw.trim() });
      setSearchOpen(false);
      setSearchKw("");
    }
  };

  const isActive = (page) => {
    if (currentPage === page) return true;
    if (page === "designs" && currentPage === "productDetails") return true;
    return false;
  };

  return (
    <>
      {/* ── AppBar ── */}
      <AppBar position="sticky" elevation={2}
        sx={{ bgcolor: "#fff", color: "#222",
          boxShadow: "0 2px 12px rgba(90,0,50,0.08)" }}>
        <Container maxWidth="xl">
          <Toolbar sx={{ px: { xs: 0 }, height: 68, gap: 1 }}>

            {/* Mobile menu */}
            <IconButton edge="start"
              sx={{ display: { md: "none" }, color: "#222" }}
              onClick={() => setDrawerOpen(true)}>
              <MenuIcon />
            </IconButton>

            {/* ── LOGO — dynamic from siteSettings ── */}
            <Box onClick={() => navigate("home")}
              sx={{ display: "flex", alignItems: "center", gap: 1,
                mr: 2, cursor: "pointer", flexShrink: 0 }}>
              {/* Logo circle with dynamic first letter */}
              <Box sx={{ width: 46, height: 46, borderRadius: "50%",
                border: `2px solid ${GOLD}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 20, fontWeight: 900, color: PINK,
                bgcolor: "#fff",
                boxShadow: "0 2px 8px rgba(233,30,140,0.2)" }}>
                {logoText.charAt(0).toUpperCase()}
              </Box>
              {/* Site name from siteSettings */}
              <Box sx={{ display: { xs: "none", sm: "block" } }}>
                <Typography sx={{ fontWeight: 800, fontSize: 20,
                  color: PINK, lineHeight: 1.1,
                  fontFamily: "'Cormorant Garamond', serif" }}>
                  {siteName.split(" ")[0]}
                </Typography>
                <Typography sx={{ fontSize: 9, color: MAROON,
                  letterSpacing: 2, fontWeight: 600, textTransform: "uppercase" }}>
                  {logoTagline}
                </Typography>
              </Box>
            </Box>

            {/* Search bar */}
            {searchOpen && (
              <Box sx={{ flex: 1, display: "flex", alignItems: "center",
                border: `1.5px solid ${PINK}`, borderRadius: 2, px: 1.5, mx: 1,
                bgcolor: "#fff" }}>
                <InputBase placeholder="Search designs..."
                  value={searchKw}
                  onChange={e => setSearchKw(e.target.value)}
                  onKeyDown={handleSearch}
                  sx={{ flex: 1, fontSize: 14 }}
                  autoFocus />
                <IconButton size="small"
                  onClick={() => { setSearchOpen(false); setSearchKw(""); }}>
                  <CloseIcon fontSize="small" />
                </IconButton>
              </Box>
            )}

            {/* Desktop nav links */}
            {!searchOpen && (
              <Box sx={{ display: { xs: "none", md: "flex" },
                alignItems: "center", gap: 0.5, ml: "auto" }}>
                {NAV_LINKS.map(item => (
                  <Button key={item.page}
                    onClick={() => navigate(item.page)}
                    endIcon={item.hasArrow
                      ? <KeyboardArrowDownIcon sx={{ fontSize: "14px !important" }} />
                      : null}
                    sx={{
                      color:      isActive(item.page) ? PINK : "#222",
                      fontWeight: isActive(item.page) ? 700 : 600,
                      fontSize: 13, px: 1.2, borderRadius: 0,
                      borderBottom: isActive(item.page)
                        ? `2px solid ${PINK}`
                        : "2px solid transparent",
                      "&:hover": { color: PINK, bgcolor: "transparent" },
                      transition: "all 0.2s",
                    }}>
                    {item.label}
                  </Button>
                ))}
              </Box>
            )}

            {/* Right icons */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5,
              ml: searchOpen ? 0 : { xs: "auto", md: 1 } }}>
              <IconButton
                sx={{ color: searchOpen ? PINK : "#222", "&:hover": { color: PINK } }}
                onClick={() => setSearchOpen(v => !v)}>
                <SearchIcon />
              </IconButton>
              <IconButton sx={{ color: "#222", "&:hover": { color: PINK } }}
                onClick={onCartClick}>
                <Badge badgeContent={cartCount} color="error">
                  <ShoppingCartIcon />
                </Badge>
              </IconButton>
              {customer && (
                <IconButton sx={{ color: PINK }} onClick={() => navigate("myorders")}>
                  <AccountCircleIcon />
                </IconButton>
              )}
              <IconButton
                sx={{ color: isAdmin ? PINK : "#bbb", "&:hover": { color: PINK } }}
                onClick={() => navigate(isAdmin ? "admin" : "adminLogin")}>
                <AdminPanelSettingsIcon />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* ── Mobile Drawer ── */}
      <Drawer anchor="left" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 270 }}>
          {/* Drawer header — dynamic siteName */}
          <Box sx={{ display: "flex", alignItems: "center",
            justifyContent: "space-between", p: 2, bgcolor: MAROON }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Box sx={{ width: 38, height: 38, borderRadius: "50%",
                bgcolor: PINK, border: `2px solid ${GOLD}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 18, fontWeight: 900, color: "#fff" }}>
                {logoText.charAt(0).toUpperCase()}
              </Box>
              <Box>
                <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: 15, lineHeight: 1.1 }}>
                  {siteName}
                </Typography>
                <Typography sx={{ color: "rgba(255,255,255,0.6)", fontSize: 10 }}>
                  {logoTagline}
                </Typography>
              </Box>
            </Box>
            <IconButton onClick={() => setDrawerOpen(false)} sx={{ color: "#fff" }}>
              <CloseIcon />
            </IconButton>
          </Box>

          {/* Nav items */}
          <List sx={{ pt: 0 }}>
            {NAV_LINKS.map(item => (
              <ListItem key={item.page} disablePadding>
                <ListItemButton
                  onClick={() => { navigate(item.page); setDrawerOpen(false); }}
                  sx={{
                    py: 1.4,
                    borderLeft: isActive(item.page)
                      ? `4px solid ${PINK}` : "4px solid transparent",
                    bgcolor: isActive(item.page) ? "#fff0f6" : "transparent",
                    "&:hover": { bgcolor: "#fff0f6" },
                  }}>
                  <ListItemText primary={item.label}
                    primaryTypographyProps={{
                      fontWeight: isActive(item.page) ? 700 : 500,
                      color:      isActive(item.page) ? PINK : "#222",
                      fontSize: 14,
                    }} />
                </ListItemButton>
              </ListItem>
            ))}
            <Divider sx={{ my: 1 }} />
            <ListItem disablePadding>
              <ListItemButton
                onClick={() => { navigate("myorders"); setDrawerOpen(false); }}
                sx={{ py: 1.4, "&:hover": { bgcolor: "#fff0f6" } }}>
                <ListItemText primary="📦 My Orders"
                  primaryTypographyProps={{ fontWeight: 600, color: MAROON, fontSize: 14 }} />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton
                onClick={() => { navigate(isAdmin ? "admin" : "adminLogin"); setDrawerOpen(false); }}
                sx={{ py: 1.4, "&:hover": { bgcolor: "#fff0f6" } }}>
                <ListItemText primary="⚙️ Admin Panel"
                  primaryTypographyProps={{ fontWeight: 700, color: PINK, fontSize: 14 }} />
              </ListItemButton>
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;
