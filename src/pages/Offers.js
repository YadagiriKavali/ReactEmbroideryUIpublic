import React from "react";
import {
  Box, Container, Typography, Paper, Button, Chip,
} from "@mui/material";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import FlashOnIcon    from "@mui/icons-material/FlashOn";
import PageLayout     from "../components/PageLayout";
import { useApp }     from "../context/AppContext";

const PINK   = "#e91e8c";
const DPINK  = "#c2006e";
const MAROON = "#5a0032";
const GOLD   = "#f0c040";

const Offers = ({ onCartClick }) => {
  const { offers, navigate, siteSettings } = useApp();

  // ── All text loaded dynamically from siteSettings (API / DB) ─────────────
  const {
    festBannerTitle    = "🎉 Festival Season Sale!",
    festBannerSubtitle = "Get 20% OFF on all designs this festive season",
    festBannerCode     = "FEST20",
    festBannerActive   = "true",
    festBannerBtnText  = "Shop Now",
  } = siteSettings;

  // festBannerActive is stored as string "true"/"false" in DB
  const showBanner = festBannerActive === "true" || festBannerActive === true;

  return (
    <PageLayout onCartClick={onCartClick}>
      <Box sx={{ minHeight:"70vh", bgcolor:"#f8f4f0", py:5 }}>
        <Container maxWidth="xl">

          {/* Page header */}
          <Typography variant="h4"
            sx={{ fontWeight:800, color:MAROON, mb:1,
              fontFamily:"'Cormorant Garamond', serif" }}>
            Special Offers
          </Typography>
          <Typography sx={{ color:"#888", mb:4 }}>
            Grab the best deals today!
          </Typography>

          {/* Dynamic offer cards from API */}
          {offers.length > 0 && (
            <Box sx={{ display:"grid",
              gridTemplateColumns:{ xs:"1fr", sm:"repeat(2,1fr)", md:"repeat(4,1fr)" },
              gap:3, mb:5 }}>
              {offers.map(o => (
                <Paper key={o.id}
                  sx={{ p:3, borderRadius:3, textAlign:"center",
                    transition:"box-shadow 0.3s",
                    "&:hover":{ boxShadow:"0 8px 32px rgba(233,30,140,0.15)" } }}>
                  <Box sx={{ width:72, height:72, borderRadius:"50%",
                    bgcolor:o.color, display:"flex", alignItems:"center",
                    justifyContent:"center", mx:"auto", mb:2 }}>
                    <i className={`fa-solid ${o.icon}`}
                      style={{ fontSize:30, color:o.iconColor }} />
                  </Box>
                  <Typography sx={{ fontWeight:800, fontSize:18, color:"#222", mb:0.5 }}>
                    {o.title}
                  </Typography>
                  <Typography sx={{ color:"#888", fontSize:14, mb:2 }}>
                    {o.subtitle}
                  </Typography>
                  <Button variant="contained" size="small"
                    onClick={() => navigate("designs")}
                    sx={{ bgcolor:PINK, "&:hover":{ bgcolor:DPINK },
                      fontWeight:700, borderRadius:5, px:3 }}>
                    Shop Now
                  </Button>
                </Paper>
              ))}
            </Box>
          )}

          {/* ── Festival Banner — 100% Dynamic from siteSettings (DB) ── */}
          {showBanner && (
            <Box sx={{ bgcolor:MAROON, borderRadius:3, p:{ xs:3, md:5 },
              textAlign:"center", position:"relative", overflow:"hidden" }}>

              {/* Decorative circles */}
              <Box sx={{ position:"absolute", top:-50, left:-50, width:180, height:180,
                borderRadius:"50%", bgcolor:"rgba(233,30,140,0.15)",
                pointerEvents:"none" }} />
              <Box sx={{ position:"absolute", bottom:-40, right:-40, width:140, height:140,
                borderRadius:"50%", bgcolor:"rgba(240,192,64,0.1)",
                pointerEvents:"none" }} />

              <Box sx={{ position:"relative", zIndex:1 }}>
                {/* Badge */}
                <Chip
                  label="Limited Time Offer"
                  icon={<FlashOnIcon sx={{ fontSize:"14px !important",
                    color:`${GOLD} !important` }} />}
                  size="small"
                  sx={{ bgcolor:"rgba(240,192,64,0.2)", color:GOLD,
                    fontWeight:700, mb:2,
                    border:`1px solid rgba(240,192,64,0.35)` }} />

                {/* Title — from DB */}
                <Typography variant="h4"
                  sx={{ fontWeight:900, color:GOLD,
                    fontFamily:"'Cormorant Garamond', serif", mb:1.5 }}>
                  {festBannerTitle}
                </Typography>

                {/* Subtitle — from DB */}
                <Typography sx={{ fontSize:{ xs:15, md:18 }, mb:1.5, color:"#f3c0d0" }}>
                  {festBannerSubtitle}
                </Typography>

                {/* Coupon code — from DB (hidden if empty) */}
                {festBannerCode && festBannerCode !== "-" && (
                  <Box sx={{ mb:3 }}>
                    <Typography sx={{ fontSize:13, color:"rgba(255,255,255,0.5)" }}>
                      Use code:
                    </Typography>
                    <Box sx={{ display:"inline-block", mt:0.5,
                      px:2.5, py:0.8, bgcolor:"rgba(240,192,64,0.15)",
                      border:"1.5px dashed rgba(240,192,64,0.5)", borderRadius:2 }}>
                      <Typography sx={{ fontWeight:900, fontSize:20,
                        color:GOLD, letterSpacing:4 }}>
                        {festBannerCode}
                      </Typography>
                    </Box>
                  </Box>
                )}

                {/* Button — text from DB */}
                <Button variant="contained" size="large"
                  onClick={() => navigate("designs")}
                  startIcon={<LocalOfferIcon />}
                  sx={{ bgcolor:PINK, "&:hover":{ bgcolor:DPINK },
                    fontWeight:800, fontSize:16, px:5, py:1.5, borderRadius:5,
                    boxShadow:"0 4px 20px rgba(233,30,140,0.5)" }}>
                  {festBannerBtnText}
                </Button>
              </Box>
            </Box>
          )}

        </Container>
      </Box>
    </PageLayout>
  );
};
export default Offers;
