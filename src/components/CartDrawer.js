import React from "react";
import { Drawer, Box, Typography, IconButton, Button, Divider } from "@mui/material";
import CloseIcon        from "@mui/icons-material/Close";
import DeleteIcon       from "@mui/icons-material/Delete";
import AddIcon          from "@mui/icons-material/Add";
import RemoveIcon       from "@mui/icons-material/Remove";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useApp } from "../context/AppContext";

const CartDrawer = ({ open, onClose }) => {
  const { cartItems, removeFromCart, updateCartQty, cartTotal, cartCount, navigate } = useApp();
  const goCheckout = () => { onClose(); navigate("checkout"); };

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: 340, height: "100%", display: "flex", flexDirection: "column" }}>
        <Box sx={{ display:"flex", alignItems:"center", justifyContent:"space-between",
          p:2, bgcolor:"#e91e8c" }}>
          <Box sx={{ display:"flex", alignItems:"center", gap:1 }}>
            <ShoppingCartIcon sx={{ color:"#fff" }} />
            <Typography sx={{ color:"#fff", fontWeight:700, fontSize:16 }}>
              Cart ({cartCount})
            </Typography>
          </Box>
          <IconButton onClick={onClose} sx={{ color:"#fff" }}><CloseIcon /></IconButton>
        </Box>

        <Box sx={{ flex:1, overflowY:"auto", p:2 }}>
          {cartItems.length === 0 ? (
            <Box sx={{ textAlign:"center", py:6 }}>
              <ShoppingCartIcon sx={{ fontSize:60, color:"#ddd" }} />
              <Typography sx={{ color:"#888", mt:2 }}>Your cart is empty</Typography>
              <Button onClick={() => { onClose(); navigate("designs"); }}
                variant="outlined"
                sx={{ mt:2, borderColor:"#e91e8c", color:"#e91e8c" }}>
                Browse Designs
              </Button>
            </Box>
          ) : (
            cartItems.map(item => (
              <Box key={item.id} sx={{ display:"flex", gap:2, mb:2, p:1.5,
                bgcolor:"#f8f4f0", borderRadius:2 }}>
                <Box component="img" src={item.image} alt={item.name}
                  sx={{ width:65, height:65, objectFit:"cover", borderRadius:1 }} />
                <Box sx={{ flex:1 }}>
                  <Typography sx={{ fontWeight:600, fontSize:13, color:"#222", mb:0.5 }}>
                    {item.name}
                  </Typography>
                  <Typography sx={{ color:"#e91e8c", fontWeight:700, fontSize:14, mb:1 }}>
                    ₹{item.price}
                  </Typography>
                  <Box sx={{ display:"flex", alignItems:"center", gap:1 }}>
                    <IconButton size="small" onClick={() => updateCartQty(item.id, item.qty - 1)}
                      sx={{ bgcolor:"#fff", width:24, height:24, "&:hover":{ bgcolor:"#fce4ec" } }}>
                      <RemoveIcon sx={{ fontSize:14 }} />
                    </IconButton>
                    <Typography sx={{ fontWeight:700, fontSize:14, minWidth:20, textAlign:"center" }}>
                      {item.qty}
                    </Typography>
                    <IconButton size="small" onClick={() => updateCartQty(item.id, item.qty + 1)}
                      sx={{ bgcolor:"#fff", width:24, height:24, "&:hover":{ bgcolor:"#fce4ec" } }}>
                      <AddIcon sx={{ fontSize:14 }} />
                    </IconButton>
                  </Box>
                </Box>
                <Box sx={{ display:"flex", flexDirection:"column", alignItems:"flex-end",
                  justifyContent:"space-between" }}>
                  <IconButton size="small" onClick={() => removeFromCart(item.id)}
                    sx={{ color:"#e91e8c" }}>
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                  <Typography sx={{ fontWeight:700, fontSize:13, color:"#5a0032" }}>
                    ₹{item.price * item.qty}
                  </Typography>
                </Box>
              </Box>
            ))
          )}
        </Box>

        {cartItems.length > 0 && (
          <Box sx={{ p:2, borderTop:"1px solid #eee" }}>
            <Box sx={{ display:"flex", justifyContent:"space-between", mb:1 }}>
              <Typography sx={{ color:"#666" }}>Delivery</Typography>
              <Typography sx={{ color:"#2e7d32", fontWeight:600 }}>
                {cartTotal >= 999 ? "FREE" : "₹50"}
              </Typography>
            </Box>
            <Box sx={{ display:"flex", justifyContent:"space-between", mb:2 }}>
              <Typography sx={{ fontWeight:700, fontSize:16 }}>Total:</Typography>
              <Typography sx={{ fontWeight:700, fontSize:18, color:"#e91e8c" }}>
                ₹{cartTotal >= 999 ? cartTotal : cartTotal + 0}
              </Typography>
            </Box>
            <Button fullWidth variant="contained" onClick={goCheckout}
              sx={{ bgcolor:"#e91e8c", color:"#fff", fontWeight:700, py:1.3, fontSize:15,
                "&:hover":{ bgcolor:"#c2006e" } }}>
              PROCEED TO CHECKOUT →
            </Button>
          </Box>
        )}
      </Box>
    </Drawer>
  );
};
export default CartDrawer;
