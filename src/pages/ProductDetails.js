import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Box, Container, Typography, Button, IconButton, Chip,
  Grid, Divider, Rating, Tooltip, Skeleton, Dialog,
  DialogContent, Tabs, Tab, LinearProgress, Snackbar,
  Alert, Breadcrumbs, Link,
} from "@mui/material";

import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon       from "@mui/icons-material/Favorite";
import ShoppingCartIcon   from "@mui/icons-material/ShoppingCart";
import FlashOnIcon        from "@mui/icons-material/FlashOn";
import ShareIcon          from "@mui/icons-material/Share";
import ZoomInIcon         from "@mui/icons-material/ZoomIn";
import ZoomOutIcon        from "@mui/icons-material/ZoomOut";
import CloseIcon          from "@mui/icons-material/Close";
import ChevronLeftIcon    from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon   from "@mui/icons-material/ChevronRight";
import LocalShippingIcon  from "@mui/icons-material/LocalShipping";
import VerifiedIcon       from "@mui/icons-material/Verified";
import CachedIcon         from "@mui/icons-material/Cached";
import SecurityIcon       from "@mui/icons-material/Security";
import StarIcon           from "@mui/icons-material/Star";
import CheckCircleIcon    from "@mui/icons-material/CheckCircle";
import ErrorIcon          from "@mui/icons-material/Error";
import WarningAmberIcon   from "@mui/icons-material/WarningAmber";
import NavigateNextIcon   from "@mui/icons-material/NavigateNext";
import HomeIcon           from "@mui/icons-material/Home";
import DesignServicesIcon from "@mui/icons-material/DesignServices";
import FullscreenIcon     from "@mui/icons-material/Fullscreen";

import PageLayout  from "../components/PageLayout";
import ProductCard from "../components/ProductCard";
import { useApp }  from "../context/AppContext";
import { api }     from "../services/api";

// ── Color tokens ──────────────────────────────────────────────────────────────
const PINK   = "#e91e8c";
const DPINK  = "#c2006e";
const LPINK  = "#fce4ec";
const GOLD   = "#f59e0b";
const GREEN  = "#16a34a";
const ORANGE = "#ea580c";
const GRAY   = "#f8f9fa";
const DARK   = "#1e293b";

const fmt  = (n) => `₹${Number(n).toLocaleString("en-IN")}`;
const disc = (orig, curr) => orig > curr ? Math.round(((orig - curr) / orig) * 100) : 0;

// ─────────────────────────────────────────────────────────────────────────────
// buildImageList — reads productImages[] from API response
//
// API structure:
//   product.productImages = [
//     { id, productId, imageUrl, isPrimary, sortOrder, createdAt },
//     ...
//   ]
//
// Logic:
//   1. If productImages array has items → sort (isPrimary=true first, then sortOrder asc)
//      → extract imageUrl strings
//   2. Fallback → product.image (single string)
// ─────────────────────────────────────────────────────────────────────────────
const buildImageList = (product) => {
  if (!product) return [];

  const raw = product.productImages;

  // Has productImages array with at least one entry
  if (Array.isArray(raw) && raw.length > 0) {
    const sorted = [...raw].sort((a, b) => {
      // isPrimary=true comes first
      if (a.isPrimary === true  && b.isPrimary !== true)  return -1;
      if (a.isPrimary !== true  && b.isPrimary === true)  return  1;
      // then by sortOrder ascending
      return (a.sortOrder ?? 999) - (b.sortOrder ?? 999);
    });
    // extract imageUrl, filter out empty/null
    return sorted.map(i => i.imageUrl).filter(url => url && url.startsWith("http"));
  }

  // Fallback: single image field
  const fallback = product.image;
  if (fallback && typeof fallback === "string") {
    // Some products store comma-separated URLs in the image field
    const parts = fallback.split(",").map(s => s.trim()).filter(Boolean);
    return parts.length > 0 ? parts : [];
  }

  return [];
};

