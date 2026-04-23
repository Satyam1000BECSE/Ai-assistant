//components/AudioPlayer.jsx
import { useEffect, useRef } from "react";

const AudioPlayer = ({ audioSrc }) => {
  const ref = useRef(null);

  useEffect(() => {
    if (!audioSrc) return;

    ref.current.load();

    // Autoplay with muted fallback
    ref.current.muted = true;
    ref.current
      .play()
      .catch(() => console.warn("Cannot autoplay even muted"));
    ref.current.muted = false;
  }, [audioSrc]);

  return audioSrc ? <audio ref={ref} src={audioSrc} controls /> : null;
};

export default AudioPlayer;
