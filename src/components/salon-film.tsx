import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import film from "@/assets/glanz-film-ohne-cash.mp4.asset.json";
import poster from "@/assets/glanz-salon-film-full-poster.jpg.asset.json";
import { SALON_FILM_LOOP_END, shouldRestartSalonFilm } from "@/lib/salon-film";

type SalonFilmProps = {
  title: string;
  caption: string;
  playLabel: string;
  pauseLabel: string;
  src?: string;
  posterUrl?: string;
  loopEnd?: number;
};

export function SalonFilm({
  title,
  caption,
  playLabel,
  pauseLabel,
  src = film.url,
  posterUrl = poster.url,
  loopEnd = SALON_FILM_LOOP_END,
}: SalonFilmProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPausedRef = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const attemptPlay = () => {
      if (userPausedRef.current || document.hidden) return;
      video.muted = true;
      void video.play().catch(() => setPlaying(false));
    };
    const syncPlayingState = () => setPlaying(!video.paused);
    const handleVisibility = () => {
      if (!document.hidden) attemptPlay();
    };

    video.muted = true;
    attemptPlay();
    video.addEventListener("loadeddata", attemptPlay);
    video.addEventListener("canplay", attemptPlay);
    video.addEventListener("play", syncPlayingState);
    video.addEventListener("pause", syncPlayingState);
    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("pageshow", attemptPlay);
    const firstTouch = () => attemptPlay();
    window.addEventListener("touchstart", firstTouch, { once: true, passive: true });

    return () => {
      video.removeEventListener("loadeddata", attemptPlay);
      video.removeEventListener("canplay", attemptPlay);
      video.removeEventListener("play", syncPlayingState);
      video.removeEventListener("pause", syncPlayingState);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("pageshow", attemptPlay);
      window.removeEventListener("touchstart", firstTouch);
    };
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      userPausedRef.current = false;
      video.muted = true;
      void video.play().catch(() => setPlaying(false));
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  };

  const enforceLoopEnd = () => {
    const video = videoRef.current;
    if (!video || !shouldRestartSalonFilm(video.currentTime, loopEnd)) return;
    video.currentTime = 0;
    if (!userPausedRef.current) void video.play().catch(() => setPlaying(false));
  };

  return (
    <figure className="film-frame">
      <div className="film-player">
        <video
          ref={videoRef}
          className="film-video"
          src={src}
          poster={posterUrl}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label={title}
          onTimeUpdate={enforceLoopEnd}
        />
        <button
          type="button"
          className="film-toggle"
          onClick={togglePlayback}
          aria-label={playing ? pauseLabel : playLabel}
        >
          {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
          <span>{playing ? pauseLabel : playLabel}</span>
        </button>
      </div>
      <figcaption className="film-caption">
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}
