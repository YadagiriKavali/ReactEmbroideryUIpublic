import React, { useState } from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "./theme/theme";
import { AppProvider, useApp } from "./context/AppContext";
import NotificationToast   from "./components/NotificationToast";
import CartDrawer          from "./components/CartDrawer";

import Home                from "./pages/Home";
import Designs             from "./pages/Designs";
import Categories          from "./pages/Categories";
import Offers              from "./pages/Offers";
import AboutUs             from "./pages/AboutUs";
import ContactUs           from "./pages/ContactUs";
import Checkout            from "./pages/Checkout";
import OrderSuccess        from "./pages/OrderSuccess";
import MyOrders            from "./pages/MyOrders";
import ProductDetails      from "./pages/ProductDetails";
import AdminLogin          from "./pages/admin/AdminLogin";
import AdminRegister       from "./pages/admin/AdminRegister";
import AdminChangePassword from "./pages/admin/AdminChangePassword";
import AdminDashboard      from "./pages/admin/AdminDashboard";
import OfferAlertBanner    from "./components/OfferAlertBanner";

// ── Alert banner colors per update type ────────────────────────────────────
const ALERT_COLORS = {
  maintenance: { bg:"#37474f", icon:"🔧" },
  critical:    { bg:"#b71c1c", icon:"🚨" },
  warning:     { bg:"#e65100", icon:"⚠️"  },
  info:        { bg:"#1565c0", icon:"🔔" },
};

const AppContent = () => {
  const [cartOpen, setCartOpen] = useState(false);
  const { currentPage, navigate, isAdmin, updateAlert, setUpdateAlert } = useApp();
  const cartClick = () => setCartOpen(true);

  // Alert banner config
  const alertCfg = ALERT_COLORS[updateAlert?.type] || ALERT_COLORS.info;

  const renderPage = () => {
    // Maintenance mode — block all pages except admin
    if (updateAlert?.type === "maintenance" && currentPage !== "admin") {
      return (
        <div style={{
          minHeight:"100vh", display:"flex", alignItems:"center",
          justifyContent:"center", flexDirection:"column", gap:16,
          background:"#f8f4f0", padding:40, textAlign:"center",
        }}>
          <div style={{ fontSize:64 }}>🔧</div>
          <h2 style={{ color:"#5a0032", margin:0 }}>Site Under Maintenance</h2>
          <p style={{ color:"#666", maxWidth:440, lineHeight:1.8 }}>
            {updateAlert.message}
          </p>
          <button onClick={() => window.location.reload()}
            style={{ background:"#e91e8c", color:"#fff", border:"none",
              borderRadius:6, padding:"10px 28px", fontWeight:700,
              cursor:"pointer", fontSize:14 }}>
            Check Again
          </button>
        </div>
      );
    }

    switch (currentPage) {
      case "home":           return <Home onCartClick={cartClick} />;
      case "designs":        return <Designs onCartClick={cartClick} />;
      case "categories":     return <Categories onCartClick={cartClick} />;
      case "offers":         return <Offers onCartClick={cartClick} />;
      case "about":          return <AboutUs onCartClick={cartClick} />;
      case "contact":        return <ContactUs onCartClick={cartClick} />;
      case "checkout":       return <Checkout />;
      case "orderSuccess":   return <OrderSuccess />;
      case "myorders":       return <MyOrders onCartClick={cartClick} />;
      case "productDetails": return <ProductDetails onCartClick={cartClick} />;

      case "adminLogin":
        return <AdminLogin
          onSuccess={()  => navigate("admin")}
          onForgot={()   => navigate("adminChangePassword")}
          onRegister={() => navigate("adminRegister")}
        />;
      case "adminRegister":
        return <AdminRegister onBack={() => navigate("adminLogin")} />;
      case "adminChangePassword":
        return <AdminChangePassword onBack={() => navigate("adminLogin")} />;
      case "admin":
        return isAdmin
          ? <AdminDashboard onLogout={() => navigate("home")} />
          : <AdminLogin
              onSuccess={()  => navigate("admin")}
              onForgot={()   => navigate("adminChangePassword")}
              onRegister={() => navigate("adminRegister")}
            />;
      default: return <Home onCartClick={cartClick} />;
    }
  };

  return (
    <>
      {/* ── Version Update / Maintenance Alert Banner ─────────────────────── */}
      {updateAlert && updateAlert.type !== "maintenance" && (
        <div style={{
          position:"fixed", top:0, left:0, right:0, zIndex:99999,
          background: alertCfg.bg,
          color:"#fff", padding:"10px 20px",
          display:"flex", alignItems:"center", justifyContent:"center",
          flexWrap:"wrap", gap:12,
          boxShadow:"0 2px 8px rgba(0,0,0,0.3)",
        }}>
          <span style={{ fontSize:18 }}>{alertCfg.icon}</span>

          <div style={{ textAlign:"center" }}>
            <span style={{ fontWeight:700, fontSize:14 }}>
              {updateAlert.message}
            </span>
            {updateAlert.releaseNotes && (
              <span style={{ fontSize:12, marginLeft:8, opacity:0.8 }}>
                — {updateAlert.releaseNotes}
              </span>
            )}
          </div>

          <button onClick={() => window.location.reload()} style={{
            background:"#fff", color: alertCfg.bg,
            border:"none", borderRadius:4, padding:"5px 18px",
            fontWeight:700, cursor:"pointer", fontSize:13,
          }}>
            Refresh Now
          </button>

          {!updateAlert.force && (
            <button onClick={() => setUpdateAlert(null)} style={{
              background:"transparent", color:"rgba(255,255,255,0.75)",
              border:"1px solid rgba(255,255,255,0.4)", borderRadius:4,
              padding:"5px 12px", cursor:"pointer", fontSize:12,
            }}>
              Later
            </button>
          )}
        </div>
      )}

      <OfferAlertBanner />
      <NotificationToast />
      {renderPage()}
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />

      {currentPage === "admin" && (
        <button onClick={() => navigate("home")} style={{
          position:"fixed", bottom:24, right:24, background:"#e91e8c", color:"#fff",
          border:"none", borderRadius:24, padding:"10px 20px", fontWeight:700,
          cursor:"pointer", zIndex:9998, boxShadow:"0 4px 16px rgba(0,0,0,0.2)", fontSize:14,
        }}>
          🏠 View Site
        </button>
      )}
    </>
  );
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppProvider>
        <AppContent />
      </AppProvider>
    </ThemeProvider>
  );
}

export default App;
