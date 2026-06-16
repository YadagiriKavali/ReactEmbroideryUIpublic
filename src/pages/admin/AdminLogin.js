import React, { useState } from "react";
import {
  Box, Typography, TextField, Button, Paper,
  Alert, CircularProgress, InputAdornment,
} from "@mui/material";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import PersonOutlineIcon      from "@mui/icons-material/PersonOutline";
import LockOutlinedIcon       from "@mui/icons-material/LockOutlined";
import VisibilityIcon         from "@mui/icons-material/Visibility";
import VisibilityOffIcon      from "@mui/icons-material/VisibilityOff";
import KeyIcon                from "@mui/icons-material/Key";
import PersonAddIcon          from "@mui/icons-material/PersonAdd";
import IconButton             from "@mui/material/IconButton";
import InputAdornment2        from "@mui/material/InputAdornment";
import { useApp } from "../../context/AppContext";
import { api }    from "../../services/api";

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    bgcolor:"rgba(255,255,255,0.05)", borderRadius:2, color:"#fff",
    "& fieldset":             { borderColor:"rgba(240,192,64,0.25)" },
    "&:hover fieldset":       { borderColor:"rgba(240,192,64,0.5)"  },
    "&.Mui-focused fieldset": { borderColor:"#f0c040"               },
  },
  "& input::placeholder": { color:"rgba(255,255,255,0.3)" },
  "& input:-webkit-autofill": { WebkitBoxShadow:"0 0 0 100px rgba(60,0,35,0.95) inset", WebkitTextFillColor:"#fff" },
};
const labelSx = { fontSize:12, fontWeight:700, color:"rgba(240,192,64,0.8)", mb:0.8, letterSpacing:1, textTransform:"uppercase" };
const btnSx   = { color:"#fff", py:1.5, borderRadius:2, fontWeight:800, fontSize:14, letterSpacing:1.5, textTransform:"uppercase", background:"linear-gradient(135deg, #e91e8c 0%, #ad1457 100%)", boxShadow:"0 6px 24px rgba(233,30,140,0.4)", "&:hover":{ background:"linear-gradient(135deg, #ff4db8 0%, #c2006e 100%)", transform:"translateY(-1px)", boxShadow:"0 8px 32px rgba(233,30,140,0.6)" }, "&:disabled":{ color:"rgba(255,255,255,0.4)", background:"rgba(233,30,140,0.3)" }, transition:"all 0.25s ease" };

