// src/App.jsx
import { useMemo, useState } from "react";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import Header from "./components/Header/Header";
import TextReader from "./components/TextReader/TextReader";
import Favorites from "./components/Favorites";
import Footer from "./components/Footer/Footer";
// import HeroSection from "./components/HeroSection/HeroSection";

export default function App() {
  const [mode, setMode] = useState("light");           // "light" | "dark"
  const [highContrast, setHighContrast] = useState(false);
  const [active, setActive] = useState("home");

  const theme = useMemo(() => {
    // Base palettes
    const palette =
      mode === "dark"
        ? {
            mode: "dark",
            background: { default: "#0c0f17", paper: "#0c0f17" },
            text: { primary: "#e5e7eb", secondary: "#9ca3af" },
          }
        : {
            mode: "light",
            background: { default: "#ffffff", paper: "#ffffff" },
            text: { primary: "#0f1222", secondary: "#6b7280" },
          };

    // High-contrast bump
    const hc = highContrast
      ? {
          contrastThreshold: 7, // increases color contrast calculations
          tonalOffset: 0.1,
        }
      : {};

    return createTheme({
      palette: { ...palette },
      ...hc,
      shape: { borderRadius: 12 },
      typography: {
        fontFamily: [
          "Inter",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif",
        ].join(","),
        button: { textTransform: "none", fontWeight: 600 },
      },
      components: {
        MuiButton: { styleOverrides: { root: { borderRadius: 12 } } },
        MuiPaper: { styleOverrides: { root: { borderRadius: 16 } } },
      },
    });
  }, [mode, highContrast]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <Header
        mode={mode}
        highContrast={highContrast}
        onToggleMode={() => setMode((m) => (m === "light" ? "dark" : "light"))}
        onToggleHighContrast={() => setHighContrast((v) => !v)}
        active={active}
        onNav={setActive}
      />
      <div style={{ padding: 16 }}
       data-theme={mode}
        data-contrast={highContrast ? "high" : "normal"}
      >
        {/* <HeroSection/> */}
        <TextReader />
        {active === "favorites" ? <Favorites/> : "" }
      </div>
      <Footer/>
    </ThemeProvider>
  );
}