// ─────────────────────────────────────────────────────────────────────────────
// Full-screen Lightbox  (zoom + drag + keyboard + prev/next)
// ─────────────────────────────────────────────────────────────────────────────
const Lightbox = ({ open, onClose, images, idx, onIdx }) => {
  const [zoom,  setZoom]  = useState(1);
  const [pos,   setPos]   = useState({ x: 0, y: 0 });
  const [drag,  setDrag]  = useState(false);
  const [start, setStart] = useState({ x: 0, y: 0, ox: 0, oy: 0 });

  const resetZoom = useCallback(() => { setZoom(1); setPos({ x: 0, y: 0 }); }, []);

  useEffect(() => { if (open) resetZoom(); }, [open, idx, resetZoom]);

  const handleKey = useCallback((e) => {
    if (!open) return;
    if (e.key === "ArrowLeft")  { resetZoom(); onIdx((idx - 1 + images.length) % images.length); }
    if (e.key === "ArrowRight") { resetZoom(); onIdx((idx + 1) % images.length); }
    if (e.key === "Escape")     onClose();
  }, [open, idx, images.length, onIdx, onClose, resetZoom]);

  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleKey]);

  if (!open || !images.length) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth={false} fullScreen
      PaperProps={{ sx: { bgcolor: "rgba(0,0,0,0.97)" } }}>

      {/* ── Top bar ── */}
      <Box sx={{ position:"fixed", top:0, left:0, right:0, zIndex:10,
        display:"flex", alignItems:"center", justifyContent:"space-between",
        px:2.5, py:1.2, bgcolor:"rgba(0,0,0,0.65)", backdropFilter:"blur(8px)" }}>
        <Typography sx={{ color:"#fff", fontWeight:700, fontSize:13 }}>
          📷 {idx + 1} / {images.length}
        </Typography>
        <Box sx={{ display:"flex", gap:1 }}>
          <Tooltip title="Zoom In">
            <IconButton onClick={() => setZoom(z => Math.min(z + 0.5, 5))}
              sx={{ color:"#fff", bgcolor:"rgba(255,255,255,0.15)",
                "&:hover":{ bgcolor:"rgba(255,255,255,0.28)" } }}>
              <ZoomInIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Zoom Out">
            <IconButton onClick={() => setZoom(z => Math.max(z - 0.5, 1))}
              sx={{ color:"#fff", bgcolor:"rgba(255,255,255,0.15)",
                "&:hover":{ bgcolor:"rgba(255,255,255,0.28)" } }}>
              <ZoomOutIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Reset zoom">
            <IconButton onClick={resetZoom}
              sx={{ color:"#fff", bgcolor:"rgba(255,255,255,0.15)", fontSize:12, fontWeight:800,
                "&:hover":{ bgcolor:"rgba(255,255,255,0.28)" } }}>
              1:1
            </IconButton>
          </Tooltip>
          <IconButton onClick={onClose}
            sx={{ color:"#fff", bgcolor:"rgba(233,30,140,0.7)", "&:hover":{ bgcolor:PINK } }}>
            <CloseIcon />
          </IconButton>
        </Box>
      </Box>

      {/* Zoom level pill */}
      {zoom > 1 && (
        <Box sx={{ position:"fixed", top:64, left:"50%", transform:"translateX(-50%)",
          bgcolor:"rgba(233,30,140,0.85)", color:"#fff",
          px:1.5, py:0.3, borderRadius:10, fontSize:12, fontWeight:700, zIndex:11 }}>
          {zoom}×
        </Box>
      )}

      {/* ── Image area ── */}
      <DialogContent
        sx={{ p:0, display:"flex", alignItems:"center", justifyContent:"center",
          height:"100vh", overflow:"hidden", userSelect:"none",
          cursor: zoom > 1 ? (drag ? "grabbing" : "grab") : "default" }}
        onMouseDown={(e) => {
          if (zoom <= 1) return;
          setDrag(true);
          setStart({ x:e.clientX, y:e.clientY, ox:pos.x, oy:pos.y });
        }}
        onMouseMove={(e) => {
          if (!drag) return;
          setPos({ x:start.ox + e.clientX - start.x, y:start.oy + e.clientY - start.y });
        }}
        onMouseUp={() => setDrag(false)}
        onMouseLeave={() => setDrag(false)}>
        <Box component="img"
          src={images[idx]}
          alt={`photo-${idx + 1}`}
          sx={{
            maxWidth:  zoom === 1 ? "80vw" : "none",
            maxHeight: zoom === 1 ? "80vh" : "none",
            width:     zoom > 1  ? `${zoom * 40}vw` : "auto",
            objectFit: "contain",
            transform: `translate(${pos.x}px, ${pos.y}px)`,
            transition: drag ? "none" : "transform 0.15s ease",
            pointerEvents: "none",
            display: "block",
          }} />
      </DialogContent>

      {/* ── Prev / Next arrows ── */}
      {images.length > 1 && (
        <>
          <IconButton
            onClick={() => { resetZoom(); onIdx((idx - 1 + images.length) % images.length); }}
            sx={{ position:"fixed", left:12, top:"50%", transform:"translateY(-50%)",
              bgcolor:"rgba(255,255,255,0.18)", color:"#fff", zIndex:10,
              "&:hover":{ bgcolor:"rgba(255,255,255,0.32)" }, width:52, height:52 }}>
            <ChevronLeftIcon sx={{ fontSize:32 }} />
          </IconButton>
          <IconButton
            onClick={() => { resetZoom(); onIdx((idx + 1) % images.length); }}
            sx={{ position:"fixed", right:12, top:"50%", transform:"translateY(-50%)",
              bgcolor:"rgba(255,255,255,0.18)", color:"#fff", zIndex:10,
              "&:hover":{ bgcolor:"rgba(255,255,255,0.32)" }, width:52, height:52 }}>
            <ChevronRightIcon sx={{ fontSize:32 }} />
          </IconButton>
        </>
      )}

      {/* ── Bottom thumbnail strip ── */}
      {images.length > 1 && (
        <Box sx={{ position:"fixed", bottom:0, left:0, right:0, zIndex:10,
          display:"flex", gap:1, p:1.5, justifyContent:"center",
          bgcolor:"rgba(0,0,0,0.78)", backdropFilter:"blur(8px)",
          overflowX:"auto", flexWrap:"nowrap",
          "&::-webkit-scrollbar":{ height:3 } }}>
          {images.map((url, i) => (
            <Box key={i}
              component="img"
              src={url}
              alt={`thumb-${i + 1}`}
              onClick={() => { resetZoom(); onIdx(i); }}
              sx={{ width:64, height:64, objectFit:"cover", borderRadius:1.5,
                cursor:"pointer", flexShrink:0,
                border: i === idx ? `2.5px solid ${PINK}` : "2.5px solid rgba(255,255,255,0.25)",
                opacity: i === idx ? 1 : 0.55,
                transition:"all 0.2s",
                "&:hover":{ opacity:1, borderColor:"rgba(255,255,255,0.7)" },
              }} />
          ))}
        </Box>
      )}
    </Dialog>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// ImageGallery — left panel of product details
