import React, { useState } from "react";
import {
  Box, Typography, TextField, Button, Paper,
  Alert, CircularProgress, InputAdornment, IconButton,
} from "@mui/material";
import PersonAddIcon     from "@mui/icons-material/PersonAdd";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import LockOutlinedIcon  from "@mui/icons-material/LockOutlined";
import VisibilityIcon    from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import CheckCircleIcon   from "@mui/icons-material/CheckCircle";
import { useApp } from "../../context/AppContext";
import { api }    from "../../services/api";

// ── Secret key — hidden from UI, sent automatically ───────────────────────────
const REGISTER_SECRET = "LUNEX@2024";

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    bgcolor: "rgba(255,255,255,0.05)", borderRadius: 2, color: "#fff",
    "& fieldset":             { borderColor: "rgba(240,192,64,0.25)" },
    "&:hover fieldset":       { borderColor: "rgba(240,192,64,0.5)"  },
    "&.Mui-focused fieldset": { borderColor: "#f0c040"               },
  },
  "& input::placeholder": { color: "rgba(255,255,255,0.3)" },
  "& input:-webkit-autofill": {
    WebkitBoxShadow:     "0 0 0 100px rgba(60,0,35,0.95) inset",
    WebkitTextFillColor: "#fff",
  },
};
const labelSx = {
  fontSize: 12, fontWeight: 700, color: "rgba(240,192,64,0.8)",
  mb: 0.8, letterSpacing: 1, textTransform: "uppercase",
};
const btnSx = {
  color: "#fff", py: 1.5, borderRadius: 2,
  fontWeight: 800, fontSize: 14, letterSpacing: 1.5, textTransform: "uppercase",
  background: "linear-gradient(135deg, #e91e8c 0%, #ad1457 100%)",
  boxShadow: "0 6px 24px rgba(233,30,140,0.4)",
  "&:hover": { background: "linear-gradient(135deg, #ff4db8 0%, #c2006e 100%)", transform: "translateY(-1px)", boxShadow: "0 8px 32px rgba(233,30,140,0.6)" },
  "&:disabled": { color: "rgba(255,255,255,0.4)", background: "rgba(233,30,140,0.3)" },
  transition: "all 0.25s ease",
};

// ── Password field ────────────────────────────────────────────────────────────
const PwField = ({ label, value, onChange, show, onToggle, onKeyDown, disabled }) => (
  <Box sx={{ mb: 2 }}>
    <Typography sx={labelSx}>{label}</Typography>
    <TextField fullWidth type={show ? "text" : "password"}
      placeholder={`Enter ${label.toLowerCase()}`}
      value={value} onChange={onChange} onKeyDown={onKeyDown} disabled={disabled}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <LockOutlinedIcon sx={{ color: "rgba(240,192,64,0.6)", fontSize: 20 }} />
          </InputAdornment>
        ),
        endAdornment: (
          <InputAdornment position="end">
            <IconButton onClick={onToggle} edge="end"
              sx={{ color: "rgba(255,255,255,0.4)", "&:hover": { color: "#f0c040" } }}>
              {show ? <VisibilityOffIcon fontSize="small" /> : <VisibilityIcon fontSize="small" />}
            </IconButton>
          </InputAdornment>
        ),
      }}
      sx={fieldSx} />
  </Box>
);

