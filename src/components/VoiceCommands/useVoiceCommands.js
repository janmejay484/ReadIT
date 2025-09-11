import { useEffect, useRef, useState } from "react";

/**
 * Robust SpeechRecognition hook:
 * - Uses interim results for low-latency commands
 * - Restarts recognition after end/audioend/soundend/error
 * - Biases recognition with a simple grammar
 */
export function useVoiceCommands({ onPlay, onPause, onStop, onResume, isEnabled, lang = "en-US" }) {
  const [isSupported, setIsSupported] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [lastCommand, setLastCommand] = useState("");
  const recRef = useRef(null);
  const enabledRef = useRef(isEnabled);
  enabledRef.current = isEnabled;

  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const SGL = window.SpeechGrammarList || window.webkitSpeechGrammarList;

    if (!SR) { setIsSupported(false); return; }
    setIsSupported(true);

    const rec = new SR();
    rec.lang = lang;
    rec.continuous = true;       // keep streaming
    rec.interimResults = true;   // react ASAP (finals can be late)
    rec.maxAlternatives = 1;

    // Bias recognition towards our commands (Chrome best-effort)
    try {
      if (SGL) {
        const grammar =
          "#JSGF V1.0; grammar cmds; public <cmd> = play | start | begin | read | go | " +
          "pause | hold | wait | " +
          "stop | end | terminate | " +
          "resume | continue | again ;";
        const list = new SGL();
        list.addFromString(grammar, 1);
        rec.grammars = list;
      }
    } catch {}

    const restart = (delay = 150) => {
      // Robust auto-restart loop
      try { rec.stop(); } catch {}
      setTimeout(() => {
        if (!enabledRef.current) return;
        try { rec.start(); } catch { /* swallow */ }
      }, delay);
    };

    const handlePhrase = (raw, isFinal) => {
      // normalize
      const phrase = (raw || "")
        .toLowerCase()
        .replace(/[^\w\s]|_/g, " ")
        .replace(/\s+/g, " ")
        .trim();

      // filter very short/noisy interim
      if (!isFinal && phrase.length < 3) return false;

      let cmd = "";
      if (/\b(stop|stopped|halt|end|terminate)\b/.test(phrase))       { onStop && onStop();     cmd = "stop"; }
      else if (/\b(pause|paused|hold|wait)\b/.test(phrase))           { onPause && onPause();   cmd = "pause"; }
      else if (/\b(resume|continue|carry on|again)\b/.test(phrase))   { onResume && onResume(); cmd = "resume"; }
      else if (/\b(play|start|begin|read|go)\b/.test(phrase))         { onPlay && onPlay();     cmd = "play"; }

      if (cmd) { setLastCommand(cmd); return true; }
      return false;
    };

    rec.onstart = () => setIsListening(true);

    rec.onresult = (e) => {
      // Use only latest chunk (prevents floods)
      const res = e.results[e.resultIndex];
      const alt = res && res[0];
      if (!alt) return;

      // React to interim first, then final
      const actedOnInterim = handlePhrase(alt.transcript, false);
      if (!actedOnInterim && res.isFinal) {
        handlePhrase(alt.transcript, true);
      }
    };

    // Chrome often fires one of these while TTS is speaking
    rec.onsoundend = () => { if (enabledRef.current) restart(120); };
    rec.onaudioend = () => { if (enabledRef.current) restart(120); };

    rec.onend = () => {
      setIsListening(false);
      if (enabledRef.current) restart(120);
    };

    rec.onerror = (ev) => {
      // "no-speech", "aborted", "audio-capture" happen frequently
      if (enabledRef.current) restart(200);
    };

    recRef.current = rec;
    // Start/stop when toggled
    if (enabledRef.current) {
      try { rec.start(); } catch {}
    }

    return () => {
      enabledRef.current = false;
      try { rec.stop(); } catch {}
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, isEnabled]); // re-run if toggled or lang changes

  const start = () => {
    if (!isSupported) return;
    enabledRef.current = true;
    try { recRef.current?.start(); } catch {}
  };

  const stop = () => {
    enabledRef.current = false;
    try { recRef.current?.stop(); } catch {}
    setIsListening(false);
  };

  const toggleListening = () => (enabledRef.current ? stop() : start());

  return { isSupported, isListening, lastCommand, toggleListening, start, stop };
}
