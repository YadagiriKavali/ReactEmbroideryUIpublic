import React from "react";
import { Box, Container, Typography, Link } from "@mui/material";
import FavoriteIcon      from "@mui/icons-material/Favorite";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import SupportAgentIcon  from "@mui/icons-material/SupportAgent";
import PhoneIcon         from "@mui/icons-material/Phone";
import InstagramIcon     from "@mui/icons-material/Instagram";
import FacebookIcon      from "@mui/icons-material/Facebook";
import YouTubeIcon       from "@mui/icons-material/YouTube";
import { useApp }        from "../context/AppContext";

const TopBar = () => {
  const { siteSettings } = useApp();
  const { siteName, phone, instagram, facebook, youtube, welcomeMsg } = siteSettings;

  return (
    <Box sx={{ bgcolor: "#5a0032", color: "#fff", py: "6px" }}>
      <Container maxWidth="xl">
        <Box sx={{ display: "flex", justifyContent: "space-between",
          alignItems: "center", flexWrap: "wrap", gap: 1 }}>

          {/* Left — dynamic welcome message */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <FavoriteIcon sx={{ fontSize: 13, color: "#f48fb1" }} />
            <Typography sx={{ fontSize: 12 }}>
              {welcomeMsg || `Welcome to ${siteName}`}
            </Typography>
          </Box>

          {/* Right — dynamic phone + social links */}
          <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 3 }}>
            <Link href="#" underline="none"
              sx={{ color: "#fff", fontSize: 12, display: "flex", alignItems: "center",
                gap: 0.5, "&:hover": { color: "#f0c040" } }}>
              <LocalShippingIcon sx={{ fontSize: 13 }} /> Track Order
            </Link>
            <Link href="#" underline="none"
              sx={{ color: "#fff", fontSize: 12, display: "flex", alignItems: "center",
                gap: 0.5, "&:hover": { color: "#f0c040" } }}>
              <SupportAgentIcon sx={{ fontSize: 13 }} /> Help &amp; Support
            </Link>
            {/* Dynamic phone from siteSettings */}
            <Link href={`tel:${phone}`} underline="none"
              sx={{ color: "#fff", fontSize: 12, display: "flex", alignItems: "center",
                gap: 0.5, "&:hover": { color: "#f0c040" } }}>
              <PhoneIcon sx={{ fontSize: 13 }} /> {phone}
            </Link>

            {/* Dynamic social icons from siteSettings */}
            <Box sx={{ display: "flex", gap: 1 }}>
              {[
                { Icon: InstagramIcon, href: instagram, label: "Instagram" },
                { Icon: FacebookIcon,  href: facebook,  label: "Facebook"  },
                { Icon: YouTubeIcon,   href: youtube,   label: "YouTube"   },
              ].map(({ Icon, href, label }) => (
                <Link key={label} href={href || "#"} target="_blank"
                  rel="noopener noreferrer"
                  sx={{ color: "#fff", "&:hover": { color: "#f0c040" }, transition: "color 0.2s" }}>
                  <Icon sx={{ fontSize: 15 }} />
                </Link>
              ))}
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default TopBar;
