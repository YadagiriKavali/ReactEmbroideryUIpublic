import React, { useState, useEffect, useRef } from "react";
import {
  Box, Typography, Button, Tab, Tabs, Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, IconButton, Dialog, DialogTitle,
  DialogContent, DialogActions, TextField, Select, MenuItem, FormControl,
  InputLabel, Chip, CircularProgress, Switch, Avatar, Menu, Divider, Tooltip,
  InputAdornment, Alert,
} from "@mui/material";
import AddIcon               from "@mui/icons-material/Add";
import EditIcon              from "@mui/icons-material/Edit";
import DeleteIcon            from "@mui/icons-material/Delete";
import LogoutIcon            from "@mui/icons-material/Logout";
import LockResetIcon         from "@mui/icons-material/LockReset";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import LockOutlinedIcon      from "@mui/icons-material/LockOutlined";
import VisibilityIcon        from "@mui/icons-material/Visibility";
import VisibilityOffIcon     from "@mui/icons-material/VisibilityOff";
import CheckCircleIcon       from "@mui/icons-material/CheckCircle";
import PersonOutlineIcon     from "@mui/icons-material/PersonOutline";
import AddPhotoAlternateIcon from "@mui/icons-material/AddPhotoAlternate";
import CloseIcon             from "@mui/icons-material/Close";
import StarIcon              from "@mui/icons-material/Star";
import ImageIcon             from "@mui/icons-material/Image";
import LinkIcon              from "@mui/icons-material/Link";
import ArrowUpwardIcon       from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon     from "@mui/icons-material/ArrowDownward";
import SaveIcon              from "@mui/icons-material/Save";
import PublicIcon            from "@mui/icons-material/Public";
import LocalOfferIcon        from "@mui/icons-material/LocalOffer";
import FlashOnIcon           from "@mui/icons-material/FlashOn";
import ToggleOnIcon          from "@mui/icons-material/ToggleOn";
import ToggleOffIcon         from "@mui/icons-material/ToggleOff";
import { useApp }            from "../../context/AppContext";
import { api }               from "../../services/api";

const PINK   = "#e91e8c";
const DPINK  = "#c2006e";
const LPINK  = "#fce4ec";
const MAROON = "#5a0032";

const statusColors = {
  Pending:"#ff9800", Confirmed:"#2196f3",
  Shipped:"#9c27b0", Delivered:"#4caf50", Cancelled:"#f44336",
};

