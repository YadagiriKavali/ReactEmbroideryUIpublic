// ─────────────────────────────────────────────────────────────────────────────
// Checkout.js
// UPI Payment with Dynamic QR Code (amount pre-filled per session)
// QR session data saved to backend for security verification
// ─────────────────────────────────────────────────────────────────────────────
import React, { useState, useEffect, useRef } from "react";
import {
  Box, Container, Typography, TextField, Button, Paper, Divider,
  CircularProgress, Alert, Stepper, Step, StepLabel, Chip, Tabs, Tab,
} from "@mui/material";
import ContentCopyIcon  from "@mui/icons-material/ContentCopy";
import CheckCircleIcon  from "@mui/icons-material/CheckCircle";
import QrCode2Icon      from "@mui/icons-material/QrCode2";
import PhoneAndroidIcon from "@mui/icons-material/PhoneAndroid";
import VerifiedIcon     from "@mui/icons-material/Verified";
import { QRCodeSVG }    from "qrcode.react";
import { useApp }       from "../context/AppContext";
import { api }          from "../services/api";

// ─────────────────────────────────────────────────────────────────────────────
// Business UPI Configuration — update with your details
// ─────────────────────────────────────────────────────────────────────────────
const UPI_ID     = "9966430663@ybl";
const UPI_NAME   = "KAVALI YADAGIRI";
const SUPPORT_PH = "+91 99664 30663";

const PINK   = "#e91e8c";
const MAROON = "#5a0032";
const PURPLE = "#6739b7";
const GREEN  = "#2e7d32";
const STEPS  = ["Your Details", "Delivery Address", "Payment"];

// ─────────────────────────────────────────────────────────────────────────────
// buildUpiLink — creates a UPI deep link with amount pre-filled
// Customer scans → payment app opens → amount already set → just confirm
// ─────────────────────────────────────────────────────────────────────────────
const buildUpiLink = (amount, sessionId) =>
  `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(UPI_NAME)}&am=${amount}&cu=INR&tn=${encodeURIComponent(`BEST-${sessionId}`)}`;

