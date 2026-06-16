import React, { useState } from "react";
import {
  Box, Container, Typography, TextField, Button,
  Paper, Alert, Chip, CircularProgress,
} from "@mui/material";
import PhoneIcon          from "@mui/icons-material/Phone";
import EmailIcon          from "@mui/icons-material/Email";
import LocationOnIcon     from "@mui/icons-material/LocationOn";
import WhatsAppIcon       from "@mui/icons-material/WhatsApp";
import SendIcon           from "@mui/icons-material/Send";
import CategoryIcon       from "@mui/icons-material/Category";
import DesignServicesIcon from "@mui/icons-material/DesignServices";
import PageLayout         from "../components/PageLayout";
import { useApp }         from "../context/AppContext";

const PINK   = "#e91e8c";
const DPINK  = "#c2006e";
const MAROON = "#5a0032";
const GOLD   = "#f0c040";

const ContactUs = ({ onCartClick }) => {
  const { allProducts, categories, siteSettings, pushNotification } = useApp();
  const {
    siteName    = "BEST Embroidery Designs",
    phone       = "+91 98765 43210",
    whatsapp    = "+91 98765 43210",
    email       = "info@bestembroidery.com",
    address     = "Hyderabad, Telangana, India",
    citiesServed= "500+",
  } = siteSettings;

  const [form,    setForm]    = useState({ name:"", mobile:"", email:"", message:"", category:"" });
  const [sent,    setSent]    = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async () => {
    if (!form.name.trim())    return pushNotification("Please enter your name",    "error");
    if (!form.mobile.trim())  return pushNotification("Please enter mobile number","error");
    if (!form.message.trim()) return pushNotification("Please enter your message", "error");
    setSending(true);
    await new Promise(r => setTimeout(r, 800));
    setSent(true);
    setSending(false);
    pushNotification("Message sent! We will contact you within 24 hours 😊", "success");
    setForm({ name:"", mobile:"", email:"", message:"", category:"" });
  };

  const contactItems = [
    { icon:<PhoneIcon sx={{ color:PINK, fontSize:22 }} />,
      label:"Phone", value:phone, link:`tel:${phone}` },
    { icon:<WhatsAppIcon sx={{ color:"#25D366", fontSize:22 }} />,
      label:"WhatsApp", value:whatsapp,
      link:`https://wa.me/${whatsapp.replace(/\D/g,"")}` },
    { icon:<EmailIcon sx={{ color:PINK, fontSize:22 }} />,
      label:"Email", value:email, link:`mailto:${email}` },
    { icon:<LocationOnIcon sx={{ color:PINK, fontSize:22 }} />,
      label:"Address", value:address, link:null },
  ];

  return (
    <PageLayout onCartClick={onCartClick}>
      <Box sx={{ minHeight:"100vh", bgcolor:"#f8f9fa" }}>

        {/* Hero */}
        <Box sx={{ bgcolor:MAROON, py:{ xs:6, md:8 }, textAlign:"center",
          position:"relative", overflow:"hidden" }}>
          <Box sx={{ position:"absolute", top:-50, right:-50, width:160, height:160,
            borderRadius:"50%", bgcolor:"rgba(233,30,140,0.15)" }} />
          <Box sx={{ position:"relative", zIndex:1 }}>
            <Chip label="Get in Touch" size="small"
              sx={{ bgcolor:"rgba(233,30,140,0.25)", color:"#fce4ec", fontWeight:700, mb:2 }} />
            <Typography sx={{ color:GOLD, fontWeight:900, fontSize:{ xs:28, md:38 },
              fontFamily:"'Cormorant Garamond', serif", mb:1.5 }}>
              Contact Us
            </Typography>
            <Typography sx={{ color:"#f3c0d0", fontSize:{ xs:14, md:17 } }}>
              Get in touch — we are ready to help!
            </Typography>
          </Box>
        </Box>

        <Container maxWidth="lg" sx={{ py:6 }}>

          {/* Quick Stats */}
          <Box sx={{ display:"grid",
            gridTemplateColumns:{ xs:"repeat(2,1fr)", md:"repeat(4,1fr)" },
            gap:2, mb:6 }}>
            {[
              { icon:<DesignServicesIcon sx={{ color:PINK, fontSize:26 }} />,
                label:"Total Designs",
                value:allProducts.length > 0 ? `${allProducts.length}+` : "5000+" },
              { icon:<CategoryIcon sx={{ color:PINK, fontSize:26 }} />,
                label:"Categories",
                value:categories.length > 0 ? `${categories.length}` : "8+" },
              { icon:<PhoneIcon sx={{ color:PINK, fontSize:26 }} />,
                label:"Support Hours", value:"9AM–9PM" },
              { icon:<LocationOnIcon sx={{ color:PINK, fontSize:26 }} />,
                label:"Cities Served", value:citiesServed },
            ].map((s, i) => (
              <Paper key={i} sx={{ p:2.5, borderRadius:2.5, textAlign:"center",
                border:"1px solid #f0f0f0", transition:"all 0.2s",
                "&:hover":{ borderColor:PINK, boxShadow:"0 4px 16px rgba(233,30,140,0.1)" } }}>
                <Box sx={{ mb:0.5 }}>{s.icon}</Box>
                <Typography sx={{ fontWeight:800, fontSize:20, color:MAROON }}>{s.value}</Typography>
                <Typography sx={{ fontSize:12, color:"#888" }}>{s.label}</Typography>
              </Paper>
            ))}
          </Box>

          <Box sx={{ display:"grid",
            gridTemplateColumns:{ xs:"1fr", md:"1fr 1fr" }, gap:5 }}>

            {/* Left */}
            <Box>
              <Typography sx={{ fontWeight:800, fontSize:22, color:MAROON, mb:3,
                fontFamily:"'Cormorant Garamond', serif" }}>
                Connect With Us
              </Typography>
              <Box sx={{ display:"flex", flexDirection:"column", gap:1.5, mb:4 }}>
                {contactItems.map((item, i) => (
                  <Box key={i}
                    component={item.link ? "a" : "div"}
                    href={item.link || undefined}
                    target={item.link?.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    sx={{ display:"flex", gap:2, alignItems:"flex-start",
                      p:2, bgcolor:"#fff", borderRadius:2, border:"1px solid #f0f0f0",
                      textDecoration:"none", cursor:item.link?"pointer":"default",
                      transition:"all 0.2s",
                      "&:hover":item.link ? { borderColor:PINK,
                        boxShadow:"0 2px 12px rgba(233,30,140,0.1)" } : {} }}>
                    <Box sx={{ mt:0.2, flexShrink:0 }}>{item.icon}</Box>
                    <Box>
                      <Typography sx={{ fontWeight:700, color:"#333", fontSize:13 }}>
                        {item.label}
                      </Typography>
                      <Typography sx={{ color:"#555", fontSize:14, fontWeight:500 }}>
                        {item.value}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>

              <Box component="a"
                href={`https://wa.me/${whatsapp.replace(/\D/g,"")}`}
                target="_blank" rel="noopener noreferrer"
                sx={{ display:"flex", alignItems:"center", gap:2, bgcolor:MAROON,
                  borderRadius:2.5, p:2.5, textDecoration:"none", cursor:"pointer",
                  transition:"all 0.2s", "&:hover":{ bgcolor:"#3d0020" } }}>
                <WhatsAppIcon sx={{ color:"#25D366", fontSize:42 }} />
                <Box>
                  <Typography sx={{ color:"#fff", fontWeight:700, fontSize:15 }}>
                    Order on WhatsApp
                  </Typography>
                  <Typography sx={{ color:"#f3c0d0", fontSize:13 }}>
                    Message us at {whatsapp}
                  </Typography>
                </Box>
              </Box>

              {categories.length > 0 && (
                <Box sx={{ mt:3 }}>
                  <Typography sx={{ fontWeight:700, fontSize:12, color:"#888", mb:1.5,
                    textTransform:"uppercase", letterSpacing:0.5 }}>
                    Available Categories ({categories.length})
                  </Typography>
                  <Box sx={{ display:"flex", flexWrap:"wrap", gap:1 }}>
                    {categories.map(cat => (
                      <Chip key={cat.id} label={cat.title} size="small"
                        sx={{ bgcolor:"#fafafa", border:`1px solid ${PINK}`,
                          color:MAROON, fontWeight:600, fontSize:11 }} />
                    ))}
                  </Box>
                </Box>
              )}
            </Box>

            {/* Right — Form */}
            <Paper sx={{ p:{ xs:3, md:4 }, borderRadius:3,
              boxShadow:"0 4px 24px rgba(0,0,0,0.08)" }}>
              <Typography sx={{ fontWeight:800, fontSize:22, color:MAROON, mb:3,
                fontFamily:"'Cormorant Garamond', serif" }}>
                Send a Message
              </Typography>
              {sent && (
                <Alert severity="success" sx={{ mb:2.5, borderRadius:2 }}>
                  ✅ Message sent! We will contact you within 24 hours.
                </Alert>
              )}
              <Box sx={{ display:"flex", flexDirection:"column", gap:2 }}>
                <TextField fullWidth size="small" label="Your Name *"
                  value={form.name}
                  onChange={e => setForm({ ...form, name:e.target.value })}
                  sx={{ "& .MuiOutlinedInput-root":{ borderRadius:2 } }} />
                <TextField fullWidth size="small" label="Mobile Number *"
                  value={form.mobile} inputProps={{ maxLength:10 }}
                  onChange={e => setForm({ ...form, mobile:e.target.value })}
                  sx={{ "& .MuiOutlinedInput-root":{ borderRadius:2 } }} />
                <TextField fullWidth size="small" label="Email (optional)"
                  value={form.email}
                  onChange={e => setForm({ ...form, email:e.target.value })}
                  sx={{ "& .MuiOutlinedInput-root":{ borderRadius:2 } }} />
                <TextField fullWidth size="small" label="Design Category"
                  select SelectProps={{ native:true }}
                  value={form.category}
                  onChange={e => setForm({ ...form, category:e.target.value })}
                  sx={{ "& .MuiOutlinedInput-root":{ borderRadius:2 } }}>
                  <option value="">-- Select a category --</option>
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.title}>{cat.title}</option>
                  ))}
                </TextField>
                <TextField fullWidth label="Message *" multiline rows={4}
                  value={form.message}
                  placeholder="Tell us what design you are looking for..."
                  onChange={e => setForm({ ...form, message:e.target.value })}
                  sx={{ "& .MuiOutlinedInput-root":{ borderRadius:2 } }} />
                <Button fullWidth variant="contained" onClick={handleSubmit}
                  disabled={sending}
                  startIcon={sending
                    ? <CircularProgress size={18} sx={{ color:"#fff" }} />
                    : <SendIcon />}
                  sx={{ bgcolor:PINK, "&:hover":{ bgcolor:DPINK }, fontWeight:700,
                    py:1.4, fontSize:15, borderRadius:2,
                    boxShadow:"0 4px 20px rgba(233,30,140,0.35)",
                    "&:disabled":{ bgcolor:"#e0e0e0" } }}>
                  {sending ? "Sending..." : "Send Message"}
                </Button>
              </Box>
            </Paper>
          </Box>

          {/* Map */}
          <Box sx={{ mt:6, borderRadius:3, overflow:"hidden",
            boxShadow:"0 4px 20px rgba(0,0,0,0.1)", height:280,
            border:"1px solid #f0f0f0" }}>
            <Box component="iframe"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d243647.3163195966!2d78.24323082803957!3d17.41262257436915!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99daeaebd2c7%3A0xae93b78392bafbc2!2sHyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1686000000000!5m2!1sen!2sin"
              width="100%" height="280"
              style={{ border:0 }} allowFullScreen="" loading="lazy" title="Map" />
          </Box>
        </Container>
      </Box>
    </PageLayout>
  );
};
export default ContactUs;