// ─── Change Password ──────────────────────────────────────────────────────────
const ChangePasswordDialog = ({ open, onClose, pushNotification }) => {
  const username = localStorage.getItem("adminUsername") || "";
  const [oldPw,  setOldPw]  = useState("");
  const [newPw,  setNewPw]  = useState("");
  const [confPw, setConfPw] = useState("");
  const [showOld,  setShowOld]  = useState(false);
  const [showNew,  setShowNew]  = useState(false);
  const [showConf, setShowConf] = useState(false);
  const [error,    setError]    = useState("");
  const [success,  setSuccess]  = useState("");
  const [loading,  setLoading]  = useState(false);

  const reset = () => { setOldPw(""); setNewPw(""); setConfPw(""); setError(""); setSuccess(""); };

  const handleSubmit = async () => {
    setError("");
    if (!oldPw)           return setError("Please enter current password");
    if (!newPw)           return setError("Please enter new password");
    if (newPw.length < 6) return setError("New password must be at least 6 characters");
    if (!confPw)          return setError("Please confirm new password");
    if (newPw !== confPw) return setError("Passwords do not match!");
    if (oldPw === newPw)  return setError("New password must be different from current!");
    setLoading(true);
    try {
      const r = await api.auth.changePassword({
        username, oldPassword:oldPw, newPassword:newPw, confirmNewPassword:confPw,
      });
      if (r.success) {
        setSuccess("Password changed successfully! ✅");
        setOldPw(""); setNewPw(""); setConfPw("");
        pushNotification("Password changed successfully! ✅", "success");
      } else { setError(r.message || "Change password failed!"); }
    } catch { setError("Could not connect to server."); }
    setLoading(false);
  };

  const fieldSx = { "& .MuiOutlinedInput-root":{ borderRadius:2 } };
  const labelSx = { fontSize:12, fontWeight:700, color:MAROON, mb:0.5, textTransform:"uppercase", letterSpacing:0.5 };
  const eyeBtn  = (show, set) => (
    <InputAdornment position="end">
      <IconButton onClick={() => set(p=>!p)} edge="end" size="small">
        {show ? <VisibilityOffIcon fontSize="small"/> : <VisibilityIcon fontSize="small"/>}
      </IconButton>
    </InputAdornment>
  );
  const lockIcon = (
    <InputAdornment position="start">
      <LockOutlinedIcon sx={{ color:MAROON, fontSize:20, opacity:0.5 }} />
    </InputAdornment>
  );

  return (
    <Dialog open={open} onClose={() => { reset(); onClose(); }} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ bgcolor:MAROON, color:"#fff", fontWeight:700, display:"flex", alignItems:"center", gap:1 }}>
        <LockResetIcon /> Change Password
      </DialogTitle>
      <DialogContent sx={{ pt:3 }}>
        <Box sx={{ display:"flex", alignItems:"center", gap:1, mb:2.5, p:1.5, bgcolor:"#f8f4f0", borderRadius:2, border:"1px solid #e8d0d8" }}>
          <PersonOutlineIcon sx={{ color:MAROON, fontSize:20 }} />
          <Typography sx={{ fontSize:13, color:MAROON, fontWeight:600 }}>Account: <b>{username}</b></Typography>
        </Box>
        {error   && <Alert severity="error"   sx={{ mb:2, borderRadius:2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb:2, borderRadius:2 }}>{success}</Alert>}
        {[
          { label:"Current Password", val:oldPw, set:setOldPw, show:showOld, setShow:setShowOld },
          { label:"New Password",     val:newPw, set:setNewPw, show:showNew, setShow:setShowNew },
          { label:"Confirm Password", val:confPw,set:setConfPw,show:showConf,setShow:setShowConf },
        ].map((f, i) => (
          <Box key={i} sx={{ mb: i < 2 ? 2 : 1 }}>
            <Typography sx={labelSx}>{f.label}</Typography>
            <TextField fullWidth type={f.show?"text":"password"} value={f.val}
              placeholder={`Enter ${f.label.toLowerCase()}`}
              onChange={e => { f.set(e.target.value); setError(""); setSuccess(""); }}
              InputProps={{ startAdornment:lockIcon, endAdornment:eyeBtn(f.show,f.setShow) }}
              sx={fieldSx} />
          </Box>
        ))}
      </DialogContent>
      <DialogActions sx={{ p:2, gap:1 }}>
        <Button onClick={() => { reset(); onClose(); }} variant="outlined" color="inherit">Cancel</Button>
        <Button onClick={handleSubmit} variant="contained" disabled={loading}
          sx={{ bgcolor:PINK, "&:hover":{ bgcolor:DPINK }, minWidth:160 }}>
          {loading ? <CircularProgress size={20} sx={{ color:"#fff" }} /> : "CHANGE PASSWORD"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ─── Multi Image Manager ──────────────────────────────────────────────────────
const MultiImageManager = ({ images, onChange }) => {
  const [urlInput, setUrlInput] = useState("");
  const [urlError, setUrlError] = useState("");
  const [preview,  setPreview]  = useState(null);

  const addUrl = () => {
    const url = urlInput.trim();
    if (!url) { setUrlError("Please enter an image URL"); return; }
    if (!url.startsWith("http")) { setUrlError("Please enter a valid URL starting with http"); return; }
    if (images.find(i => i.imageUrl === url)) { setUrlError("This URL has already been added"); return; }
    onChange([...images, { imageUrl: url, isPrimary: images.length === 0, sortOrder: images.length }]);
    setUrlInput(""); setUrlError("");
  };

  const setPrimary = (idx) => onChange(images.map((img, i) => ({ ...img, isPrimary: i === idx })));

  const remove = (idx) => {
    const updated = images.filter((_, i) => i !== idx).map((img, i) => ({ ...img, sortOrder: i }));
    if (updated.length > 0 && !updated.some(x => x.isPrimary)) updated[0].isPrimary = true;
    onChange(updated);
  };

  const move = (idx, dir) => {
    const arr = [...images];
    const target = idx + dir;
    if (target < 0 || target >= arr.length) return;
    [arr[idx], arr[target]] = [arr[target], arr[idx]];
    onChange(arr.map((img, i) => ({ ...img, sortOrder: i })));
  };

  return (
    <Box sx={{ border:"1.5px solid #f0d0e0", borderRadius:2.5, overflow:"hidden" }}>
      <Box sx={{ bgcolor:MAROON, px:2, py:1.3, display:"flex", alignItems:"center", gap:1 }}>
        <AddPhotoAlternateIcon sx={{ color:"#fff", fontSize:18 }} />
        <Typography sx={{ color:"#fff", fontWeight:700, fontSize:14, flex:1 }}>Product Images</Typography>
        {images.length > 0 && (
          <Chip label={`${images.length} photo${images.length > 1 ? "s" : ""}`} size="small"
            sx={{ bgcolor:"rgba(255,255,255,0.2)", color:"#fff", fontSize:11, fontWeight:700 }} />
        )}
      </Box>
      <Box sx={{ p:2 }}>
        <Box sx={{ display:"flex", gap:1, mb:urlError ? 0.5 : 1.5 }}>
          <TextField fullWidth size="small" label="Add Image URL"
            placeholder="https://example.com/image.jpg"
            value={urlInput}
            onChange={e => { setUrlInput(e.target.value); setUrlError(""); }}
            onKeyDown={e => e.key === "Enter" && addUrl()}
            error={!!urlError} helperText={urlError || ""}
            InputProps={{ startAdornment: <InputAdornment position="start"><LinkIcon sx={{ color:"#aaa", fontSize:17 }} /></InputAdornment> }}
            sx={{ "& .MuiOutlinedInput-root":{ borderRadius:1.5 } }} />
          <Button variant="contained" onClick={addUrl}
            sx={{ bgcolor:PINK, "&:hover":{ bgcolor:DPINK }, px:2.5, borderRadius:1.5, minWidth:80, flexShrink:0, fontWeight:700 }}>
            + Add
          </Button>
        </Box>
        <Box sx={{ mb:1.5, p:1.2, bgcolor:"#f0f9ff", borderRadius:1.5, border:"1px solid #bae6fd" }}>
          <Typography sx={{ fontSize:11, color:"#0369a1", lineHeight:1.6 }}>
            💡 Paste any image URL. Press Enter or click "+ Add". First image becomes Primary automatically.
          </Typography>
        </Box>
        {images.length === 0 ? (
          <Box sx={{ textAlign:"center", py:3.5, bgcolor:"#fafafa", borderRadius:2, border:"2px dashed #f0c0d8" }}>
            <AddPhotoAlternateIcon sx={{ fontSize:40, color:"#ddd", mb:1 }} />
            <Typography sx={{ color:"#bbb", fontSize:13, fontWeight:600, mb:0.5 }}>No images added yet</Typography>
            <Typography sx={{ color:"#ddd", fontSize:11 }}>Paste a URL above and click "+ Add"</Typography>
          </Box>
        ) : (
          <Box sx={{ display:"flex", flexDirection:"column", gap:1 }}>
            {images.map((img, idx) => (
              <Box key={idx} sx={{ display:"flex", gap:1, alignItems:"center", p:1, bgcolor:img.isPrimary?"#fff8f9":"#fafafa", borderRadius:1.5, border:`1.5px solid ${img.isPrimary?PINK:"#f0e0e8"}` }}>
                <Box component="img" src={img.imageUrl} alt=""
                  sx={{ width:48, height:48, objectFit:"cover", borderRadius:1, border:`1.5px solid ${img.isPrimary?PINK:"#e0d0d8"}`, flexShrink:0 }}
                  onError={e => e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48'%3E%3Crect fill='%23f5f5f5' width='48' height='48'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%23ccc' font-size='20'%3E?%3C/text%3E%3C/svg%3E"} />
                <Box sx={{ flex:1, minWidth:0 }}>
                  <Typography sx={{ fontSize:11, color:img.isPrimary?PINK:"#888", fontWeight:img.isPrimary?700:400, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                    {img.isPrimary && "★ Primary  "}{img.imageUrl}
                  </Typography>
                  <Box sx={{ display:"flex", gap:0.5, mt:0.5 }}>
                    {!img.isPrimary && (
                      <Chip label="Set Primary" size="small" onClick={() => setPrimary(idx)}
                        sx={{ fontSize:10, height:20, bgcolor:LPINK, color:PINK, cursor:"pointer", fontWeight:600, "&:hover":{ bgcolor:PINK, color:"#fff" } }} />
                    )}
                    {img.isPrimary && <Chip label="Primary ★" size="small" sx={{ fontSize:10, height:20, bgcolor:PINK, color:"#fff", fontWeight:700 }} />}
                  </Box>
                </Box>
                <Box sx={{ display:"flex", flexDirection:"column", gap:0.3, flexShrink:0 }}>
                  <IconButton size="small" onClick={() => move(idx,-1)} disabled={idx===0} sx={{ p:0.3 }}><ArrowUpwardIcon sx={{ fontSize:14 }} /></IconButton>
                  <IconButton size="small" onClick={() => move(idx, 1)} disabled={idx===images.length-1} sx={{ p:0.3 }}><ArrowDownwardIcon sx={{ fontSize:14 }} /></IconButton>
                </Box>
                <IconButton size="small" onClick={() => remove(idx)} sx={{ color:"#f44336", p:0.5 }}><CloseIcon sx={{ fontSize:16 }} /></IconButton>
              </Box>
            ))}
          </Box>
        )}
        {images.length > 0 && (
          <Box sx={{ display:"flex", gap:1, mt:1.5, p:1, bgcolor:"#f8f9fa", borderRadius:1.5 }}>
            <ImageIcon sx={{ color:"#888", fontSize:16 }} />
            <Typography sx={{ fontSize:11, color:"#666" }}>
              {images.length} image{images.length>1?"s":""} · Primary image will be shown on product cards
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
};

// ─── Admin Dashboard ──────────────────────────────────────────────────────────
const AdminDashboard = ({ onLogout }) => {
  const {
    products, setProducts, allProducts, setAllProducts,
    categories, setCategories,
    offers, setOffers,
    heroBanners, setHeroBanners,
    pushNotification, adminLogout,
    siteSettings, updateSiteSettings,
  } = useApp();

  const [tab,           setTab]           = useState(0);
  const [orders,        setOrders]        = useState([]);
  const [customers,     setCustomers]     = useState([]);
  const [loading,       setLoading]       = useState(false);
  const [anchorEl,      setAnchorEl]      = useState(null);
  const [changePwOpen,  setChangePwOpen]  = useState(false);
  const [settingsForm,  setSettingsForm]  = useState({});
  const [settingsSaved, setSettingsSaved] = useState(false);
  const [settingsSaving,setSettingsSaving]= useState(false);

  // App Config state
  const [appConfig,    setAppConfig]    = useState(null);
  const [configSaving, setConfigSaving] = useState(false);
  const [configForm,   setConfigForm]   = useState({});

  const adminUsername = localStorage.getItem("adminUsername") || "Admin";
  const adminRole     = localStorage.getItem("adminRole")     || "admin";

  // ── Category state ────────────────────────────────────────────────────────
  const [catDialog, setCatDialog] = useState(false);
  const [editCat,   setEditCat]   = useState(null);
  const [catForm,   setCatForm]   = useState({ title:"", image:"" });

  // ── Product state ─────────────────────────────────────────────────────────
  const [prodDialog, setProdDialog] = useState(false);
  const [editProd,   setEditProd]   = useState(null);
  const [prodForm,   setProdForm]   = useState({
    name:"", price:"", rating:"4.5", isNew:false, image:"", description:"", stock:"", categoryId:"",
  });
  const [prodImages, setProdImages] = useState([]);

  // ── Banner state ──────────────────────────────────────────────────────────
  const [bannerDialog, setBannerDialog] = useState(false);
  const [editBanner,   setEditBanner]   = useState(null);
  const [bannerForm,   setBannerForm]   = useState({
    title:"", subtitle:"", image:"", badgeText:"", buttonText:"", price:"", sortOrder:"1",
  });

  // ── ✅ Offer state ────────────────────────────────────────────────────────
  const [offerDialog, setOfferDialog] = useState(false);
  const [editOffer,   setEditOffer]   = useState(null);
  const [offerForm,   setOfferForm]   = useState({
    title: "",
    subtitle: "",
    discountPercent: "",
    color: "#fce4ec",
    icon: "fa-tag",
    iconColor: "#e91e8c",
    isActive: true,
  });
  const [offersLoading, setOffersLoading] = useState(false);

  // ── Load data per tab ─────────────────────────────────────────────────────
  useEffect(() => {
    if (tab === 2) api.orders.getAll().then(r => r.success && setOrders(r.data));
    if (tab === 3) api.customers.getAll().then(r => r.success && setCustomers(r.data));
    if (tab === 4) api.heroBanners.getAll().then(r => r.success && setHeroBanners(r.data));
    if (tab === 5) {
      // Load offers fresh
      setOffersLoading(true);
      api.offers.getAll().then(r => {
        if (r.success) setOffers(r.data || []);
        setOffersLoading(false);
      });
    }
    if (tab === 6) {
      setSettingsForm({ ...siteSettings });
      api.siteSettings.getAll().then(res => {
        if (res.success && res.data) {
          const fresh = { ...siteSettings };
          if (Array.isArray(res.data)) {
            res.data.forEach(s => { if (s.key) fresh[s.key] = s.value; });
          } else { Object.assign(fresh, res.data); }
          setSettingsForm(fresh);
        }
      });
    }
    if (tab === 7) {
      api.appConfig.get().then(res => {
        if (res.success && res.data) {
          setAppConfig(res.data);
          setConfigForm(res.data);
        }
      });
    }
  }, [tab]);

  // ── Category CRUD ─────────────────────────────────────────────────────────
  const openAddCat  = () => { setEditCat(null); setCatForm({ title:"", image:"" }); setCatDialog(true); };
  const openEditCat = (c) => { setEditCat(c); setCatForm({ title:c.title, image:c.image }); setCatDialog(true); };
  const saveCat = async () => {
    setLoading(true);
    const res = editCat ? await api.categories.update(editCat.id, catForm) : await api.categories.create(catForm);
    if (res.success) {
      const u = await api.categories.getAll(); if (u.success) setCategories(u.data);
      pushNotification(editCat ? "Category updated! ✅" : "Category added! ✅", "success");
      setCatDialog(false);
    } else { pushNotification(res.message || "An error occurred", "error"); }
    setLoading(false);
  };
  const deleteCat = async (id) => {
    if (!window.confirm("Are you sure you want to delete this category?")) return;
    const res = await api.categories.delete(id);
    if (res.success) { setCategories(p => p.filter(x => x.id !== id)); pushNotification("Category deleted!", "info"); }
    else { pushNotification(res.message || "Delete failed ❌", "error"); }
  };

  // ── Product CRUD ──────────────────────────────────────────────────────────
  const openAddProd = () => {
    setEditProd(null);
    setProdForm({ name:"", price:"", rating:"4.5", isNew:false, image:"", description:"", stock:"", categoryId:"" });
    setProdImages([]); setProdDialog(true);
  };
  const openEditProd = (p) => {
    setEditProd(p);
    setProdForm({ name:p.name, price:p.price, rating:p.rating, isNew:p.isNew, image:p.image, description:p.description, stock:p.stock, categoryId:p.categoryId });
    const raw = p.productImages || [];
    const sorted = [...raw].sort((a,b) => { if (a.isPrimary&&!b.isPrimary) return -1; if (!a.isPrimary&&b.isPrimary) return 1; return (a.sortOrder??0)-(b.sortOrder??0); });
    setProdImages(sorted.map((img,i) => ({ imageUrl:img.imageUrl||img, isPrimary:img.isPrimary??(i===0), sortOrder:i })));
    setProdDialog(true);
  };
  const saveProd = async () => {
    if (!prodForm.name.trim()) return pushNotification("Please enter product name", "error");
    if (!prodForm.price)       return pushNotification("Please enter price", "error");
    if (!prodForm.categoryId)  return pushNotification("Please select a category", "error");
    setLoading(true);
    const primaryImg = prodImages.find(x => x.isPrimary);
    const mainImage  = primaryImg?.imageUrl || prodForm.image || (prodImages[0]?.imageUrl ?? "");
    const dto = { ...prodForm, image:mainImage, price:parseFloat(prodForm.price), stock:parseInt(prodForm.stock)||0, categoryId:parseInt(prodForm.categoryId), rating:parseFloat(prodForm.rating)||4.5, productImages:prodImages.map((img,i) => ({ imageUrl:img.imageUrl, isPrimary:img.isPrimary, sortOrder:i })) };
    const res = editProd ? await api.products.update(editProd.id,dto) : await api.products.create(dto);
    if (res.success) {
      const [feat, all] = await Promise.all([api.products.getFeatured(), api.products.getAll()]);
      if (feat.success) setProducts(feat.data);
      if (all.success)  setAllProducts(all.data);
      pushNotification(editProd ? "Product updated! ✅" : "Product added! ✅", "success");
      setProdDialog(false);
    } else { pushNotification(res.message || "An error occurred", "error"); }
    setLoading(false);
  };
  const deleteProd = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    await api.products.delete(id);
    setProducts(p => p.filter(x => x.id !== id));
    setAllProducts(p => p.filter(x => x.id !== id));
    pushNotification("Product deleted!", "info");
  };

  // ── Order status ──────────────────────────────────────────────────────────
  const updateOrderStatus = async (id, status) => {
    const res = await api.orders.updateStatus(id, { status });
    if (res.success) {
      setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
      pushNotification(`Order status updated to ${status}`, "success");
    } else { pushNotification("Failed to update status", "error"); }
  };

  // ── Banner CRUD ───────────────────────────────────────────────────────────
  const openAddBanner  = () => { setEditBanner(null); setBannerForm({ title:"", subtitle:"", image:"", badgeText:"", buttonText:"", price:"", sortOrder:"1" }); setBannerDialog(true); };
  const openEditBanner = (b) => { setEditBanner(b); setBannerForm({ title:b.title, subtitle:b.subtitle, image:b.image, badgeText:b.badgeText, buttonText:b.buttonText, price:b.price, sortOrder:b.sortOrder }); setBannerDialog(true); };
  const saveBanner = async () => {
    if (!bannerForm.title.trim()) return pushNotification("Please enter banner title", "error");
    setLoading(true);
    const dto = { ...bannerForm, price: bannerForm.price ? parseFloat(bannerForm.price) : null, sortOrder: parseInt(bannerForm.sortOrder)||1 };
    const res = editBanner ? await api.heroBanners.update(editBanner.id,dto) : await api.heroBanners.create(dto);
    if (res.success) {
      const u = await api.heroBanners.getAll(); if (u.success) setHeroBanners(u.data);
      pushNotification(editBanner ? "Banner updated! ✅" : "Banner added! ✅", "success");
      setBannerDialog(false);
    } else { pushNotification(res.message || "An error occurred", "error"); }
    setLoading(false);
  };
  const deleteBanner = async (id) => {
    if (!window.confirm("Delete this banner?")) return;
    await api.heroBanners.delete(id);
    setHeroBanners(p => p.filter(x => x.id !== id));
    pushNotification("Banner deleted!", "info");
  };
  const toggleBanner = async (id) => {
    const res = await api.heroBanners.toggle(id);
    if (res.success) setHeroBanners(p => p.map(b => b.id === id ? { ...b, isActive: !b.isActive } : b));
  };

  // ── ✅ Offer CRUD ─────────────────────────────────────────────────────────
  const OFFER_ICON_OPTIONS = [
    { value:"fa-tag",           label:"🏷️  Tag"              },
    { value:"fa-percent",       label:"🔢  Percent"          },
    { value:"fa-bolt",          label:"⚡  Bolt / Flash"     },
    { value:"fa-fire",          label:"🔥  Fire"             },
    { value:"fa-gift",          label:"🎁  Gift"             },
    { value:"fa-star",          label:"⭐  Star"             },
    { value:"fa-gem",           label:"💎  Gem"              },
    { value:"fa-crown",         label:"👑  Crown"            },
    { value:"fa-heart",         label:"❤️  Heart"            },
    { value:"fa-scissors",      label:"✂️  Scissors"         },
    { value:"fa-truck",         label:"🚚  Truck / Delivery" },
    { value:"fa-box",           label:"📦  Box"              },
    { value:"fa-store",         label:"🏪  Store"            },
    { value:"fa-leaf",          label:"🍃  Leaf"             },
    { value:"fa-ribbon",        label:"🎀  Ribbon"           },
    { value:"fa-palette",       label:"🎨  Palette"          },
    { value:"fa-wand-sparkles",  label:"✨  Sparkles"         },
    { value:"fa-calendar-star", label:"📅  Calendar"         },
  ];

  const BG_COLOR_OPTIONS = [
    { value:"#fce4ec", label:"Pink" },
    { value:"#e8f5e9", label:"Green" },
    { value:"#fff8e1", label:"Yellow" },
    { value:"#f3e5f5", label:"Purple" },
    { value:"#e3f2fd", label:"Blue" },
    { value:"#fbe9e7", label:"Orange" },
    { value:"#f5f5f5", label:"Grey" },
    { value:"#e0f7fa", label:"Cyan" },
  ];

  const ICON_COLOR_OPTIONS = [
    { value:"#e91e8c", label:"Pink" },
    { value:"#5a0032", label:"Maroon" },
    { value:"#d4a017", label:"Gold" },
    { value:"#2196f3", label:"Blue" },
    { value:"#4caf50", label:"Green" },
    { value:"#ff9800", label:"Orange" },
    { value:"#9c27b0", label:"Purple" },
    { value:"#f44336", label:"Red" },
    { value:"#00bcd4", label:"Cyan" },
    { value:"#795548", label:"Brown" },
  ];

  const openAddOffer = () => {
    setEditOffer(null);
    setOfferForm({
      title:"", subtitle:"", discountPercent:"",
      color:"#fce4ec", icon:"fa-tag", iconColor:"#e91e8c", isActive:true,
    });
    setOfferDialog(true);
  };

  const openEditOffer = (o) => {
    setEditOffer(o);
    setOfferForm({
      title:           o.title           || "",
      subtitle:        o.subtitle        || "",
      discountPercent: o.discountPercent != null ? String(o.discountPercent) : "",
      color:           o.color           || "#fce4ec",
      icon:            o.icon            || "fa-tag",
      iconColor:       o.iconColor       || "#e91e8c",
      isActive:        o.isActive != null ? o.isActive : true,
    });
    setOfferDialog(true);
  };

  const saveOffer = async () => {
    if (!offerForm.title.trim())    return pushNotification("Please enter offer title", "error");
    if (!offerForm.subtitle.trim()) return pushNotification("Please enter offer subtitle/description", "error");
    setLoading(true);
    const dto = {
      ...offerForm,
      discountPercent: offerForm.discountPercent ? parseFloat(offerForm.discountPercent) : null,
    };
    const res = editOffer
      ? await api.offers.update(editOffer.id, dto)
      : await api.offers.create(dto);

    if (res.success) {
      const fresh = await api.offers.getAll();
      if (fresh.success) setOffers(fresh.data || []);
      pushNotification(editOffer ? "Offer updated! ✅" : "Offer created! ✅", "success");
      setOfferDialog(false);
    } else {
      pushNotification(res.message || "An error occurred", "error");
    }
    setLoading(false);
  };

  const deleteOffer = async (id) => {
    if (!window.confirm("Delete this offer?")) return;
    const res = await api.offers.delete(id);
    if (res.success) {
      setOffers(p => p.filter(x => x.id !== id));
      pushNotification("Offer deleted!", "info");
    } else {
      pushNotification(res.message || "Delete failed", "error");
    }
  };

  const toggleOffer = async (id) => {
    const res = await api.offers.toggle(id);
    if (res.success) {
      setOffers(p => p.map(o => o.id === id ? { ...o, isActive: !o.isActive } : o));
      pushNotification("Offer status updated!", "success");
    } else {
      // Optimistic fallback if backend has no toggle endpoint
      setOffers(p => p.map(o => o.id === id ? { ...o, isActive: !o.isActive } : o));
    }
  };

  // ── App Config save
  const saveAppConfig = async () => {
    setConfigSaving(true);
    try {
      const res = await api.appConfig.update(configForm);
      if (res.success) {
        setAppConfig(res.data);
        setConfigForm(res.data);
        pushNotification("App configuration saved! ✅", "success");
      } else {
        pushNotification(res.message || "Save failed", "error");
      }
    } catch {
      pushNotification("Could not connect to server", "error");
    } finally {
      setConfigSaving(false);
    }
  };

  // ── Site Settings save ────────────────────────────────────────────────────
  const saveSettings = async () => {
    setSettingsSaving(true);
    try {
      const res = await api.siteSettings.updateBulk(settingsForm);
      if (res.success) {
        updateSiteSettings(settingsForm);
        setSettingsSaved(true);
        pushNotification("Settings saved! ✅", "success");
        setTimeout(() => setSettingsSaved(false), 4000);
      } else { pushNotification(res.message || "Failed to save settings", "error"); }
    } catch (err) {
      console.error("saveSettings error:", err);
      pushNotification("Could not connect to server", "error");
    } finally {
      setSettingsSaving(false);
    }
  };

  const handleLogout = () => {
    adminLogout();
    if (onLogout) onLogout();
  };

  // ── Tabs config ───────────────────────────────────────────────────────────
  const TABS = [
    "🛍️ Products",
    "📂 Categories",
    "📦 Orders",
    "👥 Customers",
    "🖼️ Hero Banners",
    "🏷️ Special Offers",
    "⚙️ Site Settings",
    "🔧 App Config",       // ← NEW: version, features, charges, UPI QR
  ];

  return (
    <Box sx={{ minHeight:"100vh", bgcolor:"#f8f4f0" }}>

      {/* ── Header ── */}
      <Box sx={{ bgcolor:MAROON, color:"#fff", px:3, py:1.5, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <Box sx={{ display:"flex", alignItems:"center", gap:1.5 }}>
          <Box sx={{ width:38, height:38, borderRadius:"50%", bgcolor:PINK, border:"2px solid #d4a017", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:900, fontSize:18, color:"#fff" }}>B</Box>
          <Box>
            <Typography sx={{ fontFamily:"'Cormorant Garamond', serif", fontWeight:800, fontSize:16, color:"#f0c040", lineHeight:1 }}>BEST Embroidery</Typography>
            <Typography sx={{ fontSize:11, color:"rgba(255,255,255,0.55)" }}>Admin Dashboard</Typography>
          </Box>
        </Box>

        <Box sx={{ display:"flex", alignItems:"center", gap:1 }}>
          {/* KPI chips */}
          {[
            { label:`${allProducts.length || products.length} Products`, bg:"rgba(233,30,140,0.18)", color:PINK },
            { label:`${categories.length} Categories`, bg:"rgba(240,192,64,0.18)", color:"#d4a017" },
            { label:`${(offers||[]).length} Offers`, bg:"rgba(33,150,243,0.18)", color:"#2196f3" },
          ].map(k => (
            <Chip key={k.label} label={k.label} size="small"
              sx={{ bgcolor:k.bg, color:k.color, fontWeight:700, fontSize:11,
                display:{ xs:"none", md:"flex" } }} />
          ))}

          {/* Admin menu */}
          <Box sx={{ display:"flex", alignItems:"center", gap:1, cursor:"pointer", ml:1 }}
            onClick={e => setAnchorEl(e.currentTarget)}>
            <Avatar sx={{ bgcolor:PINK, width:32, height:32, fontSize:14, fontWeight:700 }}>
              {adminUsername.charAt(0).toUpperCase()}
            </Avatar>
            <Box sx={{ display:{ xs:"none", sm:"block" } }}>
              <Typography sx={{ fontSize:13, fontWeight:700, lineHeight:1.1 }}>{adminUsername}</Typography>
              <Typography sx={{ fontSize:10, color:"rgba(255,255,255,0.55)", textTransform:"capitalize" }}>{adminRole}</Typography>
            </Box>
            <KeyboardArrowDownIcon sx={{ fontSize:16, color:"rgba(255,255,255,0.6)" }} />
          </Box>
          <Menu anchorEl={anchorEl} open={!!anchorEl} onClose={() => setAnchorEl(null)}>
            <MenuItem onClick={() => { setChangePwOpen(true); setAnchorEl(null); }}>
              <LockResetIcon sx={{ mr:1, fontSize:18 }} /> Change Password
            </MenuItem>
            <Divider />
            <MenuItem onClick={() => { handleLogout(); setAnchorEl(null); }} sx={{ color:"#f44336" }}>
              <LogoutIcon sx={{ mr:1, fontSize:18 }} /> Logout
            </MenuItem>
          </Menu>
        </Box>
      </Box>

      {/* ── Tabs ── */}
      <Box sx={{ px:3 }}>
        <Tabs value={tab} onChange={(_,v) => setTab(v)} variant="scrollable" scrollButtons="auto"
          sx={{ "& .Mui-selected":{ color:`${PINK} !important` }, "& .MuiTabs-indicator":{ bgcolor:PINK } }}>
          {TABS.map((label, i) => <Tab key={i} label={label} />)}
        </Tabs>

        {/* ── 0: Products ── */}
        {tab === 0 && (
          <Box sx={{ mt:2 }}>
            <Box sx={{ display:"flex", justifyContent:"flex-end", mb:2 }}>
              <Button startIcon={<AddIcon />} variant="contained" onClick={openAddProd}
                sx={{ bgcolor:PINK, "&:hover":{ bgcolor:DPINK } }}>
                + New Product
              </Button>
            </Box>
            <TableContainer component={Paper} sx={{ borderRadius:2 }}>
              <Table>
                <TableHead sx={{ bgcolor:MAROON }}>
                  <TableRow>
                    {["Image","Name","Price","Stock","Category","Photos","New","Actions"].map(h => (
                      <TableCell key={h} sx={{ color:"#fff", fontWeight:700 }}>{h}</TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {(allProducts.length ? allProducts : products).map(p => (
                    <TableRow key={p.id} hover>
                      <TableCell>
                        <Box sx={{ position:"relative", display:"inline-block" }}>
                          <Box component="img" src={p.image} sx={{ width:52, height:52, objectFit:"cover", borderRadius:1.5 }} />
                          {(p.productImages?.length > 1) && (
                            <Box sx={{ position:"absolute", top:-4, right:-4, bgcolor:PINK, color:"#fff", fontSize:9, fontWeight:800, width:18, height:18, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center" }}>{p.productImages.length}</Box>
                          )}
                        </Box>
                      </TableCell>
                      <TableCell sx={{ fontWeight:600 }}>{p.name}</TableCell>
                      <TableCell sx={{ color:PINK, fontWeight:700 }}>₹{p.price}</TableCell>
                      <TableCell>{p.stock}</TableCell>
                      <TableCell>{p.categoryTitle}</TableCell>
                      <TableCell>
                        <Chip label={p.productImages?.length > 0 ? `📷 ${p.productImages.length}` : "1"} size="small"
                          sx={{ bgcolor:p.productImages?.length>1?LPINK:"#f5f5f5", color:p.productImages?.length>1?PINK:"#888", fontWeight:700, fontSize:11 }} />
                      </TableCell>
                      <TableCell>{p.isNew ? <Chip label="NEW" size="small" sx={{ bgcolor:PINK, color:"#fff" }} /> : "-"}</TableCell>
                      <TableCell>
                        <IconButton size="small" onClick={() => openEditProd(p)} sx={{ color:"#1976d2" }}><EditIcon fontSize="small" /></IconButton>
                        <IconButton size="small" onClick={() => deleteProd(p.id)} sx={{ color:"#d32f2f" }}><DeleteIcon fontSize="small" /></IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        )}

        {/* ── 1: Categories ── */}
        {tab === 1 && (
          <Box sx={{ mt:2 }}>
            <Box sx={{ display:"flex", justifyContent:"flex-end", mb:2 }}>
              <Button startIcon={<AddIcon />} variant="contained" onClick={openAddCat}
                sx={{ bgcolor:PINK, "&:hover":{ bgcolor:DPINK } }}>
                New Category
              </Button>
            </Box>
            <TableContainer component={Paper} sx={{ borderRadius:2 }}>
              <Table>
                <TableHead sx={{ bgcolor:MAROON }}>
                  <TableRow>
                    {["Image","Title","Actions"].map(h => (
                      <TableCell key={h} sx={{ color:"#fff", fontWeight:700 }}>{h}</TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {categories.map(c => (
                    <TableRow key={c.id} hover>
                      <TableCell><Box component="img" src={c.image} sx={{ width:50, height:50, objectFit:"cover", borderRadius:"50%" }} /></TableCell>
                      <TableCell sx={{ fontWeight:600 }}>{c.title}</TableCell>
                      <TableCell>
                        <IconButton size="small" onClick={() => openEditCat(c)} sx={{ color:"#1976d2" }}><EditIcon fontSize="small" /></IconButton>
                        <IconButton size="small" onClick={() => deleteCat(c.id)} sx={{ color:"#d32f2f" }}><DeleteIcon fontSize="small" /></IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        )}

        {/* ── 2: Orders ── */}
        {tab === 2 && (
          <Box sx={{ mt:2 }}>
            <TableContainer component={Paper} sx={{ borderRadius:2 }}>
              <Table>
                <TableHead sx={{ bgcolor:MAROON }}>
                  <TableRow>
                    {["Order#","Customer","Amount","Payment","Status","Update Status"].map(h => (
                      <TableCell key={h} sx={{ color:"#fff", fontWeight:700 }}>{h}</TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {orders.map(o => (
                    <TableRow key={o.id} hover>
                      <TableCell sx={{ fontWeight:700, color:MAROON }}>{o.orderNumber}</TableCell>
                      <TableCell>
                        <Typography sx={{ fontWeight:600 }}>{o.customerName}</Typography>
                        <Typography sx={{ fontSize:12, color:"#888" }}>{o.deliveryAddress?.substring(0,30)}...</Typography>
                      </TableCell>
                      <TableCell sx={{ color:PINK, fontWeight:700 }}>₹{o.totalAmount}</TableCell>
                      <TableCell>{o.paymentMethod}</TableCell>
                      <TableCell>
                        <Chip label={o.status} size="small"
                          sx={{ bgcolor:(statusColors[o.status]||"#ff9800")+"20", color:statusColors[o.status]||"#ff9800", fontWeight:700 }} />
                      </TableCell>
                      <TableCell>
                        <FormControl size="small" sx={{ minWidth:140 }}>
                          <Select value={o.status} onChange={e => updateOrderStatus(o.id, e.target.value)}>
                            {["Pending","Confirmed","Shipped","Delivered","Cancelled"].map(s => (
                              <MenuItem key={s} value={s}>{s}</MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        )}

        {/* ── 3: Customers ── */}
        {tab === 3 && (
          <Box sx={{ mt:2 }}>
            <TableContainer component={Paper} sx={{ borderRadius:2 }}>
              <Table>
                <TableHead sx={{ bgcolor:MAROON }}>
                  <TableRow>
                    {["Name","Mobile","Email","City","State"].map(h => (
                      <TableCell key={h} sx={{ color:"#fff", fontWeight:700 }}>{h}</TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {customers.map(c => (
                    <TableRow key={c.id} hover>
                      <TableCell sx={{ fontWeight:600 }}>{c.name}</TableCell>
                      <TableCell>{c.mobile}</TableCell>
                      <TableCell>{c.email}</TableCell>
                      <TableCell>{c.city}</TableCell>
                      <TableCell>{c.state}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        )}

        {/* ── 4: Hero Banners ── */}
        {tab === 4 && (
          <Box sx={{ mt:2 }}>
            <Box sx={{ display:"flex", justifyContent:"flex-end", mb:2 }}>
              <Button startIcon={<AddIcon />} variant="contained" onClick={openAddBanner}
                sx={{ bgcolor:PINK, "&:hover":{ bgcolor:DPINK } }}>
                New Banner
              </Button>
            </Box>
            <TableContainer component={Paper} sx={{ borderRadius:2 }}>
              <Table>
                <TableHead sx={{ bgcolor:MAROON }}>
                  <TableRow>
                    {["Image","Title","Badge","Price","Order","Active","Actions"].map(h => (
                      <TableCell key={h} sx={{ color:"#fff", fontWeight:700 }}>{h}</TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {heroBanners.map(b => (
                    <TableRow key={b.id} hover>
                      <TableCell><Box component="img" src={b.image} sx={{ width:60, height:45, objectFit:"cover", borderRadius:1 }} /></TableCell>
                      <TableCell sx={{ fontWeight:600 }}>{b.title}</TableCell>
                      <TableCell><Chip label={b.badgeText} size="small" sx={{ bgcolor:LPINK, color:PINK }} /></TableCell>
                      <TableCell>{b.price ? `₹${b.price}` : "-"}</TableCell>
                      <TableCell>{b.sortOrder}</TableCell>
                      <TableCell>
                        <Switch checked={!!b.isActive} onChange={() => toggleBanner(b.id)}
                          sx={{ "& .MuiSwitch-switchBase.Mui-checked":{ color:PINK }, "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track":{ bgcolor:PINK } }} />
                      </TableCell>
                      <TableCell>
                        <IconButton size="small" onClick={() => openEditBanner(b)} sx={{ color:"#1976d2" }}><EditIcon fontSize="small" /></IconButton>
                        <IconButton size="small" onClick={() => deleteBanner(b.id)} sx={{ color:"#d32f2f" }}><DeleteIcon fontSize="small" /></IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        )}

        {/* ── ✅ 5: Special Offers ── */}
        {tab === 5 && (
          <Box sx={{ mt:2, pb:4 }}>

            {/* Header row */}
            <Box sx={{ display:"flex", alignItems:"center", justifyContent:"space-between", mb:2.5 }}>
              <Box>
                <Typography sx={{ fontWeight:800, fontSize:18, color:MAROON, display:"flex", alignItems:"center", gap:1 }}>
                  <LocalOfferIcon sx={{ color:PINK }} /> Special Offers Management
                </Typography>
                <Typography sx={{ fontSize:12, color:"#888", mt:0.3 }}>
                  Create and manage offer cards displayed on the Offers page and Home page.
                </Typography>
              </Box>
              <Button startIcon={<AddIcon />} variant="contained" onClick={openAddOffer}
                sx={{ bgcolor:PINK, "&:hover":{ bgcolor:DPINK }, fontWeight:700 }}>
                + New Offer
              </Button>
            </Box>

            {offersLoading ? (
              <Box sx={{ textAlign:"center", py:6 }}>
                <CircularProgress sx={{ color:PINK }} />
              </Box>
            ) : (offers || []).length === 0 ? (
              <Paper sx={{ p:6, textAlign:"center", borderRadius:2 }}>
                <LocalOfferIcon sx={{ fontSize:56, color:"#ddd", mb:2 }} />
                <Typography sx={{ color:"#888", fontSize:16, fontWeight:600, mb:1 }}>No offers yet</Typography>
                <Typography sx={{ color:"#bbb", fontSize:13, mb:3 }}>
                  Create your first special offer to display on the Offers page.
                </Typography>
                <Button variant="contained" startIcon={<AddIcon />} onClick={openAddOffer}
                  sx={{ bgcolor:PINK, "&:hover":{ bgcolor:DPINK } }}>
                  Create First Offer
                </Button>
              </Paper>
            ) : (
              <>
                {/* Cards grid preview */}
                <Box sx={{ display:"grid", gridTemplateColumns:{ xs:"1fr", sm:"repeat(2,1fr)", md:"repeat(3,1fr)", lg:"repeat(4,1fr)" }, gap:2, mb:3 }}>
                  {(offers || []).map(o => (
                    <Paper key={o.id} sx={{
                      p:2.5, borderRadius:2,
                      bgcolor: o.color || "#fce4ec",
                      border: `1px solid rgba(0,0,0,0.07)`,
                      opacity: o.isActive ? 1 : 0.5,
                      position:"relative",
                      transition:"box-shadow 0.25s",
                      "&:hover":{ boxShadow:"0 6px 24px rgba(90,0,50,0.13)" },
                    }}>
                      {/* Active badge */}
                      <Box sx={{ position:"absolute", top:8, right:8 }}>
                        <Chip
                          label={o.isActive ? "Active" : "Hidden"}
                          size="small"
                          sx={{ bgcolor: o.isActive ? "#e8f5e9" : "#f5f5f5", color: o.isActive ? "#2e7d32" : "#888", fontWeight:700, fontSize:10 }}
                        />
                      </Box>

                      {/* Icon circle */}
                      <Box sx={{ width:56, height:56, borderRadius:"50%", bgcolor:"rgba(255,255,255,0.6)", display:"flex", alignItems:"center", justifyContent:"center", mb:1.5, border:"2px solid rgba(255,255,255,0.8)" }}>
                        <i className={`fa-solid ${o.icon || "fa-tag"}`} style={{ fontSize:24, color: o.iconColor || PINK }} />
                      </Box>

                      <Typography sx={{ fontWeight:800, fontSize:15, color:"#222", mb:0.4, pr:5 }}>
                        {o.title}
                      </Typography>
                      <Typography sx={{ color:"#555", fontSize:12, mb:1.5, lineHeight:1.5 }}>
                        {o.subtitle}
                      </Typography>
                      {o.discountPercent != null && o.discountPercent !== "" && (
                        <Chip label={`${o.discountPercent}% OFF`} size="small"
                          sx={{ bgcolor:LPINK, color:PINK, fontWeight:700, fontSize:11, mb:1 }} />
                      )}
                      <Box sx={{ display:"flex", gap:0.5, mt:1 }}>
                        <Tooltip title="Edit Offer">
                          <IconButton size="small" onClick={() => openEditOffer(o)} sx={{ color:"#1976d2", bgcolor:"rgba(255,255,255,0.7)", "&:hover":{ bgcolor:"#fff" } }}>
                            <EditIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title={o.isActive ? "Hide Offer" : "Show Offer"}>
                          <IconButton size="small" onClick={() => toggleOffer(o.id)}
                            sx={{ color: o.isActive ? "#ff9800" : "#4caf50", bgcolor:"rgba(255,255,255,0.7)", "&:hover":{ bgcolor:"#fff" } }}>
                            {o.isActive ? <ToggleOnIcon /> : <ToggleOffIcon />}
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete Offer">
                          <IconButton size="small" onClick={() => deleteOffer(o.id)} sx={{ color:"#d32f2f", bgcolor:"rgba(255,255,255,0.7)", "&:hover":{ bgcolor:"#fff" } }}>
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </Paper>
                  ))}
                </Box>

                {/* Table view */}
                <Typography sx={{ fontWeight:700, color:MAROON, mb:1.5, fontSize:14 }}>All Offers — Table View</Typography>
                <TableContainer component={Paper} sx={{ borderRadius:2 }}>
                  <Table size="small">
                    <TableHead sx={{ bgcolor:MAROON }}>
                      <TableRow>
                        {["Icon","Title","Subtitle","Discount","BG Colour","Status","Actions"].map(h => (
                          <TableCell key={h} sx={{ color:"#fff", fontWeight:700, fontSize:12 }}>{h}</TableCell>
                        ))}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {(offers || []).map(o => (
                        <TableRow key={o.id} hover>
                          <TableCell>
                            <Box sx={{ width:36, height:36, borderRadius:"50%", bgcolor: o.color||"#fce4ec", display:"flex", alignItems:"center", justifyContent:"center" }}>
                              <i className={`fa-solid ${o.icon||"fa-tag"}`} style={{ fontSize:16, color: o.iconColor||PINK }} />
                            </Box>
                          </TableCell>
                          <TableCell sx={{ fontWeight:700, color:MAROON }}>{o.title}</TableCell>
                          <TableCell sx={{ color:"#555", maxWidth:200 }}>
                            <Typography sx={{ fontSize:12, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", maxWidth:200 }}>
                              {o.subtitle}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            {o.discountPercent != null && o.discountPercent !== ""
                              ? <Chip label={`${o.discountPercent}%`} size="small" sx={{ bgcolor:LPINK, color:PINK, fontWeight:700 }} />
                              : <Typography sx={{ color:"#bbb", fontSize:12 }}>—</Typography>}
                          </TableCell>
                          <TableCell>
                            <Box sx={{ display:"flex", alignItems:"center", gap:1 }}>
                              <Box sx={{ width:20, height:20, borderRadius:3, bgcolor: o.color||"#fce4ec", border:"1px solid #ddd" }} />
                              <Typography sx={{ fontSize:11, color:"#888" }}>{o.color||"#fce4ec"}</Typography>
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Switch checked={!!o.isActive} onChange={() => toggleOffer(o.id)} size="small"
                              sx={{ "& .MuiSwitch-switchBase.Mui-checked":{ color:PINK }, "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track":{ bgcolor:PINK } }} />
                          </TableCell>
                          <TableCell>
                            <IconButton size="small" onClick={() => openEditOffer(o)} sx={{ color:"#1976d2" }}><EditIcon fontSize="small" /></IconButton>
                            <IconButton size="small" onClick={() => deleteOffer(o.id)} sx={{ color:"#d32f2f" }}><DeleteIcon fontSize="small" /></IconButton>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </>
            )}
          </Box>
        )}

        {/* ── 6: Site Settings ── */}
        {tab === 6 && (
          <Box sx={{ mt:2, pb:4 }}>
            <Box sx={{ display:"flex", alignItems:"center", justifyContent:"space-between", mb:2 }}>
              <Typography sx={{ fontWeight:800, fontSize:18, color:MAROON }}>
                ⚙️ Site Settings — Navbar, Footer &amp; Contact Info
              </Typography>
              <Button variant="contained"
                startIcon={settingsSaving ? <CircularProgress size={16} sx={{ color:"#fff" }} /> : <SaveIcon />}
                onClick={saveSettings} disabled={settingsSaving}
                sx={{ bgcolor:PINK, "&:hover":{ bgcolor:DPINK }, fontWeight:700, minWidth:160 }}>
                {settingsSaving ? "Saving..." : "Save All Settings"}
              </Button>
            </Box>

            {settingsSaved && (
              <Alert severity="success" sx={{ mb:2, borderRadius:2 }}>
                ✅ Settings saved! Navbar and Footer have been updated.
              </Alert>
            )}

            <Box sx={{ display:"grid", gridTemplateColumns:{ xs:"1fr", md:"1fr 1fr" }, gap:3 }}>

              {/* Brand */}
              <Paper sx={{ p:3, borderRadius:2 }}>
                <Typography sx={{ fontWeight:700, fontSize:14, color:MAROON, mb:2 }}>🏷️ Brand / Logo Settings</Typography>
                <Box sx={{ display:"flex", flexDirection:"column", gap:2 }}>
                  <TextField fullWidth size="small" label="Site Name" value={settingsForm.siteName||""} helperText="Shown in Navbar and Footer" onChange={e => setSettingsForm(p => ({ ...p, siteName:e.target.value }))} />
                  <TextField fullWidth size="small" label="Logo Letter" value={settingsForm.logoText||""} helperText="Single letter in logo circle (e.g. B)" inputProps={{ maxLength:2 }} onChange={e => setSettingsForm(p => ({ ...p, logoText:e.target.value }))} />
                  <TextField fullWidth size="small" label="Logo Tagline" value={settingsForm.logoTagline||""} helperText="Small text below site name" onChange={e => setSettingsForm(p => ({ ...p, logoTagline:e.target.value }))} />
                  <TextField fullWidth size="small" label="Top Bar Welcome Message" value={settingsForm.welcomeMsg||""} onChange={e => setSettingsForm(p => ({ ...p, welcomeMsg:e.target.value }))} />
                  <TextField fullWidth size="small" label="Footer Description" multiline rows={2} value={settingsForm.footerDesc||""} onChange={e => setSettingsForm(p => ({ ...p, footerDesc:e.target.value }))} />
                </Box>
              </Paper>

              {/* Contact */}
              <Paper sx={{ p:3, borderRadius:2 }}>
                <Typography sx={{ fontWeight:700, fontSize:14, color:MAROON, mb:2 }}>📞 Contact Information</Typography>
                <Box sx={{ display:"flex", flexDirection:"column", gap:2 }}>
                  <TextField fullWidth size="small" label="Phone Number" value={settingsForm.phone||""} helperText="Shown in TopBar, Footer and Contact page" onChange={e => setSettingsForm(p => ({ ...p, phone:e.target.value }))} />
                  <TextField fullWidth size="small" label="WhatsApp Number" value={settingsForm.whatsapp||""} helperText="Used for WhatsApp chat link" onChange={e => setSettingsForm(p => ({ ...p, whatsapp:e.target.value }))} />
                  <TextField fullWidth size="small" label="Email Address" value={settingsForm.email||""} onChange={e => setSettingsForm(p => ({ ...p, email:e.target.value }))} />
                  <TextField fullWidth size="small" label="Office Address" multiline rows={2} value={settingsForm.address||""} helperText="Shown in Footer and Contact page" onChange={e => setSettingsForm(p => ({ ...p, address:e.target.value }))} />
                </Box>
              </Paper>

              {/* Social */}
              <Paper sx={{ p:3, borderRadius:2 }}>
                <Typography sx={{ fontWeight:700, fontSize:14, color:MAROON, mb:2, display:"flex", alignItems:"center", gap:1 }}>
                  <PublicIcon sx={{ fontSize:18 }} /> Social Media Links
                </Typography>
                <Box sx={{ display:"flex", flexDirection:"column", gap:2 }}>
                  <TextField fullWidth size="small" label="Instagram URL" value={settingsForm.instagram||""} placeholder="https://instagram.com/yourpage" onChange={e => setSettingsForm(p => ({ ...p, instagram:e.target.value }))} />
                  <TextField fullWidth size="small" label="Facebook URL"  value={settingsForm.facebook||""}  placeholder="https://facebook.com/yourpage"  onChange={e => setSettingsForm(p => ({ ...p, facebook:e.target.value }))} />
                  <TextField fullWidth size="small" label="YouTube URL"   value={settingsForm.youtube||""}   placeholder="https://youtube.com/@yourchannel" onChange={e => setSettingsForm(p => ({ ...p, youtube:e.target.value }))} />
                </Box>
              </Paper>

              {/* About */}
              <Paper sx={{ p:3, borderRadius:2 }}>
                <Typography sx={{ fontWeight:700, fontSize:14, color:MAROON, mb:2 }}>📄 About Page Information</Typography>
                <Box sx={{ display:"flex", flexDirection:"column", gap:2 }}>
                  <TextField fullWidth size="small" label="Year Founded" value={settingsForm.yearFounded||""} helperText='e.g. "2010"' onChange={e => setSettingsForm(p => ({ ...p, yearFounded:e.target.value }))} />
                  <TextField fullWidth size="small" label="Years of Experience" value={settingsForm.yearsExp||""} helperText='e.g. "15+"' onChange={e => setSettingsForm(p => ({ ...p, yearsExp:e.target.value }))} />
                  <TextField fullWidth size="small" label="Cities Served" value={settingsForm.citiesServed||""} helperText='e.g. "500+"' onChange={e => setSettingsForm(p => ({ ...p, citiesServed:e.target.value }))} />
                </Box>
              </Paper>
            </Box>

            {/* Festival Banner Settings */}
            <Paper sx={{ mt:3, p:3, borderRadius:2, border:`2px solid ${LPINK}` }}>
              <Typography sx={{ fontWeight:700, fontSize:14, color:MAROON, mb:2, display:"flex", alignItems:"center", gap:1 }}>
                <FlashOnIcon sx={{ color:PINK, fontSize:18 }} /> Festival Banner Settings
              </Typography>
              <Box sx={{ display:"grid", gridTemplateColumns:{ xs:"1fr", md:"1fr 1fr" }, gap:2 }}>
                <TextField fullWidth size="small" label="Banner Title" value={settingsForm.festBannerTitle||""} placeholder="🎉 Festival Season Sale!" onChange={e => setSettingsForm(p => ({ ...p, festBannerTitle:e.target.value }))} />
                <TextField fullWidth size="small" label="Banner Subtitle" value={settingsForm.festBannerSubtitle||""} placeholder="Get 20% OFF on all designs" onChange={e => setSettingsForm(p => ({ ...p, festBannerSubtitle:e.target.value }))} />
                <TextField fullWidth size="small" label="Coupon Code" value={settingsForm.festBannerCode||""} placeholder="FEST20" onChange={e => setSettingsForm(p => ({ ...p, festBannerCode:e.target.value }))} />
                <TextField fullWidth size="small" label="Button Text" value={settingsForm.festBannerBtnText||""} placeholder="Shop Now" onChange={e => setSettingsForm(p => ({ ...p, festBannerBtnText:e.target.value }))} />
                <FormControl fullWidth size="small">
                  <InputLabel>Show Festival Banner?</InputLabel>
                  <Select value={settingsForm.festBannerActive||"true"} label="Show Festival Banner?" onChange={e => setSettingsForm(p => ({ ...p, festBannerActive:e.target.value }))}>
                    <MenuItem value="true">✅ Yes — Show Banner</MenuItem>
                    <MenuItem value="false">❌ No — Hide Banner</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </Paper>

            {/* Live Preview */}
            <Paper sx={{ mt:3, p:3, borderRadius:2, bgcolor:"#f8f9fa" }}>
              <Typography sx={{ fontWeight:700, color:MAROON, mb:2 }}>👁️ Live Preview — Navbar Logo</Typography>
              <Box sx={{ display:"flex", alignItems:"center", gap:1.5, p:2, bgcolor:"#fff", borderRadius:2, border:"1px solid #f0f0f0", width:"fit-content" }}>
                <Box sx={{ width:46, height:46, borderRadius:"50%", border:"2px solid #d4a017", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, fontWeight:900, color:PINK }}>
                  {(settingsForm.logoText||"B").charAt(0).toUpperCase()}
                </Box>
                <Box>
                  <Typography sx={{ fontWeight:800, fontSize:20, color:PINK, lineHeight:1.1 }}>
                    {(settingsForm.siteName||"BEST").split(" ")[0]}
                  </Typography>
                  <Typography sx={{ fontSize:9, color:"#5a0032", letterSpacing:2, textTransform:"uppercase" }}>
                    {settingsForm.logoTagline||"Embroidery Designs"}
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Box>
        )}
      </Box>


        {/* ── 7: App Config ── */}
        {tab === 7 && (
          <Box sx={{ mt:2, pb:4 }}>
            <Box sx={{ display:"flex", alignItems:"center", justifyContent:"space-between", mb:3 }}>
              <Box>
                <Typography sx={{ fontWeight:800, fontSize:18, color:MAROON }}>🔧 App Configuration</Typography>
                <Typography sx={{ fontSize:12, color:"#888", mt:0.3 }}>
                  Control app version, feature flags, service charges, and UPI QR settings.
                </Typography>
              </Box>
              <Button variant="contained" onClick={saveAppConfig} disabled={configSaving}
                sx={{ bgcolor:PINK, "&:hover":{ bgcolor:DPINK }, fontWeight:700, minWidth:160 }}>
                {configSaving ? <><CircularProgress size={16} sx={{ color:"#fff", mr:1 }} />Saving...</> : "💾 Save Config"}
              </Button>
            </Box>

            <Box sx={{ display:"grid", gridTemplateColumns:{ xs:"1fr", md:"1fr 1fr" }, gap:3 }}>

              {/* Version */}
              <Paper sx={{ p:3, borderRadius:2 }}>
                <Typography sx={{ fontWeight:700, fontSize:14, color:MAROON, mb:2 }}>📱 App Version & Update Alert</Typography>
                <Box sx={{ display:"flex", flexDirection:"column", gap:2 }}>
                  <TextField fullWidth size="small" label="Current Version"
                    value={configForm.currentVersion||""}
                    helperText="e.g. 1.0.1 — Users below minimum see update alert"
                    onChange={e => setConfigForm(p => ({...p, currentVersion:e.target.value}))} />
                  <TextField fullWidth size="small" label="Minimum Required Version"
                    value={configForm.minimumVersion||""}
                    helperText="Users below this see force-update alert (cannot dismiss)"
                    onChange={e => setConfigForm(p => ({...p, minimumVersion:e.target.value}))} />
                  <TextField fullWidth size="small" label="Update Message"
                    value={configForm.updateMessage||""}
                    onChange={e => setConfigForm(p => ({...p, updateMessage:e.target.value}))} />
                  <FormControl fullWidth size="small">
                    <InputLabel>Force Update</InputLabel>
                    <Select value={configForm.forceUpdate||false} label="Force Update"
                      onChange={e => setConfigForm(p => ({...p, forceUpdate:e.target.value}))}>
                      <MenuItem value={false}>No — user can dismiss</MenuItem>
                      <MenuItem value={true}>Yes — user must refresh</MenuItem>
                    </Select>
                  </FormControl>
                </Box>
              </Paper>

              {/* Feature Flags */}
              <Paper sx={{ p:3, borderRadius:2 }}>
                <Typography sx={{ fontWeight:700, fontSize:14, color:MAROON, mb:2 }}>🔌 Feature Flags (Enable / Disable)</Typography>
                {[
                  { key:"emailEnabled",    label:"Email Notifications",   desc:"Send order/payment emails to customers" },
                  { key:"whatsAppEnabled", label:"WhatsApp Notifications", desc:"Send WhatsApp messages to customers & admin" },
                  { key:"upiQrEnabled",    label:"UPI / PhonePe Payment",  desc:"Show QR payment at checkout" },
                  { key:"codEnabled",      label:"Cash on Delivery",        desc:"Allow COD option at checkout" },
                ].map(f => (
                  <Box key={f.key} sx={{ display:"flex", alignItems:"center", justifyContent:"space-between",
                    py:1.2, borderBottom:"1px solid #f0f0f0" }}>
                    <Box>
                      <Typography sx={{ fontWeight:600, fontSize:13 }}>{f.label}</Typography>
                      <Typography sx={{ fontSize:11, color:"#888" }}>{f.desc}</Typography>
                    </Box>
                    <Switch
                      checked={!!configForm[f.key]}
                      onChange={e => setConfigForm(p => ({...p, [f.key]:e.target.checked}))}
                      sx={{ "& .MuiSwitch-switchBase.Mui-checked":{ color:PINK },
                        "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track":{ bgcolor:PINK } }}
                    />
                  </Box>
                ))}
              </Paper>

              {/* Service Charges */}
              <Paper sx={{ p:3, borderRadius:2 }}>
                <Typography sx={{ fontWeight:700, fontSize:14, color:MAROON, mb:2 }}>💰 Service Charges</Typography>
                <Box sx={{ display:"flex", flexDirection:"column", gap:2 }}>
                  <TextField fullWidth size="small" label="Delivery Charge (₹)" type="number"
                    value={configForm.deliveryCharge||""}
                    helperText="Charged when order is below free-delivery threshold"
                    onChange={e => setConfigForm(p => ({...p, deliveryCharge:parseFloat(e.target.value)||0}))} />
                  <TextField fullWidth size="small" label="Free Delivery Above (₹)" type="number"
                    value={configForm.freeDeliveryAbove||""}
                    helperText="Orders above this amount get free delivery"
                    onChange={e => setConfigForm(p => ({...p, freeDeliveryAbove:parseFloat(e.target.value)||0}))} />
                  <TextField fullWidth size="small" label="Service Charge (%)" type="number"
                    value={configForm.serviceCharge||""}
                    helperText="Extra % on order total — set 0 to disable"
                    onChange={e => setConfigForm(p => ({...p, serviceCharge:parseFloat(e.target.value)||0}))} />
                </Box>
              </Paper>

              {/* UPI Settings + QR Preview */}
              <Paper sx={{ p:3, borderRadius:2 }}>
                <Typography sx={{ fontWeight:700, fontSize:14, color:MAROON, mb:2 }}>📱 UPI / PhonePe Settings</Typography>
                <Box sx={{ display:"flex", flexDirection:"column", gap:2, mb:2 }}>
                  <TextField fullWidth size="small" label="UPI ID"
                    value={configForm.upiId||""}
                    helperText="e.g. kavaliyadagiri@ybl"
                    onChange={e => setConfigForm(p => ({...p, upiId:e.target.value}))} />
                  <TextField fullWidth size="small" label="UPI Account Name"
                    value={configForm.upiName||""}
                    onChange={e => setConfigForm(p => ({...p, upiName:e.target.value}))} />
                </Box>
                {appConfig?.qrCodeBase64 ? (
                  <Box sx={{ textAlign:"center" }}>
                    <Typography sx={{ fontSize:12, color:"#888", mb:1 }}>
                      QR Code (auto-generated from UPI ID above — save to update):
                    </Typography>
                    <Box component="img" src={appConfig.qrCodeBase64} alt="UPI QR"
                      sx={{ width:160, height:160, border:"2px solid #6739b7", borderRadius:2 }} />
                    <Typography sx={{ fontSize:11, color:"#888", mt:0.5 }}>
                      After changing UPI ID, click Save Config to regenerate QR.
                    </Typography>
                  </Box>
                ) : (
                  <Alert severity="info" sx={{ mt:1 }}>
                    Save Config to generate UPI QR code.
                  </Alert>
                )}
              </Paper>

            </Box>
          </Box>
        )}

      {/* ═══ DIALOGS ═══════════════════════════════════════════════════════════ */}

      {/* Category Dialog */}
      <Dialog open={catDialog} onClose={() => setCatDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ bgcolor:MAROON, color:"#fff", fontWeight:700 }}>{editCat ? "Edit Category" : "Add New Category"}</DialogTitle>
        <DialogContent sx={{ pt:3, display:"flex", flexDirection:"column", gap:2 }}>
          <TextField fullWidth label="Category Title" value={catForm.title} onChange={e => setCatForm({...catForm,title:e.target.value})} />
          <TextField fullWidth label="Image URL" value={catForm.image} onChange={e => setCatForm({...catForm,image:e.target.value})} placeholder="https://..." />
          {catForm.image && <Box component="img" src={catForm.image} sx={{ width:80, height:80, objectFit:"cover", borderRadius:"50%", border:"3px solid #d4a017", mx:"auto" }} onError={e=>e.target.style.display="none"} />}
        </DialogContent>
        <DialogActions sx={{ p:2 }}>
          <Button onClick={() => setCatDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={saveCat} disabled={loading||!catForm.title.trim()} sx={{ bgcolor:PINK, "&:hover":{ bgcolor:DPINK } }}>
            {loading ? <CircularProgress size={20} sx={{ color:"#fff" }} /> : editCat ? "Update" : "Add"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Product Dialog */}
      <Dialog open={prodDialog} onClose={() => setProdDialog(false)} maxWidth="md" fullWidth PaperProps={{ sx:{ borderRadius:3, maxHeight:"94vh" } }}>
        <DialogTitle sx={{ bgcolor:MAROON, color:"#fff", fontWeight:700, py:2, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <Box sx={{ display:"flex", alignItems:"center", gap:1 }}>
            {editProd ? <EditIcon /> : <AddIcon />}
            {editProd ? "Edit Product" : "Add New Product"}
          </Box>
          <IconButton onClick={() => setProdDialog(false)} sx={{ color:"rgba(255,255,255,0.7)" }}><CloseIcon /></IconButton>
        </DialogTitle>
        <DialogContent sx={{ p:0, overflow:"auto" }}>
          <Box sx={{ display:"grid", gridTemplateColumns:{ xs:"1fr", md:"1fr 1fr" } }}>
            <Box sx={{ p:3, borderRight:{ md:"1px solid #f0f0f0" } }}>
              <Typography sx={{ fontWeight:800, fontSize:13, color:MAROON, mb:2, textTransform:"uppercase", letterSpacing:0.5 }}>📋 Basic Info</Typography>
              <Box sx={{ display:"flex", flexDirection:"column", gap:2 }}>
                <TextField fullWidth label="Product Name" size="small" value={prodForm.name} onChange={e => setProdForm({...prodForm,name:e.target.value})} />
                <Box sx={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:1.5 }}>
                  <TextField label="Price (₹)" type="number" size="small" value={prodForm.price} onChange={e => setProdForm({...prodForm,price:e.target.value})} />
                  <TextField label="Stock" type="number" size="small" value={prodForm.stock} onChange={e => setProdForm({...prodForm,stock:e.target.value})} />
                </Box>
                <Box sx={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:1.5 }}>
                  <TextField label="Rating (0-5)" type="number" size="small" value={prodForm.rating} onChange={e => setProdForm({...prodForm,rating:e.target.value})} inputProps={{ step:"0.1", min:"0", max:"5" }} />
                  <FormControl fullWidth size="small">
                    <InputLabel>Category</InputLabel>
                    <Select value={prodForm.categoryId} label="Category" onChange={e => setProdForm({...prodForm,categoryId:e.target.value})}>
                      {categories.map(c => <MenuItem key={c.id} value={c.id}>{c.title}</MenuItem>)}
                    </Select>
                  </FormControl>
                </Box>
                <TextField fullWidth label="Main Image URL (optional)" size="small" value={prodForm.image} onChange={e => setProdForm({...prodForm,image:e.target.value})} helperText="Auto-filled when you set a Primary image" />
                <TextField fullWidth label="Description" multiline rows={3} size="small" value={prodForm.description} onChange={e => setProdForm({...prodForm,description:e.target.value})} />
                <FormControl fullWidth size="small">
                  <InputLabel>New Badge?</InputLabel>
                  <Select value={prodForm.isNew} label="New Badge?" onChange={e => setProdForm({...prodForm,isNew:e.target.value})}>
                    <MenuItem value={true}>✨ Yes — Show NEW badge</MenuItem>
                    <MenuItem value={false}>No badge</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </Box>
            <Box sx={{ p:3, bgcolor:"#fafafa" }}>
              <Typography sx={{ fontWeight:800, fontSize:13, color:MAROON, mb:2, textTransform:"uppercase", letterSpacing:0.5 }}>🖼️ Product Images (URL)</Typography>
              <MultiImageManager images={prodImages} onChange={setProdImages} />
            </Box>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p:2.5, borderTop:"1px solid #f0f0f0", bgcolor:"#fff", gap:1.5, justifyContent:"space-between" }}>
          <Box>{prodImages.length > 0 && <Chip icon={<AddPhotoAlternateIcon />} label={`${prodImages.length} image${prodImages.length>1?"s":""} added`} size="small" sx={{ bgcolor:LPINK, color:PINK, fontWeight:700 }} />}</Box>
          <Box sx={{ display:"flex", gap:1.5 }}>
            <Button onClick={() => setProdDialog(false)} variant="outlined" sx={{ borderColor:"#e0e0e0", color:"#666" }}>Cancel</Button>
            <Button variant="contained" onClick={saveProd} disabled={loading}
              sx={{ bgcolor:PINK, "&:hover":{ bgcolor:DPINK }, minWidth:150, fontWeight:700 }}>
              {loading ? <><CircularProgress size={18} sx={{ color:"#fff", mr:1 }} />Saving...</> : editProd ? "✅ Update Product" : "✅ Add Product"}
            </Button>
          </Box>
        </DialogActions>
      </Dialog>

      {/* Banner Dialog */}
      <Dialog open={bannerDialog} onClose={() => setBannerDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ bgcolor:MAROON, color:"#fff", fontWeight:700 }}>{editBanner ? "Edit Banner" : "Add New Banner"}</DialogTitle>
        <DialogContent sx={{ pt:3, display:"flex", flexDirection:"column", gap:2 }}>
          <TextField fullWidth label="Title (UPPERCASE)" value={bannerForm.title} onChange={e=>setBannerForm({...bannerForm,title:e.target.value})} placeholder="BRIDAL COLLECTION" />
          <TextField fullWidth label="Subtitle" value={bannerForm.subtitle} onChange={e=>setBannerForm({...bannerForm,subtitle:e.target.value})} />
          <TextField fullWidth label="Image URL" value={bannerForm.image} onChange={e=>setBannerForm({...bannerForm,image:e.target.value})} />
          <Box sx={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:2 }}>
            <TextField label="Badge Text" value={bannerForm.badgeText} onChange={e=>setBannerForm({...bannerForm,badgeText:e.target.value})} />
            <TextField label="Button Text" value={bannerForm.buttonText} onChange={e=>setBannerForm({...bannerForm,buttonText:e.target.value})} />
          </Box>
          <Box sx={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:2 }}>
            <TextField label="Starting Price (₹)" type="number" value={bannerForm.price} onChange={e=>setBannerForm({...bannerForm,price:e.target.value})} />
            <TextField label="Display Order" type="number" value={bannerForm.sortOrder} onChange={e=>setBannerForm({...bannerForm,sortOrder:e.target.value})} />
          </Box>
          {bannerForm.image && <Box component="img" src={bannerForm.image} sx={{ width:"100%", height:120, objectFit:"cover", borderRadius:1 }} onError={e=>e.target.style.display="none"} />}
        </DialogContent>
        <DialogActions sx={{ p:2 }}>
          <Button onClick={() => setBannerDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={saveBanner} disabled={loading} sx={{ bgcolor:PINK, "&:hover":{ bgcolor:DPINK } }}>
            {loading ? <CircularProgress size={20} sx={{ color:"#fff" }} /> : editBanner ? "Update" : "Add"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* ✅ Offer Dialog */}
      <Dialog open={offerDialog} onClose={() => setOfferDialog(false)} maxWidth="sm" fullWidth PaperProps={{ sx:{ borderRadius:3 } }}>
        <DialogTitle sx={{ bgcolor:MAROON, color:"#fff", fontWeight:700, display:"flex", alignItems:"center", gap:1 }}>
          <LocalOfferIcon />
          {editOffer ? "Edit Special Offer" : "Create New Offer"}
        </DialogTitle>
        <DialogContent sx={{ pt:3 }}>

          {/* Live mini-preview */}
          <Box sx={{ mb:3, p:2, bgcolor: offerForm.color||"#fce4ec", borderRadius:2, border:"1px solid rgba(0,0,0,0.06)", display:"flex", alignItems:"center", gap:2 }}>
            <Box sx={{ width:52, height:52, borderRadius:"50%", bgcolor:"rgba(255,255,255,0.6)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, border:"2px solid rgba(255,255,255,0.9)" }}>
              <i className={`fa-solid ${offerForm.icon||"fa-tag"}`} style={{ fontSize:22, color: offerForm.iconColor||PINK }} />
            </Box>
            <Box>
              <Typography sx={{ fontWeight:800, fontSize:14, color:"#222" }}>{offerForm.title || "Offer Title"}</Typography>
              <Typography sx={{ fontSize:12, color:"#555" }}>{offerForm.subtitle || "Offer description will appear here"}</Typography>
              {offerForm.discountPercent && (
                <Chip label={`${offerForm.discountPercent}% OFF`} size="small" sx={{ mt:0.5, bgcolor:LPINK, color:PINK, fontWeight:700, fontSize:10 }} />
              )}
            </Box>
          </Box>

          <Box sx={{ display:"flex", flexDirection:"column", gap:2 }}>
            {/* Title */}
            <TextField fullWidth label="Offer Title *" size="small"
              value={offerForm.title}
              placeholder="e.g. Bridal Special, Bulk Order, New Arrivals"
              onChange={e => setOfferForm(p => ({...p, title:e.target.value}))} />

            {/* Subtitle */}
            <TextField fullWidth label="Subtitle / Description *" size="small"
              value={offerForm.subtitle}
              placeholder="e.g. 30% off on all bridal designs"
              onChange={e => setOfferForm(p => ({...p, subtitle:e.target.value}))} />

            {/* Discount */}
            <TextField fullWidth label="Discount Percentage (optional)" size="small"
              type="number" inputProps={{ min:0, max:100 }}
              value={offerForm.discountPercent}
              placeholder="e.g. 20 (for 20%)"
              helperText="Leave blank if no specific % discount"
              onChange={e => setOfferForm(p => ({...p, discountPercent:e.target.value}))} />

            {/* Icon */}
            <FormControl fullWidth size="small">
              <InputLabel>Icon</InputLabel>
              <Select value={offerForm.icon||"fa-tag"} label="Icon"
                onChange={e => setOfferForm(p => ({...p, icon:e.target.value}))}>
                {OFFER_ICON_OPTIONS.map(o => (
                  <MenuItem key={o.value} value={o.value}>{o.label}</MenuItem>
                ))}
              </Select>
            </FormControl>

            {/* Colours row */}
            <Box sx={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:2 }}>
              <FormControl fullWidth size="small">
                <InputLabel>Card Background Colour</InputLabel>
                <Select value={offerForm.color||"#fce4ec"} label="Card Background Colour"
                  onChange={e => setOfferForm(p => ({...p, color:e.target.value}))}>
                  {BG_COLOR_OPTIONS.map(o => (
                    <MenuItem key={o.value} value={o.value}>
                      <Box sx={{ display:"flex", alignItems:"center", gap:1 }}>
                        <Box sx={{ width:18, height:18, borderRadius:2, bgcolor:o.value, border:"1px solid #ddd" }} />
                        {o.label}
                      </Box>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <FormControl fullWidth size="small">
                <InputLabel>Icon Colour</InputLabel>
                <Select value={offerForm.iconColor||"#e91e8c"} label="Icon Colour"
                  onChange={e => setOfferForm(p => ({...p, iconColor:e.target.value}))}>
                  {ICON_COLOR_OPTIONS.map(o => (
                    <MenuItem key={o.value} value={o.value}>
                      <Box sx={{ display:"flex", alignItems:"center", gap:1 }}>
                        <Box sx={{ width:18, height:18, borderRadius:2, bgcolor:o.value, border:"1px solid #ddd" }} />
                        {o.label}
                      </Box>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>

            {/* Active toggle */}
            <Box sx={{ display:"flex", alignItems:"center", gap:2, p:1.5, bgcolor:"#f8f9fa", borderRadius:1.5 }}>
              <Switch checked={!!offerForm.isActive}
                onChange={e => setOfferForm(p => ({...p, isActive:e.target.checked}))}
                sx={{ "& .MuiSwitch-switchBase.Mui-checked":{ color:PINK }, "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track":{ bgcolor:PINK } }} />
              <Box>
                <Typography sx={{ fontSize:13, fontWeight:600, color:"#333" }}>
                  {offerForm.isActive ? "✅ Active — Visible to customers" : "⏸️ Hidden — Not visible to customers"}
                </Typography>
                <Typography sx={{ fontSize:11, color:"#888" }}>Toggle to show/hide this offer on the site</Typography>
              </Box>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p:2.5, gap:1 }}>
          <Button onClick={() => setOfferDialog(false)} variant="outlined" sx={{ borderColor:"#e0e0e0", color:"#666" }}>Cancel</Button>
          <Button variant="contained" onClick={saveOffer} disabled={loading}
            sx={{ bgcolor:PINK, "&:hover":{ bgcolor:DPINK }, fontWeight:700, minWidth:140 }}>
            {loading
              ? <><CircularProgress size={18} sx={{ color:"#fff", mr:1 }} />Saving...</>
              : editOffer ? "✅ Update Offer" : "✅ Create Offer"
            }
          </Button>
        </DialogActions>
      </Dialog>

      {/* Change Password Dialog */}
      <ChangePasswordDialog
        open={changePwOpen}
        onClose={() => setChangePwOpen(false)}
        pushNotification={pushNotification}
      />
    </Box>
  );
};

export default AdminDashboard;
