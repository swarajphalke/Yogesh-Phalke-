import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useRef, useState, useEffect, useMemo } from "react";
import { useLang } from "../context/LangContext";
import SectionHeader from "../components/SectionHeader";
import { useReveal } from "../components/useReveal";
import ShimmerImage from "../components/ShimmerImage";
import { videos } from "../data/videos";

function formatTime(secs) {
  if (!secs || isNaN(secs)) return "0:00";
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}

// ─── MODAL VIDEO PLAYER ───────────────────────────────────────────────────────

function ReelModalPlayer({ video, lang, isMuted, onToggleMute }) {
  const videoRef = useRef(null);
  const hideTimerRef = useRef(null);
  const hasShownIntroRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.innerWidth < 768,
  );
  const [showMobileOverlay, setShowMobileOverlay] = useState(true);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const handler = (e) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const clearHideTimer = () => {
      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current);
        hideTimerRef.current = null;
      }
    };

    const startIntroHideTimer = () => {
      clearHideTimer();
      setShowMobileOverlay(true);
      hideTimerRef.current = setTimeout(() => {
        hasShownIntroRef.current = true;
        setShowMobileOverlay(false);
      }, 3000);
    };

    const handleTimeUpdate = () => {
      setCurrentTime(el.currentTime);
      setProgress((el.currentTime / el.duration) * 100 || 0);
    };
    const handleLoadedMetadata = () => setDuration(el.duration);
    const handlePlay = () => {
      setIsPlaying(true);
      if (hasShownIntroRef.current) {
        clearHideTimer();
        setShowMobileOverlay(false);
      } else {
        // Keep overlay visible while buffering; timer starts once frames play
        clearHideTimer();
        setShowMobileOverlay(true);
      }
    };
    const handlePlaying = () => {
      setIsPlaying(true);
      if (hasShownIntroRef.current) {
        clearHideTimer();
        setShowMobileOverlay(false);
      } else {
        startIntroHideTimer();
      }
    };
    const handleWaiting = () => {
      if (!hasShownIntroRef.current) {
        clearHideTimer();
        setShowMobileOverlay(true);
      }
    };
    const handlePause = () => {
      setIsPlaying(false);
      clearHideTimer();
    };

    el.addEventListener("timeupdate", handleTimeUpdate);
    el.addEventListener("loadedmetadata", handleLoadedMetadata);
    el.addEventListener("play", handlePlay);
    el.addEventListener("playing", handlePlaying);
    el.addEventListener("waiting", handleWaiting);
    el.addEventListener("pause", handlePause);

    return () => {
      clearHideTimer();
      el.removeEventListener("timeupdate", handleTimeUpdate);
      el.removeEventListener("loadedmetadata", handleLoadedMetadata);
      el.removeEventListener("play", handlePlay);
      el.removeEventListener("playing", handlePlaying);
      el.removeEventListener("waiting", handleWaiting);
      el.removeEventListener("pause", handlePause);
    };
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    el.muted = isMuted;
    el.play().catch(() => {
      setIsPlaying(false);
    });
  }, [isMuted]);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  };

  const handleSeek = (e) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el || !el.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    el.currentTime = ratio * el.duration;
  };

  const showOverlay = !isPlaying || (isMobile && showMobileOverlay);

  return (
    <div
      className="group/player relative inline-flex items-center justify-center bg-black select-none cursor-pointer rounded-3xl overflow-hidden"
      onClick={togglePlay}
    >
      <video
        ref={videoRef}
        src={video.video}
        poster={video.thumbnail}
        loop
        playsInline
        preload="auto"
        className="max-h-[84vh] max-w-[92vw] sm:max-w-[440px] w-auto h-auto block rounded-3xl"
      />

      {/* Top & bottom gradient */}
      <div
        className={`absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/35 pointer-events-none transition-opacity duration-700 ease-in-out ${
          showOverlay ? "opacity-100" : "opacity-0 md:group-hover/player:opacity-100"
        }`}
      />

      {/* Center pause indicator */}
      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-16 h-16 rounded-full bg-orange-500/90 text-white flex items-center justify-center shadow-2xl shadow-orange-600/40">
            <Play size={26} className="fill-white ml-1" />
          </div>
        </div>
      )}

      {/* Slim bottom progress bar when overlay is hidden */}
      <div
        className={`absolute bottom-0 inset-x-0 h-1 bg-white/15 z-10 pointer-events-none transition-opacity duration-700 ease-in-out ${
          showOverlay ? "opacity-0" : "opacity-100 md:group-hover/player:opacity-0"
        }`}
      >
        <div
          className="h-full bg-orange-500 transition-all duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Full bottom info & controls (2s on play for mobile, always when paused, hover on desktop) */}
      <div
        className={`absolute bottom-0 inset-x-0 p-4 sm:p-5 space-y-3 z-20 transition-[opacity,transform] duration-700 ease-in-out ${
          showOverlay
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-3 pointer-events-none md:group-hover/player:opacity-100 md:group-hover/player:translate-y-0 md:group-hover/player:pointer-events-auto"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <p
            className={`text-orange-400 mb-1 ${
              lang === "mr"
                ? "font-deva text-xs"
                : "text-[10px] uppercase tracking-[0.2em]"
            }`}
          >
            {lang === "mr" ? "शिव कामगार सेना" : "Shiv Kamgar Sena"}
          </p>
          <h3
            className={`text-white text-sm sm:text-base font-semibold leading-relaxed ${
              lang === "mr" ? "font-deva" : ""
            }`}
          >
            {video.title[lang] || video.title.en}
          </h3>
        </div>

        {/* Seek bar */}
        <div
          className="w-full h-1.5 bg-white/20 rounded-full cursor-pointer relative group/seek"
          onClick={handleSeek}
        >
          <div
            className="h-full bg-orange-500 rounded-full relative transition-all duration-100"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-orange-400 rounded-full shadow opacity-0 group-hover/seek:opacity-100 transition-opacity" />
          </div>
        </div>

        {/* Controls row */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause video" : "Play video"}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-orange-500/25 border border-white/20 flex items-center justify-center text-white transition-colors"
            >
              {isPlaying ? (
                <Pause size={15} className="fill-white" />
              ) : (
                <Play size={15} className="fill-white ml-0.5" />
              )}
            </button>

            <span className="text-white/75 text-xs tabular-nums">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? "Unmute video" : "Mute video"}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-orange-500/25 border border-white/20 flex items-center justify-center text-white transition-colors"
          >
            {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── REELS THEATER MODAL ──────────────────────────────────────────────────────

export function ReelsModal({
  videos: list,
  activeIndex,
  lang,
  onClose,
  onChangeIndex,
}) {
  const [isMuted, setIsMuted] = useState(false);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < list.length;

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        onChangeIndex((activeIndex - 1 + list.length) % list.length);
      } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        onChangeIndex((activeIndex + 1) % list.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, list.length, onClose, onChangeIndex]);

  if (!isOpen) return null;

  const activeVideo = list[activeIndex];
  const prev = () => onChangeIndex((activeIndex - 1 + list.length) % list.length);
  const next = () => onChangeIndex((activeIndex + 1) % list.length);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      {/* Close button */}
      <button
        type="button"
        aria-label="Close video player"
        onClick={onClose}
        className="absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-white/10 hover:bg-orange-500/30 border border-white/15 flex items-center justify-center text-white transition-colors"
      >
        <X size={20} />
      </button>

      {/* Counter */}
      <div className="absolute top-5 left-1/2 -translate-x-1/2 z-50 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white/80 text-xs font-medium tabular-nums">
        {activeIndex + 1} / {list.length}
      </div>

      {/* Previous reel */}
      {list.length > 1 && (
        <button
          type="button"
          aria-label="Previous reel"
          onClick={(e) => {
            e.stopPropagation();
            prev();
          }}
          className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-50 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/15 hover:bg-orange-500 border border-white/20 flex items-center justify-center text-white transition-colors"
        >
          <ChevronLeft size={22} />
        </button>
      )}

      {/* Theater Container (uncropped video with rounded corners on mobile & PC) */}
      <div
        className="relative inline-flex items-center justify-center max-w-[92vw] sm:max-w-[440px] max-h-[85vh] rounded-3xl overflow-hidden bg-black border border-orange-500/30 shadow-2xl shadow-black/80"
        onClick={(e) => e.stopPropagation()}
      >
        <ReelModalPlayer
          key={activeVideo.id}
          video={activeVideo}
          lang={lang}
          isMuted={isMuted}
          onToggleMute={() => setIsMuted((m) => !m)}
        />
      </div>

      {/* Next reel */}
      {list.length > 1 && (
        <button
          type="button"
          aria-label="Next reel"
          onClick={(e) => {
            e.stopPropagation();
            next();
          }}
          className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-50 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/15 hover:bg-orange-500 border border-white/20 flex items-center justify-center text-white transition-colors"
        >
          <ChevronRight size={22} />
        </button>
      )}
    </div>
  );
}

// ─── CLEAN 9:16 POSTER REEL CARD ──────────────────────────────────────────────

export function ReelCard({ video, lang, onOpen }) {
  const ref = useReveal();
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== "undefined" && window.innerWidth >= 1024,
  );

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const handler = (e) => setIsDesktop(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <button
      ref={ref}
      type="button"
      onClick={onOpen}
      className="reveal group relative w-full text-left rounded-2xl overflow-hidden bg-[#fdf8f3] dark:bg-[#120500] border border-orange-500/20 dark:border-orange-500/15 hover:border-orange-500/50 shadow-md shadow-orange-950/10 dark:shadow-none hover-lift focus:outline-none focus:ring-2 focus:ring-orange-500"
    >
      {/* Thumbnail */}
      <ShimmerImage
        src={isDesktop ? video.thumbnailPc : video.thumbnailMob}
        alt={video.title?.[lang] || video.title?.en || "Video thumbnail"}
        loading="lazy"
        decoding="async"
        wrapperClassName="w-full"
        loadingMinHeightClass="aspect-[9/16] min-h-[300px]"
        className="w-full h-auto block group-hover:scale-105"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#fdf8f3]/70 via-black/10 to-black/25 dark:from-black/90 dark:via-black/15 dark:to-black/25 transition-opacity duration-300" />

      {/* Center Play Badge */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-black/45 group-hover:bg-orange-500 border border-white/30 group-hover:border-orange-400 backdrop-blur-sm flex items-center justify-center text-white shadow-lg transition-all duration-300 group-hover:scale-110">
          <Play size={20} className="fill-white ml-0.5" />
        </div>
      </div>

      {/* Bottom Title Pill */}
      <div className="absolute bottom-0 inset-x-0 p-2.5 sm:p-3.5 z-10">
        <div className="bg-[#fdf8f3]/95 dark:bg-[#140700]/90 border border-orange-500/25 dark:border-white/10 rounded-xl p-2.5 sm:p-3 shadow-lg">
          <p
            className={`text-orange-600 dark:text-orange-400 mb-1 ${
              lang === "mr"
                ? "font-deva text-xs sm:text-sm"
                : "text-[10px] uppercase tracking-[0.2em]"
            }`}
          >
            {lang === "mr" ? "शिव कामगार सेना" : "Shiv Kamgar Sena"}
          </p>
          <h3
            className={`text-[#1c0f07] dark:text-white text-xs sm:text-sm font-semibold line-clamp-2 pt-0.5 ${
              lang === "mr" ? "font-deva leading-[1.7]" : "leading-snug"
            }`}
          >
            {video.title[lang] || video.title.en}
          </h3>
        </div>
      </div>
    </button>
  );
}

// ─── SECTION ─────────────────────────────────────────────────────────────────

export default function Videos() {
  const { t, lang } = useLang();
  const [activeIndex, setActiveIndex] = useState(null);

  const orderedVideos = useMemo(() => videos.slice().reverse(), []);

  return (
    <section id="videos" className="py-20 md:py-28 pattern-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader heading={t.videos.heading} sub={t.videos.sub} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
          {orderedVideos.map((video, idx) => (
            <ReelCard
              key={video.id}
              video={video}
              lang={lang}
              onOpen={() => setActiveIndex(idx)}
            />
          ))}
        </div>
      </div>

      <ReelsModal
        videos={orderedVideos}
        activeIndex={activeIndex}
        lang={lang}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </section>
  );
}
