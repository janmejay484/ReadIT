import { useState } from "react";
import styles from "./Header.module.css";
import clsx from "clsx";

// MUI (make sure @mui/material and @mui/icons-material are installed)
import {
  AppBar,
  Toolbar,
  IconButton,
  Tooltip,
  Drawer,
  Switch,
  Divider,
  Button,
} from "@mui/material";
import useMediaQuery from "@mui/material/useMediaQuery";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import Brightness4RoundedIcon from "@mui/icons-material/Brightness4Rounded";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import ContrastRoundedIcon from "@mui/icons-material/ContrastRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import RecordVoiceOverRoundedIcon from "@mui/icons-material/RecordVoiceOverRounded";

function AppearanceControls({
  mode,
  highContrast,
  onToggleMode,
  onToggleHighContrast,
  dense = false,
}) {
  return (
    <div className={clsx(styles.appearance, dense && styles.appearanceDense)}>
      <div className={styles.switchGroup}>
        <span className={styles.switchTitle}>Appearance & Accessibility</span>
        <div className={styles.switchRow}>
          <Tooltip title={mode === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
            <IconButton
              size="small"
              onClick={onToggleMode}
              className={styles.iconBtn}
              aria-label="toggle theme"
            >
              {mode === "dark" ? <LightModeRoundedIcon /> : <Brightness4RoundedIcon />}
            </IconButton>
          </Tooltip>

          <div className={styles.inlineSwitch}>
            <ContrastRoundedIcon className={styles.inlineIcon} />
            <span>High Contrast</span>
            <Switch
              checked={highContrast}
              onChange={onToggleHighContrast}
              inputProps={{ "aria-label": "High contrast" }}
              size="small"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Header({
  mode = "light", // "light" | "dark"
  highContrast = false,
  onToggleMode = () => {},
  onToggleHighContrast = () => {},
  active = "home", // "home" | "favorites"
  onNav = () => {},
}) {
  const [open, setOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width: 768px)");

  const headerAttrs = {
    "data-theme": mode,
    "data-contrast": highContrast ? "high" : "normal",
  };

  return (
    <AppBar position="sticky" elevation={0} className={styles.wrapper}>
      <Toolbar className={styles.toolbar} {...headerAttrs}>
        {/* Left: brand */}
        <div className={styles.brand}>
          <span className={styles.logo}>
            <RecordVoiceOverRoundedIcon fontSize="small" />
          </span>
          <div className={styles.brandText}>
            <div className={styles.title}>VoiceReader</div>
            <div className={styles.subtitle}>Accessibility TTS Tool</div>
          </div>
        </div>

        {/* Center: nav */}
        {!isMobile && (
          <nav className={styles.nav}>
            <Button
              variant={active === "home" ? "contained" : "text"}
              className={clsx(styles.navBtn, active === "home" && styles.navActive)}
              onClick={() => onNav("home")}
              startIcon={<HomeRoundedIcon />}
            >
              Home
            </Button>
            <Button
              variant={active === "favorites" ? "contained" : "text"}
              className={clsx(styles.navBtn, active === "favorites" && styles.navActive)}
              onClick={() => onNav("favorites")}
              startIcon={<FavoriteBorderRoundedIcon />}
            >
              Favorites
            </Button>
          </nav>
        )}

        {/* Right: toggles */}
        {!isMobile && (
          <div className={styles.right}>
            <AppearanceControls
              mode={mode}
              highContrast={highContrast}
              onToggleMode={onToggleMode}
              onToggleHighContrast={onToggleHighContrast}
            />
          </div>
        )}

        {/* Mobile hamburger */}
        {isMobile && (
          <IconButton
            edge="end"
            onClick={() => setOpen(true)}
            aria-label="open menu"
            className={styles.menuBtn}
          >
            <MenuRoundedIcon />
          </IconButton>
        )}
      </Toolbar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        PaperProps={{ className: styles.drawerPaper, "data-theme": mode, "data-contrast": highContrast ? "high" : "normal" }}
      >
        <div className={styles.drawerHeader}>
          <div className={styles.drawerBrand}>
            <span className={styles.logo}>
              <RecordVoiceOverRoundedIcon fontSize="small" />
            </span>
            <div>
              <div className={styles.title}>VoiceReader</div>
              <div className={styles.subtitle}>Accessibility TTS Tool</div>
            </div>
          </div>
          <IconButton onClick={() => setOpen(false)} aria-label="close menu">
            <CloseRoundedIcon />
          </IconButton>
        </div>

        <Divider />

        <div className={styles.drawerBody}>
          <div className={styles.drawerNav}>
            <Button
              fullWidth
              onClick={() => {
                onNav("home");
                setOpen(false);
              }}
              startIcon={<HomeRoundedIcon />}
              className={clsx(styles.drawerBtn, active === "home" && styles.drawerBtnActive)}
            >
              Home
            </Button>
            <Button
              fullWidth
              onClick={() => {
                onNav("favorites");
                setOpen(false);
              }}
              startIcon={<FavoriteBorderRoundedIcon />}
              className={clsx(styles.drawerBtn, active === "favorites" && styles.drawerBtnActive)}
            >
              Favorites
            </Button>
          </div>

          <AppearanceControls
            dense
            mode={mode}
            highContrast={highContrast}
            onToggleMode={onToggleMode}
            onToggleHighContrast={onToggleHighContrast}
          />
        </div>
      </Drawer>
    </AppBar>
  );
}