// ─────────────────────────────────────────────────────────────────────────────
const Checkout = () => {
  const {
    cartItems, cartTotal,
    clearCart, navigate,
    pushNotification,
    customer, saveCustomer,
    appConfig,
  } = useApp();

  // Service charges loaded from backend XML
  const [charges, setCharges] = useState({
    deliveryCharge: 0, freeDeliveryAbove: 0,
    serviceChargePercent: 0, serviceChargeLabel: "Service Charge",
    gstEnabled: false, gstPercent: 0, minOrderAmount: 0,
  });
  const [chargesLoaded, setChargesLoaded] = useState(false);

  const [step,       setStep]       = useState(0);
  const [loading,    setLoading]    = useState(false);
  const [error,      setError]      = useState("");
  const [form,       setForm]       = useState({
    name:    customer?.name    || "",
    mobile:  customer?.mobile  || "",
    email:   customer?.email   || "",
    address: customer?.address || "",
    city:    customer?.city    || "",
    state:   customer?.state   || "Telangana",
    pincode: customer?.pincode || "",
  });

  // Payment
  const [utrNumber,  setUtrNumber]  = useState("");
  const [payerUpiId, setPayerUpiId] = useState("");
  const [payMethod,  setPayMethod]  = useState("PhonePe");
  const [payTab,     setPayTab]     = useState(0);
  const [copiedUpi,  setCopiedUpi]  = useState(false);
  const [copiedAmt,  setCopiedAmt]  = useState(false);

  // QR security session — generated once per checkout visit
  const [qrSessionId,   setQrSessionId]   = useState("");
  const [qrGeneratedAt, setQrGeneratedAt] = useState("");
  const [qrLink,        setQrLink]        = useState("");

  // Charges from XML (auto-updates when admin edits ServiceCharges.xml)
  const freeAbove        = charges.freeDeliveryAbove  || 999;
  const deliveryCharge   = cartTotal >= freeAbove ? 0 : (charges.deliveryCharge || 0);
  const serviceChargePct = charges.serviceChargePercent || 0;
  const serviceLabel     = charges.serviceChargeLabel   || "Service Charge";
  const serviceAmount    = Math.round(cartTotal * serviceChargePct / 100);
  const gstAmount        = charges.gstEnabled
    ? Math.round(cartTotal * (charges.gstPercent || 0) / 100) : 0;
  const finalTotal     = cartTotal + deliveryCharge + serviceAmount + gstAmount;

  // Load service charges from backend (reads ServiceCharges.xml)
  useEffect(() => {
    api.serviceCharges.get().then(res => {
      if (res.success && res.data) {
        setCharges(res.data);
      }
      setChargesLoaded(true);
    }).catch(() => setChargesLoaded(true));
  }, []);

  // Generate QR session on mount — unique per checkout attempt
  useEffect(() => {
    const sid  = `QR-${Date.now()}-${Math.random().toString(36).slice(2,8).toUpperCase()}`;
    const ts   = new Date().toISOString();
    setQrSessionId(sid);
    setQrGeneratedAt(ts);
    setQrLink(buildUpiLink(finalTotal, sid));
  }, [finalTotal]);

  const updateField = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const copyUpiId = () => {
    navigator.clipboard.writeText(UPI_ID);
    setCopiedUpi(true); setTimeout(() => setCopiedUpi(false), 2500);
  };
  const copyAmount = () => {
    navigator.clipboard.writeText(String(finalTotal));
    setCopiedAmt(true); setTimeout(() => setCopiedAmt(false), 2500);
  };

  const openUpiApp = (scheme) => {
    const map = {
      phonepe: `phonepe://pay?pa=${UPI_ID}&pn=${encodeURIComponent(UPI_NAME)}&am=${finalTotal}&cu=INR`,
      gpay:    `tez://upi/pay?pa=${UPI_ID}&pn=${encodeURIComponent(UPI_NAME)}&am=${finalTotal}&cu=INR`,
      paytm:   `paytmmp://pay?pa=${UPI_ID}&pn=${encodeURIComponent(UPI_NAME)}&am=${finalTotal}&cu=INR`,
      any:     qrLink,
    };
    window.location.href = map[scheme] || qrLink;
  };

  const validate = () => {
    setError("");
    if (step === 0) {
      if (!form.name.trim())                               { setError("Please enter your full name.");                           return false; }
      if (!form.mobile.trim() || form.mobile.length < 10) { setError("Please enter a valid 10-digit mobile number."); return false; }
    }
    if (step === 1) {
      if (!form.address.trim()) { setError("Please enter your delivery address."); return false; }
      if (!form.city.trim())    { setError("Please enter your city.");             return false; }
      if (!form.pincode.trim()) { setError("Please enter your pincode.");          return false; }
    }
    if (step === 2) {
      if (!utrNumber.trim() || utrNumber.trim().length < 10) {
        setError("Please enter a valid UTR / Transaction Reference Number (min 10 characters).");
        return false;
      }
    }
    return true;
  };

  const handlePlaceOrder = async () => {
    if (!validate()) return;
    setLoading(true); setError("");
    try {
      // 1. Get or register customer
      let customerId;
      const existing = await api.customers.getByMobile(form.mobile);
      if (existing.success && existing.data) {
        customerId = existing.data.id;
        saveCustomer({ ...form, id: customerId });
      } else {
        const reg = await api.customers.register({
          name: form.name, mobile: form.mobile, email: form.email,
          address: form.address, city: form.city, state: form.state, pincode: form.pincode,
        });
        if (!reg.success) { setError(reg.message || "Registration failed."); setLoading(false); return; }
        customerId = reg.data.id;
        saveCustomer({ ...form, id: customerId });
      }

      // 2. Create order
      const orderRes = await api.orders.create({
        customerId,
        paymentMethod:   payMethod,
        deliveryAddress: `${form.address}, ${form.city}, ${form.state} - ${form.pincode}`,
        items: cartItems.map(i => ({ productId: i.id, quantity: i.qty })),
      });
      if (!orderRes.success) { setError(orderRes.message || "Failed to place order."); setLoading(false); return; }

      const order = orderRes.data;

      // 3. Submit UPI payment with QR security metadata
      // qrCodeData    = exact UPI link shown to customer (amount embedded)
      // qrGeneratedAt = when QR was generated (admin can check: was QR made before payment?)
      // These two fields let admin verify:
      //   a) Amount in UTR matches amount in QR
      //   b) QR was generated before the payment timestamp
      //   c) No tampering between QR display and submission
      const payRes = await api.payment.submitUpi({
        orderId:         order.id,
        customerId,
        amount:          finalTotal,
        utrNumber:       utrNumber.trim().toUpperCase(),
        payerUpiId:      payerUpiId.trim(),
        payerName:       form.name,
        paymentMethod:   payMethod,
        deliveryAddress: `${form.address}, ${form.city}, ${form.state} - ${form.pincode}`,
        receiverName:    form.name,
        receiverMobile:  form.mobile,
        qrCodeData:      qrLink,         // full UPI deep link with amount
        qrGeneratedAt:   qrGeneratedAt,  // ISO timestamp
      });
      if (!payRes.success) { setError(payRes.message || "Failed to submit payment."); setLoading(false); return; }

      clearCart();
      pushNotification(`Order #${order.orderNumber} placed. We will verify your payment and notify you on WhatsApp.`, "success");
      navigate("orderSuccess", { order, payment: payRes.data });
    } catch (err) {
      console.error("Checkout error:", err);
      setError("An unexpected error occurred. Please try again.");
    }
    setLoading(false);
  };

  if (cartItems.length === 0) return (
    <Box sx={{ minHeight:"60vh", display:"flex", alignItems:"center", justifyContent:"center", flexDirection:"column", gap:2 }}>
      <Typography sx={{ color:"#888", fontSize:18 }}>Your cart is empty.</Typography>
      <Button variant="contained" onClick={() => navigate("designs")} sx={{ bgcolor:PINK, "&:hover":{ bgcolor:"#c2006e" } }}>
        Browse Designs
      </Button>
    </Box>
  );

  return (
    <Box sx={{ minHeight:"100vh", bgcolor:"#f8f4f0", py:4 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" sx={{ fontWeight:800, color:MAROON, mb:3, fontFamily:"'Cormorant Garamond',serif" }}>
          Checkout
        </Typography>
        <Stepper activeStep={step} sx={{ mb:4 }}>
          {STEPS.map(l => <Step key={l}><StepLabel>{l}</StepLabel></Step>)}
        </Stepper>
        <Box sx={{ display:"grid", gridTemplateColumns:{ xs:"1fr", md:"1fr 360px" }, gap:3 }}>

          {/* ── LEFT — Form ── */}
          <Paper sx={{ p:3, borderRadius:3 }}>
            {error && <Alert severity="error" sx={{ mb:2, borderRadius:2 }}>{error}</Alert>}

            {/* Step 0 */}
            {step === 0 && (
              <Box>
                <Typography sx={{ fontWeight:700, fontSize:17, color:MAROON, mb:2.5 }}>Your Details</Typography>
                <Box sx={{ display:"flex", flexDirection:"column", gap:2 }}>
                  <TextField fullWidth label="Full Name *" value={form.name} onChange={e => updateField("name", e.target.value)} />
                  <TextField fullWidth label="Mobile Number *" value={form.mobile} onChange={e => updateField("mobile", e.target.value)}
                    inputProps={{ maxLength:10 }} helperText="Enter your WhatsApp number — order updates will be sent here" />
                  <TextField fullWidth label="Email (optional)" value={form.email} onChange={e => updateField("email", e.target.value)} />
                </Box>
              </Box>
            )}

            {/* Step 1 */}
            {step === 1 && (
              <Box>
                <Typography sx={{ fontWeight:700, fontSize:17, color:MAROON, mb:2.5 }}>Delivery Address</Typography>
                <Box sx={{ display:"flex", flexDirection:"column", gap:2 }}>
                  <TextField fullWidth multiline rows={2} label="Door No / Street Address *" value={form.address} onChange={e => updateField("address", e.target.value)} />
                  <Box sx={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:2 }}>
                    <TextField fullWidth label="City *"  value={form.city}  onChange={e => updateField("city",  e.target.value)} />
                    <TextField fullWidth label="State"   value={form.state} onChange={e => updateField("state", e.target.value)} />
                  </Box>
                  <TextField fullWidth label="Pincode *" value={form.pincode} onChange={e => updateField("pincode", e.target.value)} inputProps={{ maxLength:6 }} />
                </Box>
              </Box>
            )}

            {/* Step 2 — Payment */}
            {step === 2 && (
              <Box>
                <Typography sx={{ fontWeight:700, fontSize:17, color:MAROON, mb:0.5 }}>Payment</Typography>
                <Alert severity="info" sx={{ mb:2, borderRadius:2, fontSize:13 }}>
                  Scan the QR or tap an app button to pay <strong>₹{finalTotal}</strong>. Then enter the UTR number below.
                </Alert>

                {/* Security badge */}
                <Box sx={{ display:"flex", alignItems:"center", gap:1, mb:2,
                  bgcolor:"#e8f5e9", border:"1px solid #a5d6a7", borderRadius:2, px:1.5, py:0.8 }}>
                  <VerifiedIcon sx={{ color:GREEN, fontSize:16 }} />
                  <Typography sx={{ fontSize:11, color:GREEN, fontWeight:600 }}>
                    Secure QR · Session: {qrSessionId} · Saved for verification
                  </Typography>
                </Box>

                <Tabs value={payTab} onChange={(_, v) => setPayTab(v)} sx={{ mb:2,
                  "& .MuiTab-root":{ fontSize:12, minHeight:40 },
                  "& .Mui-selected":{ color:`${PINK} !important` },
                  "& .MuiTabs-indicator":{ bgcolor:PINK } }}>
                  <Tab icon={<QrCode2Icon />}      iconPosition="start" label="Scan QR"  />
                  <Tab icon={<PhoneAndroidIcon />} iconPosition="start" label="Open App" />
                </Tabs>

                {/* QR Tab */}
                {payTab === 0 && (
                  <Box sx={{ textAlign:"center" }}>
                    <Box sx={{ display:"inline-flex", alignItems:"center", gap:1, mb:2,
                      bgcolor:"#e8f5e9", border:"2px solid #4caf50", borderRadius:20, px:2.5, py:0.8 }}>
                      <Typography sx={{ fontWeight:900, fontSize:22, color:GREEN }}>₹{finalTotal}</Typography>
                      <Typography sx={{ fontSize:12, color:"#555" }}>Pre-filled in QR ✅</Typography>
                    </Box>
                    <Box sx={{ display:"inline-block", p:2, bgcolor:"#fff", borderRadius:3,
                      boxShadow:"0 4px 20px rgba(0,0,0,0.12)", border:`3px solid ${PURPLE}` }}>
                      <QRCodeSVG value={qrLink} size={220} bgColor="#ffffff" fgColor="#1a1a1a" level="H" />
                    </Box>
                    <Typography sx={{ fontWeight:800, fontSize:15, color:PURPLE, mt:1 }}>
                      {appConfig?.upiName || UPI_NAME}
                    </Typography>
                    <Typography sx={{ fontSize:12, color:"#888", mb:2 }}>
                      Works with PhonePe · Google Pay · Paytm · Any UPI App
                    </Typography>
                    <Box sx={{ display:"flex", gap:1.5, justifyContent:"center", flexWrap:"wrap", mb:2 }}>
                      <Button size="small" variant="outlined" startIcon={copiedUpi ? <CheckCircleIcon /> : <ContentCopyIcon />}
                        onClick={copyUpiId} sx={{ borderColor:PURPLE, color:PURPLE, fontSize:12, borderRadius:20 }}>
                        {copiedUpi ? "Copied!" : "Copy UPI ID"}
                      </Button>
                      <Button size="small" variant="outlined" startIcon={copiedAmt ? <CheckCircleIcon /> : <ContentCopyIcon />}
                        onClick={copyAmount} sx={{ borderColor:GREEN, color:GREEN, fontSize:12, borderRadius:20 }}>
                        {copiedAmt ? "Copied!" : `Copy ₹${finalTotal}`}
                      </Button>
                    </Box>
                    <Box sx={{ p:1.5, bgcolor:"#f3e5f5", borderRadius:2, border:"1px solid #ce93d8", textAlign:"left" }}>
                      <Typography sx={{ fontSize:11, color:"#7b1fa2", mb:0.3 }}>UPI ID:</Typography>
                      <Typography sx={{ fontFamily:"monospace", fontWeight:700, color:"#4a0072", fontSize:14 }}>{UPI_ID}</Typography>
                    </Box>
                  </Box>
                )}

                {/* App Buttons Tab */}
                {payTab === 1 && (
                  <Box>
                    <Alert severity="success" sx={{ mb:2, borderRadius:2, fontSize:12 }}>
                      Tap a button — the app opens with <strong>₹{finalTotal}</strong> already filled.
                    </Alert>
                    <Box sx={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:1.5 }}>
                      {[
                        { label:"PhonePe",    scheme:"phonepe", bg:"#6739b7" },
                        { label:"Google Pay", scheme:"gpay",    bg:"#4285f4" },
                        { label:"Paytm",      scheme:"paytm",   bg:"#002970" },
                        { label:"Any UPI",    scheme:"any",     bg:"#ff6b00" },
                      ].map(app => (
                        <Button key={app.label} fullWidth variant="contained" onClick={() => openUpiApp(app.scheme)}
                          sx={{ bgcolor:app.bg, color:"#fff", "&:hover":{ bgcolor:app.bg, opacity:0.9 }, fontWeight:700, py:1.5, borderRadius:2, fontSize:13 }}>
                          {app.label}
                        </Button>
                      ))}
                    </Box>
                    <Box sx={{ mt:2, p:1.5, bgcolor:"#fff8e1", borderRadius:2, border:"1px solid #ffcc02" }}>
                      <Typography sx={{ fontSize:12, color:"#e65100" }}>
                        Note: App buttons work best on mobile. On desktop, use the QR tab.
                      </Typography>
                    </Box>
                  </Box>
                )}

                <Divider sx={{ my:2.5 }} />

                <Typography sx={{ fontWeight:700, color:MAROON, mb:1.5, fontSize:14 }}>
                  After paying, enter your UTR / Reference Number
                </Typography>
                <Box sx={{ display:"flex", gap:1, mb:2, flexWrap:"wrap" }}>
                  {["PhonePe","GPay","Paytm","Other UPI"].map(m => (
                    <Chip key={m} label={m} size="small" onClick={() => setPayMethod(m)}
                      sx={{ bgcolor:payMethod===m?PINK:"#f5f5f5", color:payMethod===m?"#fff":"#333",
                        fontWeight:payMethod===m?700:400, cursor:"pointer",
                        border:payMethod===m?`1px solid ${PINK}`:"1px solid #ddd" }} />
                  ))}
                </Box>
                <TextField fullWidth label="UTR / Transaction Reference Number *"
                  value={utrNumber} onChange={e => setUtrNumber(e.target.value.toUpperCase())}
                  placeholder="e.g. 426913578412"
                  helperText="PhonePe → History → tap transaction → copy UTR Number"
                  sx={{ mb:2 }}
                  inputProps={{ style:{ fontFamily:"monospace", fontWeight:700, letterSpacing:1.5 } }} />
                <TextField fullWidth label="Your UPI ID (optional)"
                  value={payerUpiId} onChange={e => setPayerUpiId(e.target.value)}
                  placeholder="yourname@ybl" helperText="Optional — helps us verify faster" sx={{ mb:1 }} />
                <Alert severity="success" sx={{ borderRadius:2, mt:1 }}>
                  After you submit, we will verify and send a WhatsApp + Email confirmation.
                </Alert>
              </Box>
            )}

            {/* Navigation */}
            <Box sx={{ display:"flex", gap:2, mt:3 }}>
              {step > 0 && (
                <Button variant="outlined" onClick={() => { setStep(s => s-1); setError(""); }}
                  sx={{ borderColor:PINK, color:PINK, fontWeight:700 }}>Back</Button>
              )}
              {step < 2 && (
                <Button fullWidth variant="contained" onClick={() => { if (validate()) setStep(s => s+1); }}
                  sx={{ bgcolor:PINK, "&:hover":{ bgcolor:"#c2006e" }, fontWeight:700, py:1.3 }}>
                  Next →
                </Button>
              )}
              {step === 2 && (
                <Button fullWidth variant="contained" onClick={handlePlaceOrder} disabled={loading}
                  sx={{ bgcolor:MAROON, "&:hover":{ bgcolor:"#3d0022" }, fontWeight:700, py:1.5, fontSize:15 }}>
                  {loading ? <CircularProgress size={22} sx={{ color:"#fff" }} /> : `Confirm Order — ₹${finalTotal}`}
                </Button>
              )}
            </Box>
          </Paper>

          {/* ── RIGHT — Order Summary ── */}
          <Paper sx={{ p:3, borderRadius:3, height:"fit-content" }}>
            <Typography sx={{ fontWeight:700, fontSize:16, color:MAROON, mb:2 }}>Order Summary</Typography>
            {cartItems.map(item => (
              <Box key={item.id} sx={{ display:"flex", gap:2, mb:2, alignItems:"center" }}>
                <Box component="img" src={item.image} sx={{ width:52, height:52, objectFit:"cover", borderRadius:1 }} />
                <Box sx={{ flex:1 }}>
                  <Typography sx={{ fontSize:13, fontWeight:600 }}>{item.name}</Typography>
                  <Typography sx={{ fontSize:12, color:"#888" }}>Qty: {item.qty}</Typography>
                </Box>
                <Typography sx={{ fontWeight:700, color:PINK }}>₹{item.price * item.qty}</Typography>
              </Box>
            ))}
            <Divider sx={{ my:1.5 }} />
            {[["Subtotal", `₹${cartTotal}`], ["Delivery", deliveryCharge===0?"FREE":`₹${deliveryCharge}`]].map(([l,v]) => (
              <Box key={l} sx={{ display:"flex", justifyContent:"space-between", mb:0.8 }}>
                <Typography sx={{ color:"#666", fontSize:13 }}>{l}</Typography>
                <Typography sx={{ fontWeight:600, fontSize:13, color:v==="FREE"?GREEN:"#333" }}>{v}</Typography>
              </Box>
            ))}
            {serviceAmount > 0 && (
              <Box sx={{ display:"flex", justifyContent:"space-between", mb:0.8 }}>
                <Typography sx={{ color:"#666", fontSize:13 }}>{serviceLabel} ({serviceChargePct}%)</Typography>
                <Typography sx={{ fontWeight:600, fontSize:13 }}>₹{serviceAmount}</Typography>
              </Box>
            )}
            {gstAmount > 0 && (
              <Box sx={{ display:"flex", justifyContent:"space-between", mb:0.8 }}>
                <Typography sx={{ color:"#666", fontSize:13 }}>GST ({charges.gstPercent}%)</Typography>
                <Typography sx={{ fontWeight:600, fontSize:13 }}>₹{gstAmount}</Typography>
              </Box>
            )}
            <Divider sx={{ my:1 }} />
            <Box sx={{ display:"flex", justifyContent:"space-between" }}>
              <Typography sx={{ fontWeight:800, fontSize:16 }}>Total</Typography>
              <Typography sx={{ fontWeight:800, fontSize:18, color:PINK }}>₹{finalTotal}</Typography>
            </Box>
            <Box sx={{ mt:2, p:2, bgcolor:"#f3e5f5", borderRadius:2, border:"1px solid #ce93d8" }}>
              <Typography sx={{ fontWeight:700, color:"#6a1b9a", fontSize:13, mb:1 }}>How it works:</Typography>
              {[`Scan QR or open app to pay ₹${finalTotal}`,"Enter UTR from your payment app","We verify in the bank","WhatsApp confirmation sent","Order dispatched via courier"].map((t,i) => (
                <Typography key={i} sx={{ fontSize:12, color:"#555", py:"3px" }}>{i+1}. {t}</Typography>
              ))}
            </Box>
            <Box sx={{ mt:1.5, p:1.5, bgcolor:"#e8f5e9", borderRadius:2, border:"1px solid #a5d6a7" }}>
              <Typography sx={{ fontSize:12, color:GREEN, fontWeight:600 }}>Need help? WhatsApp: {SUPPORT_PH}</Typography>
            </Box>
          </Paper>
        </Box>
      </Container>
    </Box>
  );
};

export default Checkout;
