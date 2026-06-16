import React     from "react";
import ReactDOM  from "react-dom/client";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline       from "@mui/material/CssBaseline";
import theme     from "./theme/theme";
import "./index.css";
import App       from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    {/* ThemeProvider — applies Source Code Pro to all MUI components */}
    <ThemeProvider theme={theme}>
      {/* CssBaseline — resets browser defaults + injects global body font */}
      <CssBaseline />
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
