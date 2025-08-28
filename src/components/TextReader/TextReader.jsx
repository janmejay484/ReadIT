import { useEffect, useRef, useState } from "react";
import styles from "./TextReader.module.css";
import {
  Paper,
  IconButton,
  Tooltip,
  Button,
  Select,
  MenuItem,
  Slider,
  InputLabel,
  FormControl,
  Divider,
} from "@mui/material";
import UploadRoundedIcon from "@mui/icons-material/UploadRounded";
// import LinkRoundedIcon from "@mui/icons-material/LinkRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import PauseRoundedIcon from "@mui/icons-material/PauseRounded";
import StopRoundedIcon from "@mui/icons-material/StopRounded";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import VoiceCommands from "../VoiceCommands/VoiceCommands";
import HeroSection from "../HeroSection/HeroSection";
const TextReader = () => {
  const [text, setText] = useState("");
  const [isPaused, setIsPaused] = useState(false);
  const utteranceRef = useRef(null);
  const fileInputRef = useRef(null);
  const textareaRef = useRef(null);
  // voices & controls
  const [voices, setVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState("");
  const [rate, setRate] = useState(1);
  const [pitch, setPitch] = useState(1);

  // -------- File upload --------
  const handleFileUpload = (event) => {
    const file = event.target.files?.[0];
    if (file && file.type === "text/plain") {
      const reader = new FileReader();
      reader.onload = (e) => setText(String(e.target.result || ""));
      reader.readAsText(file);
    } else {
      alert("⚠️ Please select a valid .txt file");
    }
  };

  // // -------- URL import (best-effort; may be blocked by CORS) --------
  // const handleImportFromUrl = async () => {
  //   const url = prompt("Enter a page URL to extract visible text:");
  //   if (!url) return;
  //   try {
  //     const res = await fetch(url, { mode: "cors" });
  //     const html = await res.text();
  //     // naive strip tags to get some text quickly
  //     const raw = html.replace(/<script[\s\S]*?<\/script>/gi, "")
  //                     .replace(/<style[\s\S]*?<\/style>/gi, "")
  //                     .replace(/<[^>]+>/g, " ")
  //                     .replace(/\s+/g, " ")
  //                     .trim();
  //     if (raw.length < 20) {
  //       alert("Couldn’t extract readable text (site may block CORS).");
  //       return;
  //     }
  //     setText(raw.slice(0, 20000)); // keep it sane
  //   } catch (e) {
  //     alert("Couldn’t fetch the URL (CORS or network blocked).");
  //   }
  // };

  // -------- Load voices --------
  useEffect(() => {
    const synth = window.speechSynthesis;

    const loadVoices = () => {
      const available = synth.getVoices();
      setVoices(available);
      if (available.length > 0 && !selectedVoice) {
        setSelectedVoice(available[0].name);
      }
    };

    loadVoices();
    synth.addEventListener("voiceschanged", loadVoices);
    return () => synth.removeEventListener("voiceschanged", loadVoices);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // -------- TTS Controls --------
  const handlePlay = () => {
     const content = (textareaRef.current?.value ?? text ?? "").trim(); // NEW
    if (!content) {
      alert("⚠️ No text provided. Cannot play.");
      return;
    }

    if (window.speechSynthesis.speaking && isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
      return;
    }

    window.speechSynthesis.cancel();

    const voiceoutput = new SpeechSynthesisUtterance(content);
    const voice = voices.find((v) => v.name === selectedVoice);
    if (voice) voiceoutput.voice = voice;
    voiceoutput.rate = rate;
    voiceoutput.pitch = pitch;

    utteranceRef.current = voiceoutput;
    voiceoutput.onend = () => setIsPaused(false);
    voiceoutput.onerror = () => setIsPaused(false);

    window.speechSynthesis.speak(voiceoutput);
  };

  const handlePause = () => {
    window.speechSynthesis.pause();
    setIsPaused(true);
  };

  const handleStop = () => {
    window.speechSynthesis.cancel();
    setIsPaused(false);
  };

 const handleResume = () => {
    if (isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    } else {
      handlePlay();
    }
  };


  // -------- Favorites (local) --------
  const handleSaveFavorite = () => {
  const content = (textareaRef.current?.value ?? text ?? "").trim(); // NEW
  if (!content) return alert("Add some text first.");
    const key = "voicereader:favorites";
    const old = JSON.parse(localStorage.getItem(key) || "[]");
    const next = [{ ts: Date.now(), text: content.slice(0, 5000) }, ...old].slice(0, 50);
    localStorage.setItem(key, JSON.stringify(next));
    alert("Saved to Favorites.");
  };

  return (
    <div className={styles.wrap}>
      {/* Herosection */}
      <HeroSection
      targetId="reader-input"
       onUpload={() => fileInputRef.current?.click()}
       onSetText={setText}
    />
      {/* TEXT AREA CARD */}
      <Paper elevation={2} className={styles.card}>
        <div className={styles.cardHeader}>
          <h2 className={styles.h2}>Enter text to read aloud</h2>
        </div>

        <textarea
          ref={textareaRef}
          id="reader-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste your text here or upload a file..."
          className={styles.textarea}
        />

        <div className={styles.cardFooter}>
          <Button
            size="small"
            onClick={() => fileInputRef.current?.click()}
            startIcon={<UploadRoundedIcon />}
          >
            Upload .txt File
          </Button>

          <div className={styles.footerSpacer} />


          {/* url button */}
          {/* <Button
            size="small"
            onClick={handleImportFromUrl}
            startIcon={<LinkRoundedIcon />}
          >
            Enter URL to extract text
          </Button> */}

          <input
            ref={fileInputRef}
            type="file"
            accept=".txt"
            onChange={handleFileUpload}
            style={{ display: "none" }}
          />
        </div>
      </Paper>

             {/* VOICE COMMANDS */}
    <VoiceCommands
       onPlay={handlePlay}
       onPause={handlePause}
       onStop={handleStop}
        onResume={handleResume}
      />
      
      {/* VOICE SETTINGS */}
      <Paper elevation={2} className={styles.card}>
        <div className={styles.sectionTitle}>Voice Settings</div>

        <div className={styles.settingsRow}>
          <FormControl size="small" className={styles.voiceControl}>
            <InputLabel id="voice-label">Voice</InputLabel>
            <Select
              labelId="voice-label"
              label="Voice"
              value={selectedVoice}
              onChange={(e) => setSelectedVoice(e.target.value)}
              MenuProps={{ PaperProps: { style: { maxHeight: 300 } } }}
            >
              {voices.map((v) => (
                <MenuItem key={v.name} value={v.name}>
                  {v.name} &nbsp; ({v.lang})
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <div className={styles.sliderCol}>
            <div className={styles.sliderLabel}>
              <span>Speed: {rate.toFixed(1)}x</span>
            </div>
            <Slider
              value={rate}
              min={0.5}
              max={2}
              step={0.1}
              onChange={(_, val) => setRate(val)}
              aria-label="Speed"
            />
          </div>

          <div className={styles.sliderCol}>
            <div className={styles.sliderLabel}>
              <span>Pitch: {pitch.toFixed(1)}</span>
            </div>
            <Slider
              value={pitch}
              min={0.5}
              max={2}
              step={0.1}
              onChange={(_, val) => setPitch(val)}
              aria-label="Pitch"
            />
          </div>
        </div>
      </Paper>

      {/* CONTROLS BAR */}
      <Paper elevation={2} className={styles.controls}>
        <div className={styles.controlsLeft}>
          <Button
            variant="contained"
            className={styles.playBtn}
            onClick={handlePlay}
            startIcon={<PlayArrowRoundedIcon />}
          >
            {isPaused ? "Resume" : "Play"}
          </Button>

          <Button
            variant="outlined"
            onClick={handlePause}
            startIcon={<PauseRoundedIcon />}
          >
            Pause
          </Button>

          <Button
            variant="contained"
            color="error"
            onClick={handleStop}
            startIcon={<StopRoundedIcon />}
          >
            Stop
          </Button>
        </div>

        <Divider orientation="vertical" flexItem className={styles.vDivider} />

        <Button
          variant="outlined"
          onClick={handleSaveFavorite}
          startIcon={<FavoriteBorderRoundedIcon />}
        >
          Save to Favorites
        </Button>
      </Paper>
    </div>
  );
};

export default TextReader;
