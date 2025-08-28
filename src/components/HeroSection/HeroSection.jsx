import styles from "./HeroSection.module.css";
import { Button } from "@mui/material";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import UploadRoundedIcon from "@mui/icons-material/UploadRounded";

/**
 * Props:
 *  - targetId: id of the textarea to scroll/focus (string, default "reader-input")
 *  - onUpload: fn to open file picker
 *  - onSetText: fn to set the textarea value (e.g., setText)
 */
export default function HeroSection({ targetId = "reader-input", onUpload, onSetText }) {
  const scrollToTarget = () => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      el.focus();
    }
  };

  const handleTrySample = () => {
    onSetText?.(
      "Accessibility matters. With VoiceReader you can paste any text and listen instantly—no upload to a server, it all happens in your browser."
    );
    scrollToTarget();
  };

  return (
    <div className={styles.hero}>
      <div className={styles.heroInner}>
        <span className={styles.heroPill}>
          <AutoAwesomeRoundedIcon fontSize="inherit" className={styles.heroPillIcon} />
          Works offline in your browser
        </span>

        <h1 className={styles.heroTitle}>Listen to any text, instantly.</h1>

        <p className={styles.heroSubtitle}>
          Paste, upload a <code>.txt</code> file, or use voice commands to control playback.
        </p>

        <div className={styles.heroActions}>
          <Button
            variant="contained"
            startIcon={<KeyboardArrowDownRoundedIcon />}
            onClick={scrollToTarget}
            className={styles.ctaPrimary}
          >
            Start reading
          </Button>

          <Button variant="outlined" startIcon={<UploadRoundedIcon />} onClick={onUpload}>
            Upload .txt
          </Button>

          <Button variant="text" onClick={handleTrySample}>
            Try a sample
          </Button>
        </div>
      </div>
    </div>
  );
}
