import { useEffect, useRef, useState } from "react";

/**
 * Web Speech API (SpeechRecognition) hook
 * - Auto-restarts while enabled & listening
 * - Extracts simple commands from transcript
 */
export function useVoiceCommands({ onPlay, onPause, onStop, onResume, isEnabled, lang = "en-US" }) {
  const [isSupported, setIsSupported] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [lastCommand, setLastCommand] = useState("");
  const recRef = useRef(null);

  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { setIsSupported(false); return; }
    setIsSupported(true);

    const rec = new SR();
    rec.lang = lang;
    rec.continuous = true;
    rec.interimResults = true;
    rec.maxAlternatives = 1;

    rec.onresult = (e) => {
         // Use only the latest chunk; older chunks sometimes swamp commands
         const res = e.results[e.resultIndex];
         const phrase = (res?.[0]?.transcript || "")
           .toLowerCase()
           .replace(/[.,!?]/g, " ")
           .trim();
   
         // Ignore very short/noisy partials
         if (!res.isFinal && phrase.length < 3) return;
   
         let cmd = "";
         if (/\b(stop|stopped|halt|end|terminate)\b/.test(phrase))       { onStop && onStop();     cmd = "stop"; }
         else if (/\b(pause|paused|hold|wait)\b/.test(phrase))           { onPause && onPause();   cmd = "pause"; }
         else if (/\b(resume|continue|carry on|play again)\b/.test(phrase)) { onResume && onResume(); cmd = "resume"; }
         else if (/\b(play|start|begin|read|go)\b/.test(phrase))         { onPlay && onPlay();     cmd = "play"; }
   
         if (cmd) setLastCommand(cmd);
       };

    rec.onend = () => {
      // Auto-restart while enabled
      if (isEnabled && isListening) {
        try { rec.start(); } catch {}
      } else {
        setIsListening(false);
      }
    };

    recRef.current = rec;
    return () => { try { rec.stop(); } catch {} };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEnabled]);

  const start = () => {
    if (!isSupported || !isEnabled) return;
    try {
      recRef.current.start();
      setIsListening(true);
    } catch { /* ignore */ }
  };

  const stop = () => {
    try { recRef.current.stop(); } catch {}
    setIsListening(false);
  };

  const toggleListening = () => (isListening ? stop() : start());

  return { isSupported, isListening, lastCommand, toggleListening, start, stop };
}
