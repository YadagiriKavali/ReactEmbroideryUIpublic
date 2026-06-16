import React from "react";
import {
  Box, Container, Typography, Link, Divider, Grid,
} from "@mui/material";
import FacebookIcon  from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon   from "@mui/icons-material/YouTube";
import WhatsAppIcon  from "@mui/icons-material/WhatsApp";
import PhoneIcon     from "@mui/icons-material/Phone";
import EmailIcon     from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { useApp }    from "../context/AppContext";

const paymentMethods = ["VISA", "MasterCard", "UPI", "Paytm", "GPay", "PhonePe"];

const FooterLink = ({ children, onClick }) => (
  <Typography onClick={onClick}
    sx={{ color: "#aaa", fontSize: 13, display: "block", mb: 1, cursor: onClick ? "pointer" : "default",
      "&:hover": { color: "#e91e8c" }, transition: "color 0.2s" }}>
    {children}
  </Typography>
);

const SocialBtn = ({ children, href = "#" }) => (
  <Link href={href} target="_blank" rel="noopener noreferrer"
    sx={{ width: 34, height: 34, borderRadius: "50%",
      bgcolor: "rgba(255,255,255,0.08)", display: "flex",
      alignItems: "center", justifyContent: "center", color: "#ccc",
      transition: "background 0.2s, color 0.2s",
      "&:hover": { bgcolor: "#e91e8c", color: "#fff" } }}>
    {children}
  </Link>
);

