import styles from "./Footer.module.css";
import { Tooltip, IconButton } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";
import RecordVoiceOverRoundedIcon from "@mui/icons-material/RecordVoiceOverRounded";

// Simple inline SVGs for LeetCode & GFG
const LeetCodeIcon = (props) => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" {...props}>
    <path fill="currentColor" d="M14.1,3.7c.4-.4 1-.4 1.4,0l1.8,1.8c.4.4.4 1,0 1.4l-7.6 7.6 2.7 2.7c.4.4.4 1,0 1.4l-1.8 1.8c-.4.4-1 .4-1.4 0l-5-5c-.4-.4-.4-1 0-1.4l10-10Z"/>
    <path fill="currentColor" d="M15.5 11.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z"/>
  </svg>
);

const GfgIcon = (props) => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" {...props}>
    <path fill="currentColor" d="M3 12c0-5 4-9 9-9s9 4 9 9-4 9-9 9S3 17 3 12Zm4.2 0c0 2 1.6 3.6 3.6 3.6 1 0 1.8-.3 2.4-.9l-1-1c-.3.3-.8.5-1.4.5-1 0-1.8-.9-1.8-2.2 0-1.3.8-2.2 1.8-2.2.6 0 1.1.2 1.4.5l1-1c-.6-.6-1.4-.9-2.4-.9-2 0-3.6 1.6-3.6 3.6Zm9.6-2.4h-2.8v1.4h1.3v4.6h1.5v-6Z"/>
  </svg>
);

const social = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/janmejay-singh484/", icon: <LinkedInIcon /> },
  { name: "GitHub", href: "https://github.com/janmejay484", icon: <GitHubIcon /> },
  { name: "Instagram", href: "https://www.instagram.com/janmejay484/", icon: <InstagramIcon /> },
  { name: "LeetCode", href: "https://leetcode.com/u/janmejay484/", icon: <LeetCodeIcon /> },
  { name: "GeeksforGeeks", href: "https://www.geeksforgeeks.org/user/janmejay484/", icon: <GfgIcon /> },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logo}>
            <RecordVoiceOverRoundedIcon fontSize="small" />
          </span>
          <div className={styles.brandText}>
            <div className={styles.title}>VoiceReader</div>
            <div className={styles.subtitle}>Accessibility TTS Tool</div>
          </div>
        </div>

        <div className={styles.madeBy}>
          <span>Made by</span>
          <a
            href="https://www.linkedin.com/in/janmejay-singh484/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.author}
          >
            Janmejay Singh
          </a>
          <span>• © {year}</span>
        </div>

        <nav className={styles.social}>
          {social.map((s) => (
            <Tooltip key={s.name} title={s.name}>
              <IconButton
                className={styles.socialBtn}
                size="small"
                component="a"
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
              >
                {s.icon}
              </IconButton>
            </Tooltip>
          ))}
        </nav>
      </div>
    </footer>
  );
}