// ── Main Component ────────────────────────────────────────────────────────────
const AdminRegister = ({ onBack }) => {
  const { pushNotification } = useApp();

  const [form, setForm] = useState({
    username:        "",
    password:        "",
    confirmPassword: "",
  });
  const [show,    setShow]    = useState({ pw: false, cpw: false });
  const [error,   setError]   = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const set = (f) => (e) => { setForm(p => ({ ...p, [f]: e.target.value })); setError(""); setSuccess(""); };
  const tog = (k) => ()   => setShow(p => ({ ...p, [k]: !p[k] }));

  const handleRegister = async () => {
    setError("");
    if (!form.username.trim())                  return setError("Username is required");
    if (form.username.trim().length < 3)        return setError("Username must be at least 3 characters");
    if (!form.password)                         return setError("Password is required");
    if (form.password.length < 6)               return setError("Password must be at least 6 characters");
    if (!form.confirmPassword)                  return setError("Confirm password is required");
    if (form.password !== form.confirmPassword) return setError("Passwords do not match!");

    setLoading(true);
    try {
      const result = await api.auth.register({
        username:        form.username.trim(),
        password:        form.password,
        confirmPassword: form.confirmPassword,
        secretKey:       REGISTER_SECRET,  // ✅ hidden — sent automatically
        role:            "admin",
      });

      if (result.success) {
        setSuccess(`"${result.data?.username}" registered! ✅ Now login .`);
        setForm({ username: "", password: "", confirmPassword: "" });
        pushNotification("Admin registered successfully! ✅", "success");
      } else {
        setError(result.message || "Registration failed!");
      }
    } catch (e) {
      console.error("Register error:", e);
      setError(e.message || "Server  connect failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const onKey = (e) => { if (e.key === "Enter" && !loading) handleRegister(); };

  return (
    <Box sx={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #1a0010 0%, #4a0028 50%, #7a0045 100%)",
      display: "flex", alignItems: "center", justifyContent: "center",
      position: "relative", overflow: "hidden",
    }}>
      <Box sx={{ position: "absolute", width: 520, height: 520, borderRadius: "50%", border: "1px solid rgba(240,192,64,0.06)", top: "50%", left: "50%", transform: "translate(-50%,-50%)", pointerEvents: "none" }} />
      <Box sx={{ position: "absolute", width: 360, height: 360, borderRadius: "50%", border: "1px solid rgba(233,30,140,0.08)", top: "50%", left: "50%", transform: "translate(-50%,-50%)", pointerEvents: "none" }} />
      <Box sx={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "linear-gradient(90deg, transparent, #f0c040, #e91e8c, #f0c040, transparent)" }} />

      <Paper elevation={0} sx={{
        p: 0, borderRadius: 4, width: 420,
        bgcolor: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(240,192,64,0.2)",
        backdropFilter: "blur(20px)",
        boxShadow: "0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(240,192,64,0.08)",
        overflow: "hidden",
      }}>
        <Box sx={{ height: 4, background: "linear-gradient(90deg, #f0c040, #e91e8c, #f0c040)" }} />
        <Box sx={{ p: 4 }}>

          {/* Header */}
          <Box sx={{ textAlign: "center", mb: 3 }}>
            <Box sx={{ width: 72, height: 72, borderRadius: "50%", mx: "auto", mb: 2, background: "linear-gradient(135deg, rgba(233,30,140,0.2), rgba(240,192,64,0.2))", border: "1px solid rgba(240,192,64,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <PersonAddIcon sx={{ fontSize: 34, color: "#f0c040" }} />
            </Box>
            <Typography sx={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 800, color: "#fff", mb: 0.4 }}>
              Register Admin
            </Typography>
            <Typography sx={{ color: "rgba(255,255,255,0.38)", fontSize: 13 }}>
              New admin account create 
            </Typography>
          </Box>

          {/* Alerts */}
          {error   && <Alert severity="error"   sx={{ mb: 2, borderRadius: 2, bgcolor: "rgba(211,47,47,0.15)",  border: "1px solid rgba(211,47,47,0.3)",  color: "#ff8a80", "& .MuiAlert-icon": { color: "#ff8a80" } }}>{error}</Alert>}
          {success && <Alert icon={<CheckCircleIcon />} severity="success" sx={{ mb: 2, borderRadius: 2, bgcolor: "rgba(46,125,50,0.15)", border: "1px solid rgba(46,125,50,0.3)", color: "#69f0ae", "& .MuiAlert-icon": { color: "#69f0ae" } }}>{success}</Alert>}

          {/* Username */}
          <Box sx={{ mb: 2 }}>
            <Typography sx={labelSx}>Username</Typography>
            <TextField fullWidth placeholder="Choose a username"
              value={form.username} disabled={loading}
              onChange={set("username")} onKeyDown={onKey}
              InputProps={{ startAdornment: <InputAdornment position="start"><PersonOutlineIcon sx={{ color: "rgba(240,192,64,0.6)", fontSize: 20 }} /></InputAdornment> }}
              sx={fieldSx} />
          </Box>

          {/* Password */}
          <PwField label="Password"         value={form.password}        show={show.pw}  onToggle={tog("pw")}  onChange={set("password")}        onKeyDown={onKey} disabled={loading} />
          <PwField label="Confirm Password" value={form.confirmPassword} show={show.cpw} onToggle={tog("cpw")} onChange={set("confirmPassword")} onKeyDown={onKey} disabled={loading} />

          {/* Register button */}
          <Button fullWidth variant="contained" onClick={handleRegister} disabled={loading} sx={{ ...btnSx, mt: 1 }}>
            {loading ? <CircularProgress size={22} sx={{ color: "#fff" }} /> : "REGISTER ADMIN"}
          </Button>

          {/* Back */}
          <Button fullWidth variant="text" onClick={onBack} disabled={loading}
            sx={{ mt: 1.5, color: "rgba(255,255,255,0.3)", fontSize: 13, textTransform: "none", "&:hover": { color: "#f0c040", bgcolor: "transparent" } }}>
            ← Back to Login
          </Button>

          <Typography sx={{ textAlign: "center", mt: 2, fontSize: 11, color: "rgba(255,255,255,0.15)" }}>
            Secured by SHA256 🔒
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};

export default AdminRegister;