const Footer = ({ onCartClick }) => {
  const { siteSettings, categories, navigate } = useApp();

  const {
    siteName    = "BEST Embroidery Designs",
    logoText    = "B",
    logoTagline = "Embroidery Designs",
    phone       = "+91 98765 43210",
    whatsapp    = "+91 98765 43210",
    email       = "info@bestembroidery.com",
    address     = "Hyderabad, Telangana, India",
    instagram   = "#",
    facebook    = "#",
    youtube     = "#",
    footerDesc  = "We provide premium quality embroidery designs for sarees, blouses, shirts and all types of outfits.",
  } = siteSettings;

  return (
    <Box component="footer" sx={{ bgcolor: "#1a1a2e", color: "#ccc" }}>
      <Container maxWidth="xl" sx={{ pt: { xs: 5, md: 6 }, pb: 0 }}>
        <Grid container spacing={4}>

          {/* ── Brand — dynamic ── */}
          <Grid item xs={12} md={3}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 1.5 }}>
              <Box sx={{ width: 42, height: 42, borderRadius: "50%",
                border: "2px solid #d4a017", flexShrink: 0,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 18, fontWeight: 900, color: "#e91e8c" }}>
                {logoText.charAt(0).toUpperCase()}
              </Box>
              <Box>
                <Typography sx={{ fontWeight: 800, fontSize: 20,
                  color: "#e91e8c", lineHeight: 1.1,
                  fontFamily: "'Cormorant Garamond', serif" }}>
                  {siteName.split(" ")[0]}
                </Typography>
                <Typography sx={{ fontSize: 9, color: "#aaa",
                  letterSpacing: 2, textTransform: "uppercase" }}>
                  {logoTagline}
                </Typography>
              </Box>
            </Box>
            {/* Dynamic description */}
            <Typography sx={{ fontSize: 12.5, color: "#999", lineHeight: 1.75, mb: 2 }}>
              {footerDesc}
            </Typography>
            {/* Dynamic social links */}
            <Box sx={{ display: "flex", gap: 1 }}>
              <SocialBtn href={facebook}><FacebookIcon  sx={{ fontSize: 16 }} /></SocialBtn>
              <SocialBtn href={instagram}><InstagramIcon sx={{ fontSize: 16 }} /></SocialBtn>
              <SocialBtn href={youtube}><YouTubeIcon   sx={{ fontSize: 16 }} /></SocialBtn>
              <SocialBtn href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`}>
                <WhatsAppIcon sx={{ fontSize: 16 }} />
              </SocialBtn>
            </Box>
          </Grid>

          {/* ── Quick Links ── */}
          <Grid item xs={6} md={2}>
            <Typography sx={{ fontWeight: 700, color: "#fff", fontSize: 14, mb: 2,
              textTransform: "uppercase", letterSpacing: 0.5 }}>
              Quick Links
            </Typography>
            {[
              { label: "Home",       page: "home" },
              { label: "All Designs",page: "designs" },
              { label: "Categories", page: "categories" },
              { label: "Offers",     page: "offers" },
              { label: "About Us",   page: "about" },
              { label: "Contact Us", page: "contact" },
            ].map(l => (
              <FooterLink key={l.page} onClick={() => navigate(l.page)}>
                {l.label}
              </FooterLink>
            ))}
          </Grid>

          {/* ── Dynamic Categories from API ── */}
          <Grid item xs={6} md={2.5}>
            <Typography sx={{ fontWeight: 700, color: "#fff", fontSize: 14, mb: 2,
              textTransform: "uppercase", letterSpacing: 0.5 }}>
              Design Categories
            </Typography>
            {categories.length > 0
              ? categories.slice(0, 6).map(cat => (
                  <FooterLink key={cat.id}
                    onClick={() => navigate("categories")}>
                    {cat.title}
                  </FooterLink>
                ))
              : ["Blouse Designs","Saree Designs","Bridal Designs","Aari Work","Maggam Work","Custom Designs"]
                  .map(l => <FooterLink key={l}>{l}</FooterLink>)
            }
          </Grid>

          {/* ── Policies ── */}
          <Grid item xs={6} md={2}>
            <Typography sx={{ fontWeight: 700, color: "#fff", fontSize: 14, mb: 2,
              textTransform: "uppercase", letterSpacing: 0.5 }}>
              Policies
            </Typography>
            {["Privacy Policy","Terms & Conditions","Cancellation Policy","Refund Policy"].map(l => (
              <FooterLink key={l}>{l}</FooterLink>
            ))}
          </Grid>

          {/* ── Contact — dynamic from siteSettings ── */}
          <Grid item xs={6} md={2.5}>
            <Typography sx={{ fontWeight: 700, color: "#fff", fontSize: 14, mb: 2,
              textTransform: "uppercase", letterSpacing: 0.5 }}>
              Contact Us
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.4 }}>
              {[
                { icon: <PhoneIcon sx={{ fontSize: 14, color: "#e91e8c", flexShrink: 0 }} />,
                  text: phone },
                { icon: <EmailIcon sx={{ fontSize: 14, color: "#e91e8c", flexShrink: 0 }} />,
                  text: email },
                { icon: <LocationOnIcon sx={{ fontSize: 14, color: "#e91e8c", flexShrink: 0, mt: "2px" }} />,
                  text: address },
              ].map((item, i) => (
                <Box key={i} sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
                  {item.icon}
                  <Typography sx={{ fontSize: 12.5, color: "#aaa", lineHeight: 1.5 }}>
                    {item.text}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Grid>
        </Grid>

        {/* ── Bottom bar ── */}
        <Divider sx={{ mt: 4, borderColor: "rgba(255,255,255,0.08)" }} />
        <Box sx={{ py: 2, display: "flex", justifyContent: "space-between",
          alignItems: "center", flexWrap: "wrap", gap: 1.5 }}>
          <Typography sx={{ fontSize: 12, color: "#777" }}>
            © {new Date().getFullYear()} {siteName}. All Rights Reserved.
          </Typography>
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
            {paymentMethods.map(m => (
              <Box key={m}
                sx={{ bgcolor: "rgba(255,255,255,0.1)", borderRadius: "3px",
                  px: 1.2, py: "3px", fontSize: 11, color: "#ccc", fontWeight: 600 }}>
                {m}
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
