"use client";

import { useEffect, useRef, useState } from "react";
import { useCopy } from "./LangContext";

/**
 * A video that plays itself, silently.
 * Under prefers-reduced-motion it stays on the poster frame.
 * `withSound` adds a button to turn the sound on; the first time, the film
 * starts again from the top so nobody hears it from the middle.
 */
export default function HeroVideo({
  src,
  poster,
  alt,
  portrait = false,
  withSound = false,
}: {
  src: string;
  poster: string;
  alt: string;
  portrait?: boolean;
  withSound?: boolean;
}) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [still, setStill] = useState(false);
  const { UI } = useCopy();
  const [muted, setMuted] = useState(true);
  const [heard, setHeard] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setStill(mq.matches);
      if (mq.matches) ref.current?.pause();
      else ref.current?.play().catch(() => {});
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    const next = !muted;
    v.muted = next;
    if (!next) {
      if (!heard) {
        v.currentTime = 0;
        setHeard(true);
      }
      v.play().catch(() => {});
    }
    setMuted(next);
  };

  return (
    <figure className={"video-frame" + (portrait ? " is-portrait" : "")}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        autoPlay={!still}
        preload="metadata"
        aria-label={alt}
      />
      {withSound && (
        <button
          type="button"
          className="video-sound"
          onClick={toggleSound}
          aria-pressed={!muted}
        >
          <span className="video-sound-icon" aria-hidden="true">
            {muted ? (
              <svg viewBox="0 0 24 24" width="20" height="20">
                <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
                <path
                  d="M16.5 9.5l5 5m0-5l-5 5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="20" height="20">
                <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
                <path
                  d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </span>
          {muted ? UI.video.soundOn : UI.video.soundOff}
        </button>
      )}
    </figure>
  );
}