// images = string[]  (already sorted: primary first)
// ─────────────────────────────────────────────────────────────────────────────
const ImageGallery = ({ images, productName }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightbox,  setLightbox]  = useState(false);
  const [zoomed,    setZoomed]    = useState(false);
  const [zoomPos,   setZoomPos]   = useState({ x:50, y:50 });
  const [animating, setAnimating] = useState(false);
  const imgRef     = useRef(null);
  const touchStart = useRef(null);

  // When product changes, reset to first image (primary)
  useEffect(() => { setActiveIdx(0); }, [images]);

  // Change active image with fade animation
  const goTo = (idx) => {
    if (idx === activeIdx || animating) return;
    setAnimating(true);
    setTimeout(() => {
      setActiveIdx(idx);
      setAnimating(false);
    }, 200);
  };

  const prev = () => goTo((activeIdx - 1 + images.length) % images.length);
  const next = () => goTo((activeIdx + 1) % images.length);

  // Mobile swipe
  const onTouchStart = (e) => { touchStart.current = e.touches[0].clientX; };
  const onTouchEnd   = (e) => {
    if (!touchStart.current) return;
    const diff = touchStart.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) diff > 0 ? next() : prev();
    touchStart.current = null;
  };

  // Hover-zoom follows mouse
  const onMouseMove = (e) => {
    if (!imgRef.current) return;
    const r = imgRef.current.getBoundingClientRect();
    setZoomPos({
      x: ((e.clientX - r.left) / r.width)  * 100,
      y: ((e.clientY - r.top)  / r.height) * 100,
    });
  };

  if (!images || images.length === 0) {
    return (
      <Box sx={{ height:350, bgcolor:"#f5f5f5", borderRadius:3,
        display:"flex", alignItems:"center", justifyContent:"center" }}>
        <Typography sx={{ color:"#bbb", fontSize:14 }}>No image available</Typography>
      </Box>
    );
  }

  return (
    <Box>
      {/* ──────────────────────────────────────────
          MAIN IMAGE
      ────────────────────────────────────────── */}
      <Box sx={{ position:"relative", borderRadius:3, overflow:"hidden",
        bgcolor:"#fff", boxShadow:"0 2px 20px rgba(0,0,0,0.08)",
        border:"1px solid #f0f0f0", mb:1.5, userSelect:"none" }}
        onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>

        {/* Zoomable image */}
        <Box
          ref={imgRef}
          onMouseEnter={() => setZoomed(true)}
          onMouseLeave={() => setZoomed(false)}
          onMouseMove={onMouseMove}
          onClick={() => setLightbox(true)}
          sx={{ height:{ xs:300, md:460 }, overflow:"hidden", cursor:"zoom-in",
            position:"relative" }}>

          <Box
            component="img"
            src={images[activeIdx]}
            alt={productName}
            sx={{
              width:"100%", height:"100%", objectFit:"cover", display:"block",
              opacity: animating ? 0 : 1,
              transform: zoomed ? "scale(1.65)" : "scale(1)",
              transformOrigin: zoomed ? `${zoomPos.x}% ${zoomPos.y}%` : "center",
              transition: zoomed ? "none" : "opacity 0.2s ease, transform 0.35s ease",
            }}
            // Broken image fallback
            onError={(e) => { e.target.style.opacity = "0.3"; }}
          />

          {/* Hover-zoom hint */}
          {!zoomed && (
            <Box sx={{ position:"absolute", bottom:12, right:12,
              bgcolor:"rgba(0,0,0,0.6)", backdropFilter:"blur(4px)",
              color:"#fff", px:1.5, py:0.6, borderRadius:10,
              display:"flex", alignItems:"center", gap:0.6, pointerEvents:"none" }}>
              <ZoomInIcon sx={{ fontSize:13 }} />
              <Typography sx={{ fontSize:11, fontWeight:600 }}>
                Hover to zoom · Click to expand
              </Typography>
            </Box>
          )}

          {/* Fullscreen icon */}
          <Tooltip title="Fullscreen view">
            <IconButton
              onClick={(e) => { e.stopPropagation(); setLightbox(true); }}
              sx={{ position:"absolute", top:10, right:10,
                bgcolor:"rgba(0,0,0,0.55)", color:"#fff",
                "&:hover":{ bgcolor:"rgba(0,0,0,0.8)" }, width:34, height:34 }}>
              <FullscreenIcon sx={{ fontSize:18 }} />
            </IconButton>
          </Tooltip>
        </Box>

        {/* Image counter badge — top-left */}
        {images.length > 1 && (
          <Box sx={{ position:"absolute", top:10, left:10,
            bgcolor:"rgba(0,0,0,0.6)", backdropFilter:"blur(4px)",
            color:"#fff", px:1.2, py:0.4, borderRadius:10,
            fontSize:11, fontWeight:700, pointerEvents:"none" }}>
            📷 {activeIdx + 1} / {images.length}
          </Box>
        )}

        {/* Prev / Next nav arrows */}
        {images.length > 1 && (
          <>
            <IconButton size="small"
              onClick={(e) => { e.stopPropagation(); prev(); }}
              sx={{ position:"absolute", left:8, top:"50%", transform:"translateY(-50%)",
                bgcolor:"rgba(255,255,255,0.92)", boxShadow:"0 2px 8px rgba(0,0,0,0.15)",
                "&:hover":{ bgcolor:"#fff" }, width:34, height:34,
                transition:"all 0.2s" }}>
              <ChevronLeftIcon sx={{ fontSize:20 }} />
            </IconButton>
            <IconButton size="small"
              onClick={(e) => { e.stopPropagation(); next(); }}
              sx={{ position:"absolute", right:8, top:"50%", transform:"translateY(-50%)",
                bgcolor:"rgba(255,255,255,0.92)", boxShadow:"0 2px 8px rgba(0,0,0,0.15)",
                "&:hover":{ bgcolor:"#fff" }, width:34, height:34,
                transition:"all 0.2s" }}>
              <ChevronRightIcon sx={{ fontSize:20 }} />
            </IconButton>
          </>
        )}

        {/* Dot indicators (≤ 8 images) */}
        {images.length > 1 && images.length <= 8 && (
          <Box sx={{ position:"absolute", bottom:12, left:"50%",
            transform:"translateX(-50%)", display:"flex", gap:0.7,
            pointerEvents:"none" }}>
            {images.map((_, i) => (
              <Box key={i}
                sx={{ width: i === activeIdx ? 22 : 8, height:8, borderRadius:4,
                  bgcolor: i === activeIdx ? PINK : "rgba(255,255,255,0.75)",
                  transition:"all 0.3s" }} />
            ))}
          </Box>
        )}
      </Box>

      {/* ──────────────────────────────────────────
          THUMBNAIL RAIL
          — shows all productImages as small thumbnails
          — clicking instantly swaps the main image
      ────────────────────────────────────────── */}
      {images.length > 1 && (
        <Box sx={{ display:"flex", gap:1, overflowX:"auto", pb:0.5,
          "&::-webkit-scrollbar":{ height:4 },
          "&::-webkit-scrollbar-thumb":{ bgcolor:"#e0e0e0", borderRadius:4 } }}>
          {images.map((url, i) => (
            <Box
              key={i}
              component="img"
              src={url}
              alt={`thumbnail-${i + 1}`}
              onClick={() => goTo(i)}          // ← click thumbnail → update main image
              sx={{
                width:72, height:72, objectFit:"cover",
                borderRadius:2, flexShrink:0,
                cursor:"pointer",
                // Active thumbnail: pink border + glow
                border: i === activeIdx
                  ? `2.5px solid ${PINK}`
                  : "2.5px solid transparent",
                boxShadow: i === activeIdx
                  ? `0 0 0 2px ${LPINK}, 0 2px 8px rgba(233,30,140,0.18)`
                  : "0 1px 4px rgba(0,0,0,0.08)",
                opacity: i === activeIdx ? 1 : 0.65,
                transition:"all 0.2s ease",
                "&:hover":{ opacity:1, border:`2.5px solid ${PINK}` },
              }}
              onError={(e) => { e.target.style.opacity = "0.2"; }}
            />
          ))}
        </Box>
      )}

      {/* ── Bottom strip: Share + Authentic + All Photos ── */}
      <Box sx={{ display:"flex", gap:1.5, mt:2, flexWrap:"wrap" }}>
        <Button startIcon={<ShareIcon />} size="small" variant="outlined"
          sx={{ borderColor:"#e0e0e0", color:"#666", fontWeight:600, borderRadius:2,
            fontSize:12, "&:hover":{ borderColor:PINK, color:PINK } }}>
          Share
        </Button>
        <Box sx={{ px:1.5, py:0.6, bgcolor:"#fff8e1", borderRadius:2,
          display:"flex", alignItems:"center", gap:0.5 }}>
          <VerifiedIcon sx={{ fontSize:14, color:GOLD }} />
          <Typography sx={{ fontSize:11, color:"#92400e", fontWeight:700 }}>
            100% Authentic
          </Typography>
        </Box>
        {images.length > 1 && (
          <Box onClick={() => setLightbox(true)}
            sx={{ px:1.5, py:0.6, bgcolor:LPINK, borderRadius:2, cursor:"pointer",
              display:"flex", alignItems:"center", gap:0.5,
              "&:hover":{ bgcolor:"#f8bbd0" } }}>
            <ZoomInIcon sx={{ fontSize:14, color:PINK }} />
            <Typography sx={{ fontSize:11, color:PINK, fontWeight:700 }}>
              View All {images.length} Photos
            </Typography>
          </Box>
        )}
      </Box>

      {/* Lightbox */}
      <Lightbox
        open={lightbox}
        onClose={() => setLightbox(false)}
        images={images}
        idx={activeIdx}
        onIdx={(i) => { setActiveIdx(i); }}
      />
    </Box>
  );
};

