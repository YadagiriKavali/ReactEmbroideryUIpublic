import React from "react";
import { Box, Container, Typography, Button, Paper, Divider, Chip } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useApp } from "../context/AppContext";

const statusColors = {
  Pending:"#ff9800", Confirmed:"#2196f3",
  Shipped:"#9c27b0", Delivered:"#4caf50", Cancelled:"#f44336",
};

const OrderSuccess = () => {
  const { navigate, pageData } = useApp();
  const order = pageData?.order;

  return (
    <Box sx={{ minHeight:"100vh", bgcolor:"#f8f4f0", py:6 }}>
      <Container maxWidth="sm">
        <Paper sx={{ p:4, borderRadius:3, textAlign:"center" }}>
          <CheckCircleIcon sx={{ fontSize:80, color:"#4caf50", mb:2 }} />
          <Typography variant="h4" sx={{ fontWeight:800, color:"#5a0032",
            fontFamily:"'Cormorant Garamond', serif", mb:1 }}>
            Order Placed! 🎉
          </Typography>
          <Typography sx={{ color:"#666", mb:3 }}>
            Your order has been placed successfully!
          </Typography>

          {order && (
            <Box sx={{ bgcolor:"#f8f4f0", borderRadius:2, p:2.5, mb:3, textAlign:"left" }}>
              <Box sx={{ display:"flex", justifyContent:"space-between", mb:1 }}>
                <Typography sx={{ color:"#888", fontSize:14 }}>Order Number</Typography>
                <Typography sx={{ fontWeight:700, color:"#5a0032" }}>{order.orderNumber}</Typography>
              </Box>
              <Box sx={{ display:"flex", justifyContent:"space-between", mb:1 }}>
                <Typography sx={{ color:"#888", fontSize:14 }}>Total Amount</Typography>
                <Typography sx={{ fontWeight:700, color:"#e91e8c" }}>₹{order.totalAmount}</Typography>
              </Box>
              <Box sx={{ display:"flex", justifyContent:"space-between", mb:1 }}>
                <Typography sx={{ color:"#888", fontSize:14 }}>Payment</Typography>
                <Typography sx={{ fontWeight:600 }}>{order.paymentMethod}</Typography>
              </Box>
              <Box sx={{ display:"flex", justifyContent:"space-between" }}>
                <Typography sx={{ color:"#888", fontSize:14 }}>Status</Typography>
                <Chip label={order.status} size="small"
                  sx={{ bgcolor:(statusColors[order.status]||"#ff9800")+"20",
                    color:statusColors[order.status]||"#ff9800", fontWeight:700 }} />
              </Box>
            </Box>
          )}

          <Typography sx={{ color:"#888", fontSize:13, mb:3 }}>
            📱 You will be notified when admin confirms your order. It will be shipped shortly.
          </Typography>

          <Box sx={{ display:"flex", gap:2, flexDirection:"column" }}>
            <Button fullWidth variant="contained" onClick={() => navigate("myorders")}
              sx={{ bgcolor:"#5a0032", "&:hover":{ bgcolor:"#3d0022" }, fontWeight:700, py:1.2 }}>
              📦 View My Orders
            </Button>
            <Button fullWidth variant="outlined" onClick={() => navigate("home")}
              sx={{ borderColor:"#e91e8c", color:"#e91e8c", fontWeight:700, py:1.2 }}>
              🏠 Back to Home
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};
export default OrderSuccess;
