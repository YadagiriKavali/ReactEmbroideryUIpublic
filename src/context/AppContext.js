import React, { createContext, useContext, useState, useEffect } from "react";
import { api } from "../services/api";

const AppContext = createContext();

const DEFAULT_SETTINGS = {
  siteName:    "BEST Embroidery Designs",
  logoText:    "B",
  logoTagline: "Embroidery Designs",
  phone:       "+91 98765 43210",
  whatsapp:    "+91 98765 43210",
  email:       "info@bestembroidery.com",
  address:     "Hyderabad, Telangana, India",
  instagram:   "#",
  facebook:    "#",
  youtube:     "#",
  welcomeMsg:  "Welcome to BEST Embroidery Designs",
  footerDesc:  "We provide premium quality embroidery designs for sarees, blouses, shirts and all types of outfits.",
  yearFounded: "2010",
  yearsExp:    "15+",
  citiesServed:"500+",
  // Festival Banner
  festBannerTitle:   "🎉 Festival Season Sale!",
  festBannerSubtitle:"Get 20% OFF on all designs this festive season",
  festBannerCode:    "FEST20",
  festBannerActive:  "true",
  festBannerBtnText: "Shop Now",
};

export const AppProvider = ({ children }) => {
  const [products,      setProducts]      = useState([]);
  const [allProducts,   setAllProducts]   = useState([]);
  const [categories,    setCategories]    = useState([]);
  const [offers,        setOffers]        = useState([]);
  const [testimonials,  setTestimonials]  = useState([]);
  const [heroBanners,   setHeroBanners]   = useState([]);
  const [cartItems,     setCartItems]     = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading,       setLoading]       = useState(true);
  const [isAdmin,       setIsAdmin]       = useState(!!localStorage.getItem("adminToken"));
  const [siteSettings,  setSiteSettings]  = useState(DEFAULT_SETTINGS);
  const [appConfig,     setAppConfig]     = useState({
    emailEnabled:true, whatsAppEnabled:true, upiQrEnabled:true, codEnabled:true,
    deliveryCharge:0, freeDeliveryAbove:0, serviceCharge:0,
    upiId:"9966430663", upiName:"KAVALI YADAGIRI", upiQrImageUrl:"",
    qrCodeBase64:"", currentVersion:"1.0.0", updateAvailable:false, updateMessage:"",
  });
  const [updateAlert,   setUpdateAlert]   = useState(null);  // { message, force }
  const [offerAlerts,   setOfferAlerts]   = useState([]);   // active offer popups
  const [dismissedOffers, setDismissedOffers] = useState(
    JSON.parse(sessionStorage.getItem("dismissedOffers") || "[]")
  );
  const [customer,      setCustomer]      = useState(
    JSON.parse(localStorage.getItem("customer") || "null")
  );
  const [currentPage, setCurrentPage] = useState(() => {
    const path = window.location.pathname.replace("/", "").trim();
    const valid = [
      "home","admin","adminLogin","adminRegister","adminChangePassword",
      "productDetails","about","contact","orderSuccess",
      "designs","categories","offers","checkout","myorders",
    ];
    return valid.includes(path) ? path : "home";
  });
  const [pageData, setPageData] = useState(null);

  useEffect(() => { loadAll(); }, []);

  const loadAll = async () => {
    setLoading(true);
    try {
      const [prod, allProd, cat, off, test, banners, settings, config, alerts] = await Promise.all([
        api.products.getFeatured(),
        api.products.getAll(),
        api.categories.getAll(),
        api.offers.getAll(),
        api.testimonials.getAll(),
        api.heroBanners.getActive(),
        api.siteSettings.getAll(),
        api.appConfig.get(),
        api.offers.getAlerts(),
      ]);
      if (prod.success)    setProducts(prod.data);
      if (allProd.success) setAllProducts(allProd.data);
      if (cat.success)     setCategories(cat.data);
      if (off.success)     setOffers(off.data);
      if (test.success)    setTestimonials(test.data);
      if (banners.success) setHeroBanners(banners.data);

      // ✅ Merge site settings from API
      if (settings.success && settings.data) {
        const merged = { ...DEFAULT_SETTINGS };
        if (Array.isArray(settings.data)) {
          settings.data.forEach(s => {
            if (s.key) merged[s.key] = s.value;
          });
        } else if (typeof settings.data === "object") {
          Object.assign(merged, settings.data);
        }
        setSiteSettings(merged);
      }

      // ✅ Offer alerts — show popup to customers
      if (alerts?.success && Array.isArray(alerts.data) && alerts.data.length > 0) {
        setOfferAlerts(alerts.data);
      }

      // ✅ App config (features, UPI etc)
      if (config?.success && config.data) {
        setAppConfig(prev => ({ ...prev, ...config.data }));
      }

      // ✅ Version check — reads VersionControl.xml from backend
      const APP_VERSION = "1.0.0";  // Update this when you deploy new frontend
      try {
        const versionRes = await api.version.check(APP_VERSION);
        if (versionRes?.success && versionRes.data) {
          const vd = versionRes.data;
          if (vd.maintenanceMode) {
            setUpdateAlert({ message: vd.maintenanceMessage, force: true, type: "maintenance", releaseNotes: "" });
          } else if (vd.updateAvailable) {
            setUpdateAlert({ message: vd.updateMessage, force: vd.forceUpdate, type: vd.updateType, releaseNotes: vd.releaseNotes });
          }
        }
      } catch (e) {
        console.warn("Version check failed:", e.message);
      }

    } catch (e) {
      console.error("API Error:", e);
    }
    setLoading(false);
  };

  // Cart
  const addToCart = (product) => {
    setCartItems(prev => {
      const ex = prev.find(i => i.id === product.id);
      if (ex) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    pushNotification(`${product.name} added to cart! 🛒`, "success");
  };
  const removeFromCart = (id)      => setCartItems(p => p.filter(i => i.id !== id));
  const updateCartQty  = (id, qty) =>
    qty < 1 ? removeFromCart(id) : setCartItems(p => p.map(i => i.id === id ? { ...i, qty } : i));
  const clearCart  = () => setCartItems([]);
  const cartCount  = cartItems.reduce((s, i) => s + i.qty, 0);
  const cartTotal  = cartItems.reduce((s, i) => s + i.price * i.qty, 0);

  const pushNotification = (message, type = "info") => {
    const id = Date.now();
    setNotifications(p => [...p, { id, message, type }]);
    setTimeout(() => setNotifications(p => p.filter(n => n.id !== id)), 4000);
  };

  const updateCategory = async (id, dto) => {
    try {
      const result = await api.categories.update(id, dto);
      if (result.success) {
        setCategories(prev => prev.map(c => c.id === id ? { ...c, ...result.data } : c));
        pushNotification("Category updated! ✅", "success");
        return true;
      }
      pushNotification(result.message || "Update failed ❌", "error");
      return false;
    } catch {
      pushNotification("Update failed ❌", "error");
      return false;
    }
  };

  const deleteCategory = async (id) => {
    try {
      const result = await api.categories.delete(id);
      if (result.success) {
        setCategories(prev => prev.filter(c => c.id !== id));
        pushNotification("Category deleted! 🗑️", "success");
        return true;
      }
      pushNotification(result.message || "Delete failed ❌", "error");
      return false;
    } catch {
      pushNotification("Delete failed ❌", "error");
      return false;
    }
  };

  // ✅ updateSiteSettings — updates local state immediately (optimistic update)
  const updateSiteSettings = (newSettings) => {
    setSiteSettings(prev => ({ ...prev, ...newSettings }));
  };


  const dismissOffer = (offerId) => {
    const updated = [...dismissedOffers, offerId];
    setDismissedOffers(updated);
    sessionStorage.setItem("dismissedOffers", JSON.stringify(updated));
  };

  const navigate = (page, data = null) => {
    setCurrentPage(page);
    setPageData(data);
    window.scrollTo(0, 0);
  };

  const adminLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUsername");
    localStorage.removeItem("adminRole");
    setIsAdmin(false);
  };

  const saveCustomer = (data) => {
    localStorage.setItem("customer", JSON.stringify(data));
    setCustomer(data);
  };

  return (
    <AppContext.Provider value={{
      products, setProducts, allProducts, setAllProducts,
      categories, setCategories, offers, setOffers,
      testimonials, heroBanners, setHeroBanners,
      cartItems, addToCart, removeFromCart, updateCartQty, clearCart, cartCount, cartTotal,
      notifications, pushNotification,
      appConfig, setAppConfig, updateAlert, setUpdateAlert,
      offerAlerts, dismissedOffers, dismissOffer,
      isAdmin, setIsAdmin, adminLogout,
      currentPage, navigate, pageData,
      customer, saveCustomer,
      updateCategory, deleteCategory,
      siteSettings, setSiteSettings, updateSiteSettings,
      loading, loadAll,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
