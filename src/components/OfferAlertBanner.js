// ─────────────────────────────────────────────────────────────────────────────
// OfferAlertBanner.js
//
// Shows a popup alert for each active offer that has ShowAlert=true.
// Admin controls this from the Special Offers tab in AdminDashboard.
// Customer can dismiss each alert — dismissed state stored in sessionStorage
// so it does not reappear on page refresh within the same browser session.
// ─────────────────────────────────────────────────────────────────────────────

import React, { useState } from "react";
import {
  Box, Typography, Button, IconButton, Chip,
} from "@mui/material";
import CloseIcon    from "@mui/icons-material/Close";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import { useApp }   from "../context/AppContext";

const PINK   = "#e91e8c";
const MAROON = "#5a0032";

const OfferAlertBanner = () => {
  const { offerAlerts, dismissedOffers, dismissOffer, navigate } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);

  // Filter out already dismissed offers
  const visible = offerAlerts.filter(o => !dismissedOffers.includes(o.id));

  if (!visible.length) return null;

  // Show one offer at a time — cycle through with Next button
  const offer = visible[currentIndex] || visible[0];
  if (!offer) return null;

  const handleDismiss = () => {
    dismissOffer(offer.id);
    // Move to next or close if none left
    if (currentIndex >= visible.length - 1) setCurrentIndex(0);
  };

  const handleViewOffers = () => {
    dismissOffer(offer.id);
    navigate("offers");
  };

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % visible.length;
    setCurrentIndex(nextIdx);
  };

  return (
    // Backdrop
    <Box sx={{
      position:"fixed", inset:0, zIndex:9000,
      background:"rgba(0,0,0,0.55)",
      display:"flex", alignItems:"center", justifyContent:"center",
      p:2,
    }}>
      {/* Alert Card */}
      <Box sx={{
        background:`linear-gradient(135deg, ${offer.color || "#fce4ec"} 0%, #fff 100%)`,
        borderRadius:4,
        p:0, maxWidth:420, width:"100%",
        boxShadow:"0 20px 60px rgba(0,0,0,0.3)",
        border:`2px solid ${offer.iconColor || PINK}30`,
        overflow:"hidden",
        position:"relative",
      }}>
        {/* Header strip */}
        <Box sx={{
          background:`linear-gradient(90deg, ${offer.iconColor || PINK}, ${MAROON})`,
          px:3, py:1.5,
          display:"flex", alignItems:"center", justifyContent:"space-between",
        }}>
          <Box sx={{ display:"flex", alignItems:"center", gap:1 }}>
            <LocalOfferIcon sx={{ color:"#fff", fontSize:18 }} />
            <Typography sx={{ color:"#fff", fontWeight:700, fontSize:13, letterSpacing:"0.06em", textTransform:"uppercase" }}>
              Special Offer
            </Typography>
          </Box>
          <Box sx={{ display:"flex", alignItems:"center", gap:1 }}>
            {visible.length > 1 && (
              <Typography sx={{ color:"rgba(255,255,255,0.75)", fontSize:11 }}>
                {currentIndex + 1}/{visible.length}
              </Typography>
            )}
            <IconButton size="small" onClick={handleDismiss}
              sx={{ color:"rgba(255,255,255,0.8)", "&:hover":{ color:"#fff" } }}>
              <CloseIcon sx={{ fontSize:18 }} />
            </IconButton>
          </Box>
        </Box>

        {/* Body */}
        <Box sx={{ p:3, textAlign:"center" }}>
          {/* Offer icon */}
          <Box sx={{
            width:70, height:70, borderRadius:"50%",
            background:`${offer.iconColor || PINK}18`,
            border:`2px solid ${offer.iconColor || PINK}40`,
            display:"flex", alignItems:"center", justifyContent:"center",
            margin:"0 auto 16px",
            fontSize:32,
          }}>
            <i className={`fa-solid ${offer.icon || "fa-tag"}`}
               style={{ color: offer.iconColor || PINK }} />
          </Box>

          {/* Title */}
          <Typography sx={{
            fontFamily:"'Cormorant Garamond', serif",
            fontWeight:800, fontSize:26, color:MAROON,
            lineHeight:1.2, mb:0.5,
          }}>
            {offer.title}
          </Typography>

          {/* Subtitle */}
          <Typography sx={{ color:"#666", fontSize:14, mb:1.5 }}>
            {offer.subtitle}
          </Typography>

          {/* Alert message (if set) */}
          {offer.alertMessage && (
            <Box sx={{
              bgcolor:`${offer.iconColor || PINK}12`,
              border:`1px solid ${offer.iconColor || PINK}30`,
              borderRadius:2, px:2, py:1, mb:2,
            }}>
              <Typography sx={{ fontSize:13, color:"#444", lineHeight:1.6 }}>
                {offer.alertMessage}
              </Typography>
            </Box>
          )}

          {/* Discount + Code */}
          <Box sx={{ display:"flex", gap:1, justifyContent:"center", flexWrap:"wrap", mb:2.5 }}>
            {offer.discountPercent && (
              <Chip label={`${offer.discountPercent}% OFF`} size="small"
                sx={{ bgcolor:offer.iconColor||PINK, color:"#fff", fontWeight:800, fontSize:13, px:1 }} />
            )}
            {offer.discountCode && (
              <Chip label={`Code: ${offer.discountCode}`} size="small" variant="outlined"
                sx={{ borderColor:offer.iconColor||PINK, color:offer.iconColor||PINK,
                  fontWeight:700, fontSize:12, fontFamily:"monospace" }} />
            )}
            {offer.validUntil && (
              <Chip label={`Ends ${new Date(offer.validUntil).toLocaleDateString()}`}
                size="small"
                sx={{ bgcolor:"#fff8e1", color:"#e65100", fontWeight:600, fontSize:11 }} />
            )}
          </Box>

          {/* Action Buttons */}
          <Box sx={{ display:"flex", gap:1.5, flexDirection:"column" }}>
            <Button fullWidth variant="contained" onClick={handleViewOffers}
              sx={{
                bgcolor: offer.iconColor || PINK,
                "&:hover":{ bgcolor: MAROON },
                fontWeight:700, py:1.2, borderRadius:2, fontSize:14,
              }}>
              View All Offers
            </Button>
            <Box sx={{ display:"flex", gap:1 }}>
              <Button fullWidth variant="outlined" onClick={handleDismiss}
                sx={{
                  borderColor:"#ccc", color:"#888",
                  fontWeight:600, fontSize:12, py:0.8,
                }}>
                Close
              </Button>
              {visible.length > 1 && (
                <Button fullWidth variant="outlined" onClick={handleNext}
                  sx={{
                    borderColor: offer.iconColor || PINK,
                    color: offer.iconColor || PINK,
                    fontWeight:600, fontSize:12, py:0.8,
                  }}>
                  Next Offer →
                </Button>
              )}
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default OfferAlertBanner;
