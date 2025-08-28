import { useState } from "react";
import styles from "./VoiceCommands.module.css";
import { Paper, Switch, Button, Tooltip, Typography, Stack } from "@mui/material";
import VolumeUpRoundedIcon from "@mui/icons-material/VolumeUpRounded";
import MicRoundedIcon from "@mui/icons-material/MicRounded";
import MicOffRoundedIcon from "@mui/icons-material/MicOffRounded";
import LightbulbOutlinedIcon from "@mui/icons-material/LightbulbOutlined";
import { useVoiceCommands } from "./useVoiceCommands";

export default function VoiceCommands({ onPlay, onPause, onStop, onResume }) {
  const [enabled, setEnabled] = useState(false);

  const { isSupported, isListening, lastCommand, toggleListening } = useVoiceCommands({
    onPlay,
    onPause,
    onStop,
    onResume,
    isEnabled: enabled,
  });

  if (!isSupported) {
    return (
      <Paper elevation={2} className={styles.card}>
        <div className={styles.row}>
          <div className={styles.titleWrap}>
            <h3 className={styles.h3}>Voice Commands</h3>
            <div className={styles.sub}>Looks like this browser doesn’t support speech recognition. Try Chrome, Edge, or Safari.</div>
          </div>
        </div>
      </Paper>
    );
  }

  return (
    <Paper elevation={2} className={styles.card}>
      <div className={styles.row}>
        <div className={styles.titleWrap}>
          <h3 className={styles.h3}>
            <VolumeUpRoundedIcon fontSize="small" style={{ marginRight: 8, verticalAlign: -3 }} />
            Voice Commands
          </h3>
          <div className={styles.sub}>Control playback with your voice</div>
        </div>

        <Stack direction="row" spacing={1} alignItems="center">
          <Typography variant="body2">Enable</Typography>
          <Switch checked={enabled} onChange={(e) => setEnabled(e.target.checked)} />
        </Stack>
      </div>

      {enabled && (
        <>
          <div className={styles.row} style={{ marginTop: 12 }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <Tooltip title={isListening ? "Stop listening" : "Click to listen"}>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={toggleListening}
                  className={`${styles.listenBtn} ${isListening ? "pulse" : ""}`}
                  style={
                    isListening
                      ? { background: "rgba(34,197,94,.18)", borderColor: "rgba(34,197,94,.5)", color: "#22c55e" }
                      : { backdropFilter: "blur(4px)" }
                  }
                  startIcon={isListening ? <MicRoundedIcon /> : <MicOffRoundedIcon />}
                >
                  {isListening ? "Listening..." : "Click to Listen"}
                </Button>
              </Tooltip>

              {lastCommand && (
                <div className={styles.badge}>Last: “{lastCommand}”</div>
              )}
            </div>
          </div>

          <div className={styles.grid}>
            <div className={styles.cmd}>
              <div className="ok">✓ “Play”</div>
              <div className={styles.sub}>Start reading</div>
            </div>
            <div className={styles.cmd}>
              <div className="warn">⏸ “Pause”</div>
              <div className={styles.sub}>Pause reading</div>
            </div>
            <div className={styles.cmd}>
              <div className="err">⏹ “Stop”</div>
              <div className={styles.sub}>Stop reading</div>
            </div>
          </div>

          <div className={styles.tips}>
            <p><LightbulbOutlinedIcon fontSize="small" style={{ verticalAlign: -4, marginRight: 6 }} /><b>Tips:</b></p>
            <ul style={{ margin: "4px 0 0 18px" }}>
              <li>Say “resume” or “continue” to keep reading</li>
              <li>Speak clearly and watch for the listening indicator</li>
              <li>Commands also work while playback is active</li>
            </ul>
          </div>
        </>
      )}
    </Paper>
  );
}
