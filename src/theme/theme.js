import { createTheme } from '@mui/material/styles';

// ── Font stack — Source Code Pro with full fallback chain ─────────
const FONT_MAIN =
  "'Inter', 'Segoe UI', -apple-system, sans-serif";

const FONT_DISPLAY =
  "'Cormorant Garamond', Georgia, serif";

// ── MUI Theme ─────────────────────────────────────────────────────
const theme = createTheme({

  // ── Palette ───────────────────────────────────────────────────
  palette: {
    primary: {
      main:          '#e91e8c',
      dark:          '#c2006e',
      contrastText:  '#fff',
    },
    secondary: {
      main:          '#5a0032',
      dark:          '#3d0022',
      contrastText:  '#fff',
    },
    gold: {
      main:  '#d4a017',
      light: '#f0c040',
    },
  },

  // ── Typography — Source Code Pro globally ─────────────────────
  typography: {
    fontFamily: FONT_MAIN,

    // Display headings → Cormorant Garamond
    h1: { fontFamily: FONT_DISPLAY, fontWeight: 900 },
    h2: { fontFamily: FONT_DISPLAY, fontWeight: 900 },
    h3: { fontFamily: FONT_DISPLAY, fontWeight: 700 },
    h4: { fontFamily: FONT_DISPLAY, fontWeight: 700 },

    // All other variants → Source Code Pro
    h5:       { fontFamily: FONT_MAIN, fontWeight: 700 },
    h6:       { fontFamily: FONT_MAIN, fontWeight: 700 },
    subtitle1:{ fontFamily: FONT_MAIN, fontWeight: 600 },
    subtitle2:{ fontFamily: FONT_MAIN, fontWeight: 600 },
    body1:    { fontFamily: FONT_MAIN, fontWeight: 400 },
    body2:    { fontFamily: FONT_MAIN, fontWeight: 400 },
    button:   { fontFamily: FONT_MAIN, fontWeight: 700, textTransform: 'none' },
    caption:  { fontFamily: FONT_MAIN, fontWeight: 400 },
    overline: { fontFamily: FONT_MAIN, fontWeight: 600, letterSpacing: '1px' },
  },

  // ── Component overrides — force font on every MUI component ───
  components: {

    MuiCssBaseline: {
      styleOverrides: {
        // Injects @font-face / global body rule via CssBaseline
        body: {
          fontFamily: FONT_MAIN,
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
        },
      },
    },

    MuiTypography: {
      styleOverrides: {
        root: { fontFamily: FONT_MAIN },
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          fontFamily:    FONT_MAIN,
          fontWeight:    700,
          textTransform: 'none',
          letterSpacing: '0.4px',
          borderRadius:  4,
        },
      },
    },

    MuiInputBase: {
      styleOverrides: {
        root:  { fontFamily: FONT_MAIN },
        input: { fontFamily: FONT_MAIN },
      },
    },

    MuiInputLabel: {
      styleOverrides: {
        root: { fontFamily: FONT_MAIN },
      },
    },

    MuiFormHelperText: {
      styleOverrides: {
        root: { fontFamily: FONT_MAIN },
      },
    },

    MuiMenuItem: {
      styleOverrides: {
        root: { fontFamily: FONT_MAIN },
      },
    },

    MuiSelect: {
      styleOverrides: {
        root: { fontFamily: FONT_MAIN },
      },
    },

    MuiTab: {
      styleOverrides: {
        root: { fontFamily: FONT_MAIN, fontWeight: 700, textTransform: 'none' },
      },
    },

    MuiChip: {
      styleOverrides: {
        root:  { fontFamily: FONT_MAIN },
        label: { fontFamily: FONT_MAIN },
      },
    },

    MuiTableCell: {
      styleOverrides: {
        root: { fontFamily: FONT_MAIN },
        head: { fontFamily: FONT_MAIN, fontWeight: 700 },
      },
    },

    MuiAlert: {
      styleOverrides: {
        root:    { fontFamily: FONT_MAIN },
        message: { fontFamily: FONT_MAIN },
      },
    },

    MuiTooltip: {
      styleOverrides: {
        tooltip: { fontFamily: FONT_MAIN, fontSize: '12px' },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          boxShadow: '0 2px 12px rgba(0,0,0,0.07)',
        },
      },
    },

    MuiPaper: {
      styleOverrides: {
        root: { fontFamily: FONT_MAIN },
      },
    },

    MuiAccordion: {
      styleOverrides: {
        root: { fontFamily: FONT_MAIN },
      },
    },

    MuiAccordionSummary: {
      styleOverrides: {
        root:    { fontFamily: FONT_MAIN },
        content: { fontFamily: FONT_MAIN },
      },
    },

    MuiDialogTitle: {
      styleOverrides: {
        root: { fontFamily: FONT_MAIN, fontWeight: 700 },
      },
    },

    MuiDialogContent: {
      styleOverrides: {
        root: { fontFamily: FONT_MAIN },
      },
    },

    MuiDialogContentText: {
      styleOverrides: {
        root: { fontFamily: FONT_MAIN },
      },
    },

    MuiListItemText: {
      styleOverrides: {
        primary:   { fontFamily: FONT_MAIN },
        secondary: { fontFamily: FONT_MAIN },
      },
    },

    MuiBreadcrumbs: {
      styleOverrides: {
        root: { fontFamily: FONT_MAIN },
        li:   { fontFamily: FONT_MAIN },
      },
    },

    MuiStepLabel: {
      styleOverrides: {
        label: { fontFamily: FONT_MAIN, fontWeight: 600 },
      },
    },

    MuiBadge: {
      styleOverrides: {
        badge: { fontFamily: FONT_MAIN, fontWeight: 700 },
      },
    },

    MuiSnackbarContent: {
      styleOverrides: {
        root:    { fontFamily: FONT_MAIN },
        message: { fontFamily: FONT_MAIN },
      },
    },
  },
});

export default theme;