const AdminLogin = ({ onSuccess, onForgot, onRegister }) => {
  const { pushNotification, setIsAdmin } = useApp();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPw,   setShowPw]   = useState(false);
  const [error,    setError]    = useState("");
  const [loading,  setLoading]  = useState(false);

  const handleLogin = async () => {
  setError("");
  if (!username.trim()) return setError("Username is required");
  if (!password.trim()) return setError("Password is required");

  setLoading(true);
  try {
    const result = await api.auth.login(username.trim(), password.trim());

    if (result.success) {
      localStorage.setItem("adminToken",    result.data.token);
      localStorage.setItem("adminUsername", result.data.username);
      localStorage.setItem("adminRole",     result.data.role);
      setIsAdmin(true);
      pushNotification(`Welcome back, ${result.data.username}! 👋`, "success");
      onSuccess();
    } else {
      setError(result.message || "Wrong username or password!");
    }
  } catch (e) {
    console.error("Login error:", e); // ✅ see exact error in console
    setError(e.message || "Server  connect failed. Try again.");
  } finally {
    setLoading(false);
  }
};

  const onKey = (e) => { if (e.key === "Enter" && !loading) handleLogin(); };

  return (
    <Box sx={{ minHeight:"100vh", background:"linear-gradient(135deg, #1a0010 0%, #4a0028 50%, #7a0045 100%)", display:"flex", alignItems:"center", justifyContent:"center", position:"relative", overflow:"hidden" }}>
      <Box sx={{ position:"absolute", width:520, height:520, borderRadius:"50%", border:"1px solid rgba(240,192,64,0.06)", top:"50%", left:"50%", transform:"translate(-50%,-50%)", pointerEvents:"none" }} />
      <Box sx={{ position:"absolute", width:360, height:360, borderRadius:"50%", border:"1px solid rgba(233,30,140,0.08)", top:"50%", left:"50%", transform:"translate(-50%,-50%)", pointerEvents:"none" }} />
      <Box sx={{ position:"absolute", top:0, left:0, right:0, height:3, background:"linear-gradient(90deg, transparent, #f0c040, #e91e8c, #f0c040, transparent)" }} />

      <Paper elevation={0} sx={{ p:0, borderRadius:4, width:400, bgcolor:"rgba(255,255,255,0.04)", border:"1px solid rgba(240,192,64,0.2)", backdropFilter:"blur(20px)", boxShadow:"0 32px 80px rgba(0,0,0,0.6)", overflow:"hidden" }}>
        <Box sx={{ height:4, background:"linear-gradient(90deg, #f0c040, #e91e8c, #f0c040)" }} />
        <Box sx={{ p:4 }}>

          {/* Header */}
          <Box sx={{ textAlign:"center", mb:3 }}>
            <Box sx={{ width:72, height:72, borderRadius:"50%", mx:"auto", mb:2, background:"linear-gradient(135deg, rgba(233,30,140,0.2), rgba(240,192,64,0.2))", border:"1px solid rgba(240,192,64,0.3)", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <AdminPanelSettingsIcon sx={{ fontSize:34, color:"#f0c040" }} />
            </Box>
            <Typography sx={{ fontFamily:"'Cormorant Garamond', serif", fontSize:22, fontWeight:800, color:"#fff", mb:0.4 }}>Admin Login</Typography>
            <Typography sx={{ color:"rgba(255,255,255,0.38)", fontSize:13 }}>LunexServer Embroidery Panel</Typography>
          </Box>

          {error && <Alert severity="error" sx={{ mb:2, borderRadius:2, bgcolor:"rgba(211,47,47,0.15)", border:"1px solid rgba(211,47,47,0.3)", color:"#ff8a80", "& .MuiAlert-icon":{ color:"#ff8a80" } }}>{error}</Alert>}

          {/* Username */}
          <Box sx={{ mb:2 }}>
            <Typography sx={labelSx}>Username</Typography>
            <TextField fullWidth placeholder="Enter username" value={username} disabled={loading}
              onChange={e => { setUsername(e.target.value); setError(""); }} onKeyDown={onKey}
              InputProps={{ startAdornment:<InputAdornment position="start"><PersonOutlineIcon sx={{ color:"rgba(240,192,64,0.6)", fontSize:20 }} /></InputAdornment> }}
              sx={fieldSx} />
          </Box>

          {/* Password */}
          <Box sx={{ mb:2.5 }}>
            <Typography sx={labelSx}>Password</Typography>
            <TextField fullWidth type={showPw ? "text" : "password"} placeholder="Enter password" value={password} disabled={loading}
              onChange={e => { setPassword(e.target.value); setError(""); }} onKeyDown={onKey}
              InputProps={{
                startAdornment:<InputAdornment position="start"><LockOutlinedIcon sx={{ color:"rgba(240,192,64,0.6)", fontSize:20 }} /></InputAdornment>,
                endAdornment:<InputAdornment position="end"><IconButton onClick={() => setShowPw(p => !p)} edge="end" sx={{ color:"rgba(255,255,255,0.4)", "&:hover":{ color:"#f0c040" } }}>{showPw ? <VisibilityOffIcon fontSize="small"/> : <VisibilityIcon fontSize="small"/>}</IconButton></InputAdornment>,
              }}
              sx={fieldSx} />
          </Box>

          <Button fullWidth variant="contained" onClick={handleLogin} disabled={loading} sx={btnSx}>
            {loading ? <CircularProgress size={22} sx={{ color:"#fff" }} /> : "LOGIN"}
          </Button>

          {/* Divider */}
          <Box sx={{ display:"flex", alignItems:"center", gap:1.5, my:2 }}>
            <Box sx={{ flex:1, height:"1px", bgcolor:"rgba(255,255,255,0.08)" }} />
            <Typography sx={{ fontSize:11, color:"rgba(255,255,255,0.2)", letterSpacing:1 }}>OR</Typography>
            <Box sx={{ flex:1, height:"1px", bgcolor:"rgba(255,255,255,0.08)" }} />
          </Box>

          {/* <Button fullWidth variant="text" onClick={onForgot} startIcon={<KeyIcon sx={{ fontSize:16 }} />}
            sx={{ color:"rgba(240,192,64,0.6)", fontSize:13, textTransform:"none", borderRadius:2, py:0.9, mb:1, border:"1px solid rgba(240,192,64,0.15)", bgcolor:"rgba(240,192,64,0.04)", "&:hover":{ color:"#f0c040", bgcolor:"rgba(240,192,64,0.1)", borderColor:"rgba(240,192,64,0.3)" } }}>
            Forgot / Change Password
          </Button> */}

          <Button fullWidth variant="text" onClick={onRegister} startIcon={<PersonAddIcon sx={{ fontSize:16 }} />}
            sx={{ color:"rgba(255,255,255,0.3)", fontSize:13, textTransform:"none", borderRadius:2, py:0.9, border:"1px solid rgba(255,255,255,0.08)", bgcolor:"rgba(255,255,255,0.02)", "&:hover":{ color:"rgba(255,255,255,0.6)", bgcolor:"rgba(255,255,255,0.06)", borderColor:"rgba(255,255,255,0.15)" } }}>
            Register New Admin
          </Button>

          <Typography sx={{ textAlign:"center", mt:2, fontSize:11, color:"rgba(255,255,255,0.15)" }}>Secured by SHA256 🔒</Typography>
        </Box>
      </Paper>
    </Box>
  );
};

export default AdminLogin;