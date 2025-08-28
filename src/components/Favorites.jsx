import { useEffect, useMemo, useRef, useState } from "react";
import {
  Paper,
  Typography,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Tooltip,
  Divider,
  Stack,
  Button,
} from "@mui/material";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import StopRoundedIcon from "@mui/icons-material/StopRounded";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";

const LS_KEY = "voicereader:favorites";

export default function Favorites() {
  const [items, setItems] = useState([]);
  const utterRef = useRef(null);

  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(LS_KEY) || "[]");
      setItems(raw);
    } catch {
      setItems([]);
    }
  }, []);

  const play = (text) => {
    // stop any current
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    utterRef.current = u;
    window.speechSynthesis.speak(u);
  };

  const stop = () => window.speechSynthesis.cancel();

  const remove = (ts) => {
    const next = items.filter((i) => i.ts !== ts);
    setItems(next);
    localStorage.setItem(LS_KEY, JSON.stringify(next));
  };

  const empty = items.length === 0;

  return (
    <Stack gap={2} sx={{ p: 2 }}>
      <Paper elevation={2} sx={{ p: 2, borderRadius: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
          Favorites
        </Typography>
        {empty ? (
          <Typography color="text.secondary">
            No favorites yet. Save from the TextReader.
          </Typography>
        ) : (
          <List disablePadding>
            {items.map((it, idx) => (
              <div key={it.ts}>
                {idx !== 0 && <Divider />}
                <ListItem
                  secondaryAction={
                    <Stack direction="row" spacing={1}>
                      <Tooltip title="Play">
                        <IconButton size="small" onClick={() => play(it.text)}>
                          <PlayArrowRoundedIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Stop">
                        <IconButton size="small" onClick={stop}>
                          <StopRoundedIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Copy">
                        <IconButton
                          size="small"
                          onClick={() => navigator.clipboard.writeText(it.text)}
                        >
                          <ContentCopyRoundedIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton size="small" onClick={() => remove(it.ts)}>
                          <DeleteRoundedIcon />
                        </IconButton>
                      </Tooltip>
                    </Stack>
                  }
                >
                  <ListItemText
                    primaryTypographyProps={{ sx: { fontWeight: 600 } }}
                    primary={new Date(it.ts).toLocaleString()}
                    secondary={
                      (it.text || "").length > 220
                        ? it.text.slice(0, 220) + "…"
                        : it.text
                    }
                  />
                </ListItem>
              </div>
            ))}
          </List>
        )}
      </Paper>
    </Stack>
  );
}