// ── Stock badge ───────────────────────────────────────────────────────────────
const StockBadge = ({ stock }) => {
  if (stock === 0) return (
    <Box sx={{ display:"flex", alignItems:"center", gap:1 }}>
      <ErrorIcon sx={{ color:"#dc2626", fontSize:18 }} />
      <Typography sx={{ color:"#dc2626", fontWeight:700, fontSize:14 }}>Out of Stock</Typography>
    </Box>
  );
  if (stock <= 5) return (
    <Box>
      <Box sx={{ display:"flex", alignItems:"center", gap:1, mb:0.5 }}>
        <WarningAmberIcon sx={{ color:ORANGE, fontSize:18 }} />
        <Typography sx={{ color:ORANGE, fontWeight:700, fontSize:14 }}>
          Only {stock} left — Order soon!
        </Typography>
      </Box>
      <LinearProgress variant="determinate" value={(stock / 20) * 100}
        sx={{ height:5, borderRadius:4, bgcolor:"#fee2e2",
          "& .MuiLinearProgress-bar":{ bgcolor:ORANGE } }} />
    </Box>
  );
  return (
    <Box sx={{ display:"flex", alignItems:"center", gap:1 }}>
      <CheckCircleIcon sx={{ color:GREEN, fontSize:18 }} />
      <Typography sx={{ color:GREEN, fontWeight:700, fontSize:14 }}>In Stock</Typography>
      <Typography sx={{ color:"#888", fontSize:12 }}>({stock} units)</Typography>
    </Box>
  );
};

// ── Trust strip ───────────────────────────────────────────────────────────────
const TrustStrip = () => (
  <Box sx={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:1.5, mt:3 }}>
    {[
      { icon:<LocalShippingIcon />, label:"Free Delivery",   sub:"Orders above ₹999" },
      { icon:<CachedIcon />,        label:"Easy Returns",    sub:"7-day return policy" },
      { icon:<SecurityIcon />,      label:"Secure Payment",  sub:"100% safe & encrypted" },
      { icon:<VerifiedIcon />,      label:"Genuine Quality", sub:"Handcrafted & verified" },
    ].map((item, i) => (
      <Box key={i} sx={{ display:"flex", alignItems:"flex-start", gap:1,
        p:1.5, bgcolor:"#fafafa", borderRadius:2, border:"1px solid #f0f0f0" }}>
        <Box sx={{ color:PINK, mt:0.2 }}>{item.icon}</Box>
        <Box>
          <Typography sx={{ fontWeight:700, fontSize:12, color:DARK }}>{item.label}</Typography>
          <Typography sx={{ fontSize:11, color:"#888" }}>{item.sub}</Typography>
        </Box>
      </Box>
    ))}
  </Box>
);

// ── Tab panel ─────────────────────────────────────────────────────────────────
const TabPanel = ({ value, index, children }) =>
  value === index ? <Box sx={{ py:3 }}>{children}</Box> : null;

