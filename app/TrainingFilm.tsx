"use client";

import { useEffect, useRef, useState } from "react";

export function TrainingFilm() {
  const film = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = film.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pauseIfNeeded = () => { if (motion.matches) video.pause(); };
    motion.addEventListener("change", pauseIfNeeded);
    if (!motion.matches) void video.play().catch(() => setPlaying(false));
    return () => motion.removeEventListener("change", pauseIfNeeded);
  }, []);

  return (
    <div className="relative aspect-video w-full bg-navy lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[74%]" style={{backgroundImage:"url(/images/est-training.jpg)",backgroundSize:"cover",backgroundPosition:"center"}}>
      <video ref={film} aria-hidden="true" muted playsInline loop preload="none"
        src="/images/est-training.mp4" poster="/images/est-training.jpg"
        className="absolute inset-0 h-full w-full object-cover"
        onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onError={()=>setFailed(true)} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent lg:bg-gradient-to-r lg:from-navy lg:via-navy/20 lg:to-transparent" />
      {!failed && <button type="button" aria-label={playing ? "Pause training video" : "Play training video"}
        className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/50 bg-navy/70 text-white hover:bg-navy focus-visible:outline focus-visible:outline-2 lg:bottom-6 lg:right-6 lg:top-auto"
        onClick={() => {
          const video = film.current;
          if (!video) return;
          if (video.paused) void video.play().catch(()=>setPlaying(false));
          else video.pause();
        }}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
          <path d={playing ? "M5 4h5v16H5zM14 4h5v16h-5z" : "M6 3v18l15-9z"} />
        </svg>
      </button>}
    </div>
  );
}
