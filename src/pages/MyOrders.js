import React, { useState, useEffect } from "react";
import {
  Box, Container, Typography, Paper, Chip, Divider,
  Button, TextField, CircularProgress,
  Accordion, AccordionSummary, AccordionDetails,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useApp }     from "../context/AppContext";
import PageLayout     from "../components/PageLayout";
import { api }        from "../services/api";

const statusColors = {
  Pending:"#ff9800", Confirmed:"#2196f3",
  Shipped:"#9c27b0", Delivered:"#4caf50", Cancelled:"#f44336",
};
const statusSteps = ["Pending","Confirmed","Shipped","Delivered"];

const MyOrders = ({ onCartClick }) => {
  const { customer, navigate, pushNotification } = useApp();
  const [orders,   setOrders]   = useState([]);
  const [loading,  setLoading]  = useState(false);
  const [mobile,   setMobile]   = useState(customer?.mobile || "");
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    if (customer?.id) fetchOrders(customer.id);
  }, []);

  const fetchOrders = async (cid) => {
    setLoading(true);
    const res = await api.orders.getByCustomer(cid);
    if (res.success) setOrders(res.data);
    setLoading(false); setSearched(true);
  };

  const searchByMobile = async () => {
    if (!mobile.trim()) return;
    setLoading(true);
    const custRes = await api.customers.getByMobile(mobile);
    if (custRes.success && custRes.data) {
      await fetchOrders(custRes.data.id);
    } else {
      pushNotification("No orders found for this mobile number", "error");
      setLoading(false); setSearched(true);
    }
  };

  return (
    <PageLayout onCartClick={onCartClick}>
      <Box sx={{ minHeight:"100vh", bgcolor:"#f8f4f0", py:4 }}>
        <Container maxWidth="md">
          <Typography variant="h4" sx={{ fontWeight:800, color:"#5a0032", mb:3,
            fontFamily:"'Cormorant Garamond', serif" }}>
            📦 My Orders
          </Typography>

          <Paper sx={{ p:2.5, borderRadius:2, mb:3, display:"flex", gap:2, alignItems:"center" }}>
            <TextField size="small" label="Search by Mobile Number" value={mobile}
              onChange={e => setMobile(e.target.value)}
              onKeyDown={e => e.key === "Enter" && searchByMobile()}
              sx={{ flex:1 }} />
            <Button variant="contained" onClick={searchByMobile}
              sx={{ bgcolor:"#e91e8c", "&:hover":{ bgcolor:"#c2006e" },
                fontWeight:700, whiteSpace:"nowrap" }}>
              Find Orders
            </Button>
          </Paper>

          {loading && (
            <Box sx={{ textAlign:"center", py:4 }}>
              <CircularProgress sx={{ color:"#e91e8c" }} />
            </Box>
          )}

          {!loading && searched && orders.length === 0 && (
            <Paper sx={{ p:4, textAlign:"center", borderRadius:2 }}>
              <Typography sx={{ color:"#888", fontSize:16, mb:2 }}>
                No orders found
              </Typography>
              <Button variant="contained" onClick={() => navigate("designs")}
                sx={{ bgcolor:"#e91e8c", "&:hover":{ bgcolor:"#c2006e" } }}>
                Start Shopping
              </Button>
            </Paper>
          )}

          {orders.map(order => (
            <Accordion key={order.id}
              sx={{ mb:2, borderRadius:"8px !important",
                "&:before":{ display:"none" },
                boxShadow:"0 2px 12px rgba(0,0,0,0.07)" }}>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Box sx={{ display:"flex", alignItems:"center",
                  justifyContent:"space-between", width:"100%", pr:2 }}>
                  <Box>
                    <Typography sx={{ fontWeight:700, color:"#5a0032" }}>
                      {order.orderNumber}
                    </Typography>
                    <Typography sx={{ fontSize:12, color:"#888" }}>
                      {new Date(order.createdAt).toLocaleDateString("en-IN")}
                    </Typography>
                  </Box>
                  <Box sx={{ display:"flex", alignItems:"center", gap:2 }}>
                    <Typography sx={{ fontWeight:700, color:"#e91e8c" }}>
                      ₹{order.totalAmount}
                    </Typography>
                    <Chip label={order.status} size="small"
                      sx={{ bgcolor:(statusColors[order.status]||"#ff9800")+"20",
                        color:statusColors[order.status]||"#ff9800", fontWeight:700 }} />
                  </Box>
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                {/* Status tracker */}
                <Box sx={{ display:"flex", justifyContent:"space-between", mb:3,
                  position:"relative" }}>
                  <Box sx={{ position:"absolute", top:12, left:"10%", right:"10%",
                    height:2, bgcolor:"#eee", zIndex:0 }} />
                  {statusSteps.map((s, i) => {
                    const activeIdx = statusSteps.indexOf(order.status);
                    const done = i <= activeIdx;
                    return (
                      <Box key={s} sx={{ textAlign:"center", zIndex:1, flex:1 }}>
                        <Box sx={{ width:24, height:24, borderRadius:"50%",
                          bgcolor:done?"#4caf50":"#ddd", mx:"auto", mb:0.5,
                          display:"flex", alignItems:"center", justifyContent:"center" }}>
                          {done && <span style={{ color:"#fff", fontSize:14 }}>✓</span>}
                        </Box>
                        <Typography sx={{ fontSize:10,
                          color:done?"#4caf50":"#aaa", fontWeight:done?700:400 }}>
                          {s}
                        </Typography>
                      </Box>
                    );
                  })}
                </Box>
                <Divider sx={{ mb:2 }} />
                {order.orderItems?.map(item => (
                  <Box key={item.productId}
                    sx={{ display:"flex", gap:2, mb:1.5, alignItems:"center" }}>
                    <Box component="img" src={item.productImage}
                      sx={{ width:50, height:50, objectFit:"cover", borderRadius:1 }} />
                    <Box sx={{ flex:1 }}>
                      <Typography sx={{ fontSize:13, fontWeight:600 }}>
                        {item.productName}
                      </Typography>
                      <Typography sx={{ fontSize:12, color:"#888" }}>
                        Qty: {item.quantity} × ₹{item.unitPrice}
                      </Typography>
                    </Box>
                    <Typography sx={{ fontWeight:700, color:"#e91e8c" }}>
                      ₹{item.totalPrice}
                    </Typography>
                  </Box>
                ))}
                <Divider sx={{ my:1.5 }} />
                <Typography sx={{ fontSize:13, color:"#666" }}>
                  📍 {order.deliveryAddress}
                </Typography>
                <Typography sx={{ fontSize:13, color:"#666" }}>
                  💳 {order.paymentMethod}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Container>
      </Box>
    </PageLayout>
  );
};
export default MyOrders;