// ── Related products carousel ─────────────────────────────────────────────────
const RelatedCarousel = ({ products, title, onSelect, currentId }) => {
  const ref = useRef(null);
  const scroll = (d) => ref.current?.scrollBy({ left: d * 220, behavior:"smooth" });
  const items = products.filter(p => p.id !== currentId).slice(0, 12);
  if (!items.length) return null;
  return (
    <Box sx={{ mb:4 }}>
      <Box sx={{ display:"flex", alignItems:"center", justifyContent:"space-between", mb:2 }}>
        <Typography sx={{ fontWeight:800, fontSize:20, color:DARK,
          fontFamily:"'Cormorant Garamond', serif" }}>{title}</Typography>
        <Box sx={{ display:"flex", gap:0.5 }}>
          <IconButton size="small" onClick={() => scroll(-1)}
            sx={{ bgcolor:"#f0f0f0", "&:hover":{ bgcolor:LPINK } }}>
            <ChevronLeftIcon />
          </IconButton>
          <IconButton size="small" onClick={() => scroll(1)}
            sx={{ bgcolor:"#f0f0f0", "&:hover":{ bgcolor:LPINK } }}>
            <ChevronRightIcon />
          </IconButton>
        </Box>
      </Box>
      <Box ref={ref} sx={{ display:"flex", gap:2, overflowX:"auto", pb:1,
        scrollSnapType:"x mandatory",
        "&::-webkit-scrollbar":{ height:4 },
        "&::-webkit-scrollbar-thumb":{ bgcolor:"#e0e0e0", borderRadius:4 } }}>
        {items.map(p => {
          const thumb = buildImageList(p)[0] || p.image;
          return (
            <Box key={p.id} onClick={() => onSelect(p)}
              sx={{ minWidth:180, maxWidth:180, flexShrink:0, scrollSnapAlign:"start",
                cursor:"pointer", borderRadius:2.5, overflow:"hidden",
                bgcolor:"#fff", boxShadow:"0 2px 10px rgba(0,0,0,0.07)",
                border:"1px solid #f0f0f0", transition:"all 0.25s",
                "&:hover":{ transform:"translateY(-4px)",
                  boxShadow:"0 8px 24px rgba(233,30,140,0.15)" } }}>
              <Box component="img" src={thumb} alt={p.name}
                sx={{ width:"100%", height:140, objectFit:"cover", display:"block" }} />
              <Box sx={{ p:1.2 }}>
                <Typography sx={{ fontWeight:600, fontSize:12, mb:0.3, color:DARK,
                  overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                  {p.name}
                </Typography>
                <Typography sx={{ fontWeight:800, fontSize:14, color:PINK }}>
                  {fmt(p.price)}
                </Typography>
                <Box sx={{ display:"flex", gap:0.3, mt:0.4 }}>
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} sx={{ fontSize:11,
                      color: i < Math.round(p.rating) ? GOLD : "#e0e0e0" }} />
                  ))}
                </Box>
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

// ── Detail Skeleton ───────────────────────────────────────────────────────────
const DetailSkeleton = () => (
  <Container maxWidth="xl" sx={{ py:4 }}>
    <Grid container spacing={4}>
      <Grid item xs={12} md={5}>
        <Skeleton variant="rectangular" height={460} sx={{ borderRadius:3, mb:1.5 }} />
        <Box sx={{ display:"flex", gap:1 }}>
          {[...Array(4)].map((_,i) => (
            <Skeleton key={i} variant="rectangular" width={72} height={72}
              sx={{ borderRadius:2 }} />
          ))}
        </Box>
      </Grid>
      <Grid item xs={12} md={7}>
        <Skeleton variant="text" height={40} width="80%" sx={{ mb:1 }} />
        <Skeleton variant="text" height={24} width="40%" sx={{ mb:2 }} />
        <Skeleton variant="rectangular" height={100} sx={{ borderRadius:2, mb:2 }} />
        <Skeleton variant="rectangular" height={56} sx={{ borderRadius:2, mb:1 }} />
        <Skeleton variant="rectangular" height={56} sx={{ borderRadius:2 }} />
      </Grid>
    </Grid>
  </Container>
);

// ─────────────────────────────────────────────────────────────────────────────
// ProductDetails — main page
// ─────────────────────────────────────────────────────────────────────────────
const ProductDetails = ({ onCartClick }) => {
  const { pageData, addToCart, allProducts, navigate } = useApp();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tabVal,  setTabVal]  = useState(0);
  const [wished,  setWished]  = useState(false);
  const [qty,     setQty]     = useState(1);
  const [snack,   setSnack]   = useState(null);

  // ── Load product — always try API first so productImages[] is fresh ────────
  useEffect(() => {
    const load = async () => {
      setLoading(true);
      window.scrollTo({ top:0, behavior:"smooth" });

      // Prefer fresh API data (includes full productImages[])
      const productId = pageData?.product?.id || pageData?.productId;
      if (productId) {
        try {
          const res = await api.products.getById(productId);
          if (res.success && res.data) {
            setProduct(res.data);
            setLoading(false);
            return;
          }
        } catch (_) {}
      }

      // Fallback to whatever was passed via navigation
      if (pageData?.product) {
        setProduct(pageData.product);
      }
      setLoading(false);
    };
    load();
  }, [pageData]);

  if (loading) return <PageLayout onCartClick={onCartClick}><DetailSkeleton /></PageLayout>;

  if (!product) return (
    <PageLayout onCartClick={onCartClick}>
      <Container sx={{ py:8, textAlign:"center" }}>
        <Typography sx={{ fontSize:24, fontWeight:700, color:"#888", mb:2 }}>
          Product not found
        </Typography>
        <Button variant="contained" onClick={() => navigate("designs")}
          sx={{ bgcolor:PINK, "&:hover":{ bgcolor:DPINK } }}>
          Browse All Designs
        </Button>
      </Container>
    </PageLayout>
  );

  // ── Build image list from API productImages[] ─────────────────────────────
  // This reads: product.productImages[].imageUrl
  // Sorted: isPrimary=true first, then sortOrder asc
  const images = buildImageList(product);

  const { id, name, price, rating, isNew, description,
          stock, categoryId, categoryTitle } = product;

  const origPrice  = Math.round(price * 1.35);
  const discount   = disc(origPrice, price);
  const catProds   = allProducts.filter(p => p.categoryId === categoryId && p.id !== id);
  const newProds   = allProducts.filter(p => p.isNew && p.id !== id);

  const handleAddCart = () => {
    const mainImg = images[0] || product.image;
    for (let i = 0; i < qty; i++) addToCart({ id, name, price, image:mainImg });
    setSnack({ msg:`${name} cart కి add అయింది! 🛒`, sev:"success" });
  };
  const handleBuyNow = () => {
    handleAddCart();
    setTimeout(() => navigate("checkout"), 400);
  };

  const specs = [
    { label:"Category",     value:categoryTitle || "Embroidery" },
    { label:"Rating",       value:`${rating} / 5.0` },
    { label:"Stock",        value:stock > 0 ? `${stock} units available` : "Out of stock" },
    { label:"Product Type", value:isNew ? "New Arrival" : "Regular" },
    { label:"Total Photos", value:`${images.length} image${images.length !== 1 ? "s" : ""}` },
    { label:"Material",     value:"Premium Thread Work" },
    { label:"Technique",    value:"Hand Embroidery" },
    { label:"Care",         value:"Dry Clean Recommended" },
    { label:"Origin",       value:"Handcrafted in India" },
  ];

  const highlights = [
    "Premium quality embroidery thread",
    "Intricate hand-crafted detailing",
    "Vibrant, fade-resistant colors",
    "Traditional craftsmanship",
    "Suitable for all fabric types",
    "Custom sizing available on request",
  ];

  return (
    <PageLayout onCartClick={onCartClick}>
      <Box sx={{ bgcolor:GRAY, minHeight:"100vh" }}>

        {/* ── Breadcrumb ── */}
        <Box sx={{ bgcolor:"#fff", borderBottom:"1px solid #f0f0f0", py:1.5 }}>
          <Container maxWidth="xl">
            <Breadcrumbs separator={<NavigateNextIcon sx={{ fontSize:14 }} />}>
              <Link component="button" onClick={() => navigate("home")} underline="hover"
                sx={{ display:"flex", alignItems:"center", gap:0.4,
                  color:"#666", fontSize:13, cursor:"pointer",
                  border:"none", bgcolor:"transparent" }}>
                <HomeIcon sx={{ fontSize:14 }} /> Home
              </Link>
              <Link component="button" onClick={() => navigate("designs")} underline="hover"
                sx={{ display:"flex", alignItems:"center", gap:0.4,
                  color:"#666", fontSize:13, cursor:"pointer",
                  border:"none", bgcolor:"transparent" }}>
                <DesignServicesIcon sx={{ fontSize:14 }} /> Designs
              </Link>
              <Typography sx={{ fontSize:13, color:DARK, fontWeight:600,
                maxWidth:220, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                {name}
              </Typography>
            </Breadcrumbs>
          </Container>
        </Box>

        {/* ── Main content ── */}
        <Container maxWidth="xl" sx={{ py:{ xs:2, md:4 } }}>
          <Grid container spacing={{ xs:2, md:4 }}>

            {/* LEFT — Image Gallery */}
            <Grid item xs={12} md={5} lg={4}>
              <Box sx={{ position:{ md:"sticky" }, top:{ md:88 } }}>
                <ImageGallery images={images} productName={name} />
              </Box>
            </Grid>

            {/* RIGHT — Info */}
            <Grid item xs={12} md={7} lg={8}>
              <Box sx={{ bgcolor:"#fff", borderRadius:3, p:{ xs:2.5, md:3.5 },
                boxShadow:"0 2px 20px rgba(0,0,0,0.06)", border:"1px solid #f0f0f0" }}>

                {/* Badges */}
                <Box sx={{ display:"flex", alignItems:"center", gap:1, mb:1.5, flexWrap:"wrap" }}>
                  <Chip label="LunexServer" size="small"
                    sx={{ bgcolor:LPINK, color:PINK, fontWeight:800, fontSize:11, height:22 }} />
                  {isNew && (
                    <Chip label="✨ New Arrival" size="small"
                      sx={{ bgcolor:"#e8f5e9", color:"#2e7d32", fontWeight:700, fontSize:11, height:22 }} />
                  )}
                  {discount > 0 && (
                    <Chip label={`${discount}% OFF`} size="small"
                      sx={{ bgcolor:"#fff3e0", color:ORANGE, fontWeight:800, fontSize:11, height:22 }} />
                  )}
                  {images.length > 1 && (
                    <Chip label={`📷 ${images.length} Photos`} size="small"
                      sx={{ bgcolor:"#f0f4ff", color:"#3b5bdb", fontWeight:700, fontSize:11, height:22 }} />
                  )}
                </Box>

                {/* Title */}
                <Typography sx={{ fontWeight:800, fontSize:{ xs:20, md:26 },
                  color:DARK, lineHeight:1.25, mb:1.5,
                  fontFamily:"'Cormorant Garamond', serif" }}>
                  {name}
                </Typography>

                {/* Rating row */}
                <Box sx={{ display:"flex", alignItems:"center", gap:1.5, mb:2.5, flexWrap:"wrap" }}>
                  <Box sx={{ display:"flex", alignItems:"center", gap:0.5,
                    bgcolor:GREEN, color:"#fff", px:1, py:0.3, borderRadius:1.5 }}>
                    <Typography sx={{ fontWeight:800, fontSize:13 }}>{rating}</Typography>
                    <StarIcon sx={{ fontSize:13 }} />
                  </Box>
                  <Rating value={rating} precision={0.5} readOnly size="small"
                    sx={{ "& .MuiRating-iconFilled":{ color:GOLD } }} />
                  <Typography sx={{ color:"#888", fontSize:13 }}>
                    ({Math.floor(rating * 47)} reviews)
                  </Typography>
                  <Divider orientation="vertical" flexItem />
                  <Typography sx={{ color:GREEN, fontSize:13, fontWeight:600 }}>
                    Verified ✓
                  </Typography>
                </Box>

                {/* Price */}
                <Box sx={{ bgcolor:"#fafafa", border:"1px solid #f0f0f0",
                  borderRadius:2.5, p:2.5, mb:2.5 }}>
                  <Box sx={{ display:"flex", alignItems:"baseline", gap:1.5, flexWrap:"wrap" }}>
                    <Typography sx={{ fontWeight:900, fontSize:{ xs:28, md:34 },
                      color:PINK, lineHeight:1 }}>
                      {fmt(price)}
                    </Typography>
                    {discount > 0 && (
                      <>
                        <Typography sx={{ fontSize:18, color:"#aaa",
                          textDecoration:"line-through", fontWeight:500 }}>
                          {fmt(origPrice)}
                        </Typography>
                        <Chip label={`Save ${fmt(origPrice - price)}`} size="small"
                          sx={{ bgcolor:"#dcfce7", color:GREEN, fontWeight:800, fontSize:12 }} />
                      </>
                    )}
                  </Box>
                  <Typography sx={{ color:"#888", fontSize:12, mt:0.5 }}>
                    Inclusive of all taxes · Free shipping above ₹999
                  </Typography>
                  <Box sx={{ mt:1.5, display:"flex", alignItems:"center", gap:1 }}>
                    <Box sx={{ px:1.2, py:0.4, bgcolor:LPINK, borderRadius:1.5 }}>
                      <Typography sx={{ fontSize:11, fontWeight:700, color:PINK }}>
                        EMI from ₹{Math.round(price / 6)}/month
                      </Typography>
                    </Box>
                    <Typography sx={{ fontSize:11, color:"#888" }}>No-cost EMI</Typography>
                  </Box>
                </Box>

                {/* Stock */}
                <Box sx={{ mb:2.5 }}><StockBadge stock={stock} /></Box>

                {/* Delivery */}
                <Box sx={{ display:"flex", alignItems:"center", gap:1.5,
                  p:1.5, bgcolor:"#f0f9ff", borderRadius:2, mb:2.5,
                  border:"1px solid #bae6fd" }}>
                  <LocalShippingIcon sx={{ color:"#0284c7" }} />
                  <Box>
                    <Typography sx={{ fontWeight:700, fontSize:13, color:"#0c4a6e" }}>
                      Free delivery by {new Date(Date.now() + 3 * 86400000)
                        .toLocaleDateString("en-IN",
                          { weekday:"long", month:"short", day:"numeric" })}
                    </Typography>
                    <Typography sx={{ fontSize:11, color:"#0284c7" }}>
                      Order within 2 hours for same-day dispatch
                    </Typography>
                  </Box>
                </Box>

                {/* Quantity */}
                <Box sx={{ display:"flex", alignItems:"center", gap:2, mb:3 }}>
                  <Typography sx={{ fontWeight:700, fontSize:14, color:DARK }}>Qty:</Typography>
                  <Box sx={{ display:"flex", alignItems:"center",
                    border:"1.5px solid #e0e0e0", borderRadius:2, overflow:"hidden" }}>
                    <IconButton size="small" onClick={() => setQty(q => Math.max(1, q - 1))}
                      sx={{ width:36, height:36, borderRadius:0 }}>
                      <Typography sx={{ fontWeight:700, fontSize:20, lineHeight:1,
                        color: qty <= 1 ? "#bbb" : DARK }}>−</Typography>
                    </IconButton>
                    <Typography sx={{ px:2.5, fontWeight:800, fontSize:16,
                      color:DARK, minWidth:48, textAlign:"center" }}>{qty}</Typography>
                    <IconButton size="small"
                      onClick={() => setQty(q => Math.min(stock || 10, q + 1))}
                      sx={{ width:36, height:36, borderRadius:0 }}>
                      <Typography sx={{ fontWeight:700, fontSize:20, lineHeight:1, color:DARK }}>
                        +
                      </Typography>
                    </IconButton>
                  </Box>
                  {qty > 1 && (
                    <Typography sx={{ color:PINK, fontWeight:700, fontSize:14 }}>
                      Total: {fmt(price * qty)}
                    </Typography>
                  )}
                </Box>

                {/* Action buttons */}
                <Box sx={{ display:"flex", gap:2, mb:2, flexWrap:"wrap" }}>
                  <Button variant="outlined" startIcon={<ShoppingCartIcon />}
                    onClick={handleAddCart} disabled={stock === 0}
                    sx={{ flex:1, minWidth:150, py:1.6, fontWeight:800, fontSize:14,
                      borderColor:PINK, color:PINK, borderWidth:2, borderRadius:2.5,
                      "&:hover":{ bgcolor:LPINK, borderColor:DPINK },
                      "&:disabled":{ borderColor:"#e0e0e0", color:"#bbb" } }}>
                    ADD TO CART
                  </Button>
                  <Button variant="contained" startIcon={<FlashOnIcon />}
                    onClick={handleBuyNow} disabled={stock === 0}
                    sx={{ flex:1, minWidth:150, py:1.6, fontWeight:800, fontSize:14,
                      bgcolor:PINK, color:"#fff", borderRadius:2.5,
                      boxShadow:"0 4px 20px rgba(233,30,140,0.4)",
                      "&:hover":{ bgcolor:DPINK },
                      "&:disabled":{ bgcolor:"#e0e0e0", color:"#bbb" } }}>
                    BUY NOW
                  </Button>
                  <IconButton onClick={() => setWished(w => !w)}
                    sx={{ border:`1.5px solid ${wished ? PINK : "#e0e0e0"}`,
                      bgcolor: wished ? LPINK : "#fafafa",
                      color: wished ? PINK : "#999", borderRadius:2.5,
                      width:52, height:52, transition:"all 0.25s",
                      "&:hover":{ border:`1.5px solid ${PINK}`, bgcolor:LPINK } }}>
                    {wished ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                  </IconButton>
                </Box>

                <TrustStrip />
              </Box>

              {/* Tabs */}
              <Box sx={{ bgcolor:"#fff", borderRadius:3, mt:2.5,
                boxShadow:"0 2px 20px rgba(0,0,0,0.06)", border:"1px solid #f0f0f0",
                overflow:"hidden" }}>
                <Tabs value={tabVal} onChange={(_,v) => setTabVal(v)}
                  variant="scrollable" scrollButtons="auto"
                  sx={{ borderBottom:"1px solid #f0f0f0",
                    "& .MuiTab-root":{ fontWeight:700, fontSize:13, textTransform:"none", minWidth:120 },
                    "& .Mui-selected":{ color:PINK },
                    "& .MuiTabs-indicator":{ bgcolor:PINK, height:3 } }}>
                  <Tab label="Highlights" />
                  <Tab label="Specifications" />
                  <Tab label="Description" />
                  <Tab label="Warranty & Care" />
                </Tabs>
                <Box sx={{ px:{ xs:2, md:3 } }}>
                  <TabPanel value={tabVal} index={0}>
                    <Box sx={{ display:"grid",
                      gridTemplateColumns:{ xs:"1fr", sm:"1fr 1fr" }, gap:1.5 }}>
                      {highlights.map((h,i) => (
                        <Box key={i} sx={{ display:"flex", alignItems:"flex-start", gap:1.5,
                          p:1.5, bgcolor:"#fafafa", borderRadius:2, border:"1px solid #f0f0f0" }}>
                          <Box sx={{ width:8, height:8, borderRadius:"50%",
                            bgcolor:PINK, mt:0.6, flexShrink:0 }} />
                          <Typography sx={{ fontSize:13.5, color:DARK, fontWeight:500 }}>{h}</Typography>
                        </Box>
                      ))}
                    </Box>
                  </TabPanel>
                  <TabPanel value={tabVal} index={1}>
                    <Box sx={{ border:"1px solid #f0f0f0", borderRadius:2, overflow:"hidden" }}>
                      {specs.map((s,i) => (
                        <Box key={i} sx={{ display:"flex",
                          bgcolor: i % 2 === 0 ? "#fafafa" : "#fff",
                          borderBottom: i < specs.length - 1 ? "1px solid #f0f0f0" : "none" }}>
                          <Box sx={{ width:"40%", p:1.5, borderRight:"1px solid #f0f0f0" }}>
                            <Typography sx={{ fontSize:13, color:"#666", fontWeight:600 }}>
                              {s.label}
                            </Typography>
                          </Box>
                          <Box sx={{ width:"60%", p:1.5 }}>
                            <Typography sx={{ fontSize:13, color:DARK, fontWeight:500 }}>
                              {s.value}
                            </Typography>
                          </Box>
                        </Box>
                      ))}
                    </Box>
                  </TabPanel>
                  <TabPanel value={tabVal} index={2}>
                    <Typography sx={{ fontSize:14.5, color:"#444", lineHeight:1.8 }}>
                      {description ||
                        `Experience the artistry of traditional Indian embroidery with our ${name}.
                         Each piece is carefully crafted by skilled artisans using premium quality
                         threads and techniques passed down through generations.`}
                    </Typography>
                  </TabPanel>
                  <TabPanel value={tabVal} index={3}>
                    <Box sx={{ display:"flex", flexDirection:"column", gap:2 }}>
                      {[
                        { title:"Quality Guarantee",
                          body:"All embroidery designs come with a quality guarantee. Any defects in craftsmanship will be rectified free of charge within 30 days of purchase." },
                        { title:"Care Instructions",
                          body:"Dry clean recommended. If hand washing, use cold water and mild detergent. Iron on the reverse side at medium heat." },
                        { title:"Return Policy",
                          body:"7-day hassle-free return policy. Return in original condition for full refund or exchange." },
                      ].map((item,i) => (
                        <Box key={i} sx={{ p:2, bgcolor:"#fafafa", borderRadius:2,
                          border:"1px solid #f0f0f0" }}>
                          <Typography sx={{ fontWeight:700, fontSize:14, color:DARK, mb:0.7 }}>
                            {item.title}
                          </Typography>
                          <Typography sx={{ fontSize:13, color:"#555", lineHeight:1.7 }}>
                            {item.body}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  </TabPanel>
                </Box>
              </Box>
            </Grid>
          </Grid>

          {/* Related carousels */}
          <Box sx={{ mt:5 }}>
            <RelatedCarousel products={catProds} title="Similar Designs"
              onSelect={(p) => navigate("productDetails", { product:p })} currentId={id} />
            <RelatedCarousel products={newProds} title="New Arrivals You May Like"
              onSelect={(p) => navigate("productDetails", { product:p })} currentId={id} />
          </Box>

          {/* You may also like */}
          {allProducts.filter(p => p.id !== id).length > 0 && (
            <Box sx={{ bgcolor:"#fff", borderRadius:3, p:3, mb:4,
              boxShadow:"0 2px 20px rgba(0,0,0,0.06)", border:"1px solid #f0f0f0" }}>
              <Typography sx={{ fontWeight:800, fontSize:18, color:DARK,
                fontFamily:"'Cormorant Garamond', serif", mb:2 }}>
                You May Also Like
              </Typography>
              <Box sx={{ display:"grid",
                gridTemplateColumns:{ xs:"repeat(2,1fr)", sm:"repeat(3,1fr)",
                  md:"repeat(4,1fr)", lg:"repeat(6,1fr)" }, gap:2 }}>
                {allProducts.filter(p => p.id !== id).slice(0, 6).map(p => (
                  <Box key={p.id}
                    onClick={() => navigate("productDetails", { product:p })}
                    sx={{ cursor:"pointer" }}>
                    <ProductCard {...p} />
                  </Box>
                ))}
              </Box>
            </Box>
          )}
        </Container>
      </Box>

      {/* Toast notification */}
      <Snackbar open={!!snack} autoHideDuration={3000} onClose={() => setSnack(null)}
        anchorOrigin={{ vertical:"bottom", horizontal:"center" }}>
        <Alert severity={snack?.sev || "success"} onClose={() => setSnack(null)}
          sx={{ fontWeight:700, borderRadius:2 }}>
          {snack?.msg}
        </Alert>
      </Snackbar>
    </PageLayout>
  );
};

export default ProductDetails;
