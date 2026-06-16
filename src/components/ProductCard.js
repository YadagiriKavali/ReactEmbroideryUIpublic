import React, { useState } from "react";
import { Box, Typography, Button, IconButton, Chip, Dialog,
  DialogContent, CircularProgress } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon       from "@mui/icons-material/Favorite";
import ShoppingCartIcon   from "@mui/icons-material/ShoppingCart";
import StarIcon           from "@mui/icons-material/Star";
import CloseIcon          from "@mui/icons-material/Close";
import ChevronLeftIcon    from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon   from "@mui/icons-material/ChevronRight";
import ZoomInIcon         from "@mui/icons-material/ZoomIn";
import OpenInFullIcon     from "@mui/icons-material/OpenInFull";
import { useApp }         from "../context/AppContext";
import { api }            from "../services/api";

const PINK  = "#e91e8c";
const DPINK = "#c2006e";
const LPINK = "#fce4ec";
const GOLD  = "#f59e0b";

// ─────────────────────────────────────────────────────────────────────────────
// Helper — extract sorted image URLs from productImages[]
// Mirrors the same logic as ProductDetails page
// ─────────────────────────────────────────────────────────────────────────────
const getImageList = (product) => {
  const raw = product?.productImages;

  if (Array.isArray(raw) && raw.length > 0) {
    const sorted = [...raw].sort((a, b) => {
      if (a.isPrimary === true  && b.isPrimary !== true)  return -1;
      if (a.isPrimary !== true  && b.isPrimary === true)  return  1;
      return (a.sortOrder ?? 999) - (b.sortOrder ?? 999);
    });
    const urls = sorted.map(i => i.imageUrl).filter(u => u && u.startsWith("http"));
    if (urls.length > 0) return urls;
  }

  // Fallback to image field
  const fallback = product?.image || "";
  if (!fallback) return [];
  const parts = fallback.split(",").map(s => s.trim()).filter(Boolean);
  return parts;
};

// ─────────────────────────────────────────────────────────────────────────────
// Quick-view Dialog
// — Loads ALL productImages from API by productId
// — Shows primary first, thumbnails below, prev/next nav
// ─────────────────────────────────────────────────────────────────────────────
const QuickViewDialog = ({ open, onClose, productId, productName, productPrice, onBook, onViewFull }) => {
  const [images,  setImages]  = useState([]);
  const [idx,     setIdx]     = useState(0);
  const [loading, setLoading] = useState(false);

  // Load full product (with productImages[]) from API when dialog opens
  React.useEffect(() => {
    if (!open || !productId) return;
    setIdx(0);
    setLoading(true);
    api.products.getById(productId)
      .then(res => {
        if (res.success && res.data) {
          const list = getImageList(res.data);
          setImages(list.length > 0 ? list : []);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [open, productId]);

  const prev = () => setIdx(i => (i - 1 + images.length) % images.length);
  const next = () => setIdx(i => (i + 1) % images.length);

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth
      PaperProps={{ sx: { borderRadius: 3, overflow: "hidden", bgcolor: "#111" } }}>

      {/* Close button */}
      <IconButton onClick={onClose}
        sx={{ position:"absolute", top:8, right:8, zIndex:10,
          bgcolor:"rgba(0,0,0,0.6)", color:"#fff",
          "&:hover":{ bgcolor:"rgba(0,0,0,0.85)" } }}>
        <CloseIcon />
      </IconButton>

      <DialogContent sx={{ p:0, display:"flex",
        flexDirection:{ xs:"column", md:"row" }, minHeight:480 }}>

        {/* ── LEFT — image viewer ── */}
        <Box sx={{ flex:1, position:"relative", bgcolor:"#000",
          display:"flex", flexDirection:"column" }}>

          {loading ? (
            <Box sx={{ flex:1, display:"flex", alignItems:"center",
              justifyContent:"center", minHeight:360 }}>
              <CircularProgress sx={{ color:PINK }} />
            </Box>
          ) : images.length === 0 ? (
            <Box sx={{ flex:1, display:"flex", alignItems:"center",
              justifyContent:"center", minHeight:360 }}>
              <Typography sx={{ color:"#555", fontSize:13 }}>No image available</Typography>
            </Box>
          ) : (
            <>
              {/* Main image */}
              <Box sx={{ flex:1, position:"relative", display:"flex",
                alignItems:"center", justifyContent:"center", minHeight:360 }}>
                <Box component="img"
                  src={images[idx]}
                  alt={productName}
                  sx={{ maxWidth:"100%", maxHeight:400, objectFit:"contain", display:"block" }} />

                {/* Prev/Next arrows */}
                {images.length > 1 && (
                  <>
                    <IconButton onClick={prev}
                      sx={{ position:"absolute", left:8, top:"50%", transform:"translateY(-50%)",
                        bgcolor:"rgba(255,255,255,0.18)", color:"#fff",
                        "&:hover":{ bgcolor:"rgba(255,255,255,0.32)" } }}>
                      <ChevronLeftIcon />
                    </IconButton>
                    <IconButton onClick={next}
                      sx={{ position:"absolute", right:8, top:"50%", transform:"translateY(-50%)",
                        bgcolor:"rgba(255,255,255,0.18)", color:"#fff",
                        "&:hover":{ bgcolor:"rgba(255,255,255,0.32)" } }}>
                      <ChevronRightIcon />
                    </IconButton>
                  </>
                )}

                {/* Counter */}
                <Box sx={{ position:"absolute", bottom:8, right:12,
                  bgcolor:"rgba(0,0,0,0.65)", color:"#fff",
                  fontSize:11, fontWeight:700, px:1.2, py:0.3, borderRadius:10 }}>
                  📷 {idx + 1} / {images.length}
                </Box>
              </Box>

              {/* Thumbnail strip */}
              {images.length > 1 && (
                <Box sx={{ display:"flex", gap:1, p:1.5,
                  bgcolor:"rgba(255,255,255,0.05)",
                  justifyContent:"center", flexWrap:"wrap" }}>
                  {images.map((url, i) => (
                    <Box key={i}
                      component="img"
                      src={url}
                      alt={`thumb-${i + 1}`}
                      onClick={() => setIdx(i)}
                      sx={{ width:56, height:56, objectFit:"cover",
                        borderRadius:1.5, cursor:"pointer",
                        border: i === idx
                          ? `2.5px solid ${PINK}`
                          : "2px solid rgba(255,255,255,0.2)",
                        opacity: i === idx ? 1 : 0.55,
                        transition:"all 0.2s",
                        "&:hover":{ opacity:1, borderColor:"rgba(255,255,255,0.6)" },
                      }} />
                  ))}
                </Box>
              )}
            </>
          )}
        </Box>

        {/* ── RIGHT — info + actions ── */}
        <Box sx={{ width:{ xs:"100%", md:260 }, bgcolor:"#fff", p:3,
          display:"flex", flexDirection:"column", justifyContent:"space-between" }}>
          <Box>
            <Typography sx={{ fontWeight:800, fontSize:18, color:"#222",
              mb:1, lineHeight:1.3 }}>
              {productName}
            </Typography>
            <Typography sx={{ fontWeight:800, fontSize:26, color:PINK, mb:2 }}>
              ₹{productPrice}
            </Typography>
            {images.length > 1 && (
              <Box sx={{ display:"inline-flex", alignItems:"center", gap:0.5,
                bgcolor:LPINK, px:1.2, py:0.5, borderRadius:2, mb:2 }}>
                <ZoomInIcon sx={{ fontSize:14, color:PINK }} />
                <Typography sx={{ fontSize:12, color:PINK, fontWeight:600 }}>
                  {images.length} Photos
                </Typography>
              </Box>
            )}
            <Box sx={{ p:1.5, bgcolor:"#f8f4f0", borderRadius:2, mb:2 }}>
              <Typography sx={{ fontSize:12, color:"#888", mb:0.4 }}>✅ Premium Quality</Typography>
              <Typography sx={{ fontSize:12, color:"#888", mb:0.4 }}>🚚 Fast Delivery</Typography>
              <Typography sx={{ fontSize:12, color:"#888" }}>🔒 Secure Payment</Typography>
            </Box>
          </Box>
          <Box sx={{ display:"flex", flexDirection:"column", gap:1 }}>
            <Button fullWidth variant="outlined"
              startIcon={<OpenInFullIcon />}
              onClick={() => { onClose(); onViewFull(); }}
              sx={{ borderColor:PINK, color:PINK, fontWeight:700, py:1.2,
                borderRadius:2, fontSize:13, textTransform:"none",
                "&:hover":{ bgcolor:LPINK } }}>
              VIEW FULL DETAILS
            </Button>
            <Button fullWidth variant="contained"
              startIcon={<ShoppingCartIcon />}
              onClick={() => { onBook(); onClose(); }}
              sx={{ bgcolor:PINK, color:"#fff", fontWeight:800, py:1.4,
                fontSize:14, textTransform:"none",
                "&:hover":{ bgcolor:DPINK }, borderRadius:2,
                boxShadow:"0 4px 16px rgba(233,30,140,0.4)" }}>
              BOOK NOW
            </Button>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// ProductCard
// ─────────────────────────────────────────────────────────────────────────────
const ProductCard = (props) => {
  const { id, name, price, rating, isNew, image,
          productImages, categoryId, categoryTitle, description, stock } = props;

  const [wished,   setWished]   = useState(false);
  const [quickView, setQuickView] = useState(false);
  const { addToCart, navigate }  = useApp();

  const stars = Math.round(rating);

  // Thumbnail shown on card — primary image from productImages[], else image field
  const cardThumb = (() => {
    if (Array.isArray(productImages) && productImages.length > 0) {
      const primary = productImages.find(i => i.isPrimary);
      return (primary?.imageUrl) || productImages[0]?.imageUrl || image;
    }
    return image;
  })();

  // How many images total
  const imageCount = (() => {
    if (Array.isArray(productImages) && productImages.length > 0)
      return productImages.length;
    if (image && image.includes(","))
      return image.split(",").length;
    return 1;
  })();

  const goToDetails = () => navigate("productDetails", { product: props });

  return (
    <>
      <Box sx={{
        bgcolor:"#fff", borderRadius:2.5, overflow:"hidden",
        boxShadow:"0 2px 12px rgba(0,0,0,0.07)",
        border:"1px solid #f0f0f0", position:"relative",
        transition:"transform 0.25s, box-shadow 0.25s",
        "&:hover":{ transform:"translateY(-5px)",
          boxShadow:"0 10px 30px rgba(90,0,50,0.14)" },
        "&:hover .zoom-overlay":{ opacity:1 },
      }}>

        {/* NEW badge */}
        {isNew && (
          <Chip label="NEW" size="small"
            sx={{ position:"absolute", top:10, left:10, zIndex:2,
              bgcolor:PINK, color:"#fff", fontWeight:700, fontSize:10,
              height:22, borderRadius:"4px" }} />
        )}

        {/* Photo count badge */}
        {imageCount > 1 && (
          <Box sx={{ position:"absolute", top:10, left: isNew ? 58 : 10, zIndex:2,
            bgcolor:"rgba(0,0,0,0.65)", color:"#fff", fontSize:10, fontWeight:700,
            px:0.8, py:0.2, borderRadius:1.5,
            display:"flex", alignItems:"center", gap:0.3 }}>
            📷 {imageCount}
          </Box>
        )}

        {/* Wishlist */}
        <IconButton onClick={() => setWished(w => !w)} size="small"
          sx={{ position:"absolute", top:8, right:8, zIndex:2,
            bgcolor:"rgba(255,255,255,0.92)", width:30, height:30,
            boxShadow:"0 1px 4px rgba(0,0,0,0.1)" }}>
          {wished
            ? <FavoriteIcon sx={{ fontSize:16, color:PINK }} />
            : <FavoriteBorderIcon sx={{ fontSize:16, color:"#bbb" }} />}
        </IconButton>

        {/* Image — click opens QuickView with all productImages */}
        <Box sx={{ position:"relative", cursor:"pointer" }}
          onClick={() => setQuickView(true)}>
          <Box component="img"
            src={cardThumb}
            alt={name}
            sx={{ width:"100%", height:185, objectFit:"cover", display:"block",
              transition:"transform 0.4s",
              "&:hover":{ transform:"scale(1.04)" } }} />

          {/* Hover overlay */}
          <Box className="zoom-overlay"
            sx={{ position:"absolute", inset:0,
              bgcolor:"rgba(0,0,0,0.3)", display:"flex",
              alignItems:"center", justifyContent:"center",
              opacity:0, transition:"opacity 0.25s" }}>
            <Box sx={{ display:"flex", alignItems:"center", gap:0.5,
              bgcolor:"rgba(255,255,255,0.92)", px:1.5, py:0.6, borderRadius:10,
              boxShadow:"0 2px 12px rgba(0,0,0,0.15)" }}>
              <ZoomInIcon sx={{ fontSize:16, color:"#5a0032" }} />
              <Typography sx={{ fontSize:11, fontWeight:700, color:"#5a0032" }}>
                {imageCount > 1 ? `${imageCount} Photos` : "Quick View"}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Card info */}
        <Box sx={{ p:1.5 }}>
          <Typography sx={{ fontWeight:600, fontSize:13, mb:0.4, color:"#1e293b",
            overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
            {name}
          </Typography>

          <Box sx={{ display:"flex", alignItems:"center",
            justifyContent:"space-between", mb:0.5 }}>
            <Typography sx={{ fontWeight:800, fontSize:16, color:PINK }}>
              ₹{price}
            </Typography>
            <Typography sx={{ fontSize:11, color:"#aaa",
              textDecoration:"line-through" }}>
              ₹{Math.round(price * 1.35)}
            </Typography>
          </Box>

          {/* Stars */}
          <Box sx={{ display:"flex", alignItems:"center", gap:0.3, mb:1.2 }}>
            {[...Array(5)].map((_, i) => (
              <StarIcon key={i} sx={{ fontSize:12,
                color: i < stars ? GOLD : "#e0e0e0" }} />
            ))}
            <Typography sx={{ fontSize:10, color:"#888", ml:0.3 }}>({rating})</Typography>
          </Box>

          {/* Buttons */}
          <Box sx={{ display:"flex", gap:0.8 }}>
            <Button fullWidth variant="contained"
              startIcon={<ShoppingCartIcon sx={{ fontSize:"14px !important" }} />}
              onClick={() => addToCart({ id, name, price, image: cardThumb })}
              sx={{ bgcolor:PINK, color:"#fff", fontSize:11, fontWeight:700,
                py:0.85, "&:hover":{ bgcolor:DPINK }, borderRadius:1.5,
                flex:1, textTransform:"none" }}>
              BOOK
            </Button>
            <Button variant="outlined" size="small"
              onClick={goToDetails}
              sx={{ borderColor:PINK, color:PINK, fontSize:11, fontWeight:700,
                py:0.85, px:1, borderRadius:1.5, minWidth:0, whiteSpace:"nowrap",
                textTransform:"none",
                "&:hover":{ bgcolor:LPINK } }}>
              Details
            </Button>
          </Box>
        </Box>
      </Box>

      {/* Quick View Dialog — loads full productImages from API */}
      <QuickViewDialog
        open={quickView}
        onClose={() => setQuickView(false)}
        productId={id}
        productName={name}
        productPrice={price}
        onBook={() => addToCart({ id, name, price, image: cardThumb })}
        onViewFull={goToDetails}
      />
    </>
  );
};

export default ProductCard;
