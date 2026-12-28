import { useEffect, useRef, useState } from "react";
import { LoaderCircle, Pause, Play, RotateCcw } from "lucide-react";
import { gallery, type VideoMemory } from "@/config/birthday";
import { MemoryPhoto } from "./MemoryPhoto";

type Status = "ready" | "loading" | "playing" | "paused" | "failed";

function formatTime(seconds: number) {
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

type MemoryVideoProps = {
  memory: VideoMemory;
  sizes: string;
  /** True when she tapped this very video, so that tap also starts it. */
  playOnOpen: boolean;
  /** Tells the page when this video takes over the sound, and when it is gone. */
  onActive: (active: boolean) => void;
  onShape: (ratio: number) => void;
};

/** Fills its parent. The status only ever follows what the video reports. */
export function MemoryVideo({ memory, sizes, playOnOpen, onActive, onShape }: MemoryVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<Status>("ready");
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const running = status === "playing" || status === "loading";

  useEffect(() => {
    const video = videoRef.current;
    // If the browser refuses, the play button is still there.
    if (playOnOpen) video?.play().catch(() => undefined);
    return () => {
      video?.pause();
      onActive(false);
    };
  }, [playOnOpen, onActive]);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    if (status === "failed") video.load();
    if (video.paused) video.play().catch(() => undefined);
    else video.pause();
  }

  return (
    <>
      <video
        ref={videoRef}
        src={memory.src}
        aria-label={memory.alt}
        playsInline
        preload="metadata"
        onClick={toggle}
        // A video still being streamed for the first time has no known length yet.
        onDurationChange={({ currentTarget }) =>
          setDuration(Number.isFinite(currentTarget.duration) ? currentTarget.duration : 0)
        }
        onTimeUpdate={({ currentTarget }) => setTime(currentTarget.currentTime)}
        onPlay={() => {
          setStatus("loading");
          onActive(true);
        }}
        onWaiting={({ currentTarget }) => {
          if (!currentTarget.paused) setStatus("loading");
        }}
        onPlaying={() => setStatus("playing")}
        // Browsers also report a pause right after an error.
        onPause={({ currentTarget }) => setStatus(currentTarget.error ? "failed" : "paused")}
        onError={() => setStatus("failed")}
        className="absolute inset-0 h-full w-full cursor-pointer object-contain"
      />

      {/* Phones show a blank video until it plays, so the cover stays on top. */}
      <div
        className={`pointer-events-none absolute inset-0 bg-cream transition-opacity duration-300 ${
          time > 0 ? "opacity-0" : ""
        }`}
      >
        <MemoryPhoto memory={memory} sizes={sizes} fit="contain" onShape={onShape} />
      </div>

      {status === "failed" ? (
        <div
          role="alert"
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-blush/95 p-4 text-center text-plum"
        >
          <p className="font-hand text-xl leading-tight">{gallery.videoError}</p>
          <button
            type="button"
            onClick={toggle}
            className="flex min-h-11 items-center gap-2 rounded-full bg-rose px-5 font-semibold text-white transition-colors hover:bg-rose-deep"
          >
            <RotateCcw size={18} aria-hidden="true" />
            {gallery.retryLabel}
          </button>
        </div>
      ) : (
        <>
          {status !== "playing" && (
            <span className="pointer-events-none absolute inset-0 grid place-items-center" aria-hidden="true">
              <span className="grid h-18 w-18 place-items-center rounded-full bg-white/90 text-rose shadow-xl">
                {status === "loading" ? (
                  <LoaderCircle size={34} className="animate-spin" />
                ) : (
                  <Play size={32} className="translate-x-0.5" fill="currentColor" />
                )}
              </span>
            </span>
          )}

          <div
            // Sliding through the video must not swipe to the next memory.
            onPointerDown={(event) => event.stopPropagation()}
            className="absolute inset-x-0 bottom-0 flex items-center gap-1 bg-linear-to-t from-black/70 to-transparent pr-3 pt-4 text-white"
          >
            <button
              type="button"
              onClick={toggle}
              aria-label={running ? "Pause video" : "Play video"}
              className="grid h-12 w-12 shrink-0 place-items-center"
            >
              {running ? <Pause size={22} fill="currentColor" /> : <Play size={22} fill="currentColor" />}
            </button>
            <input
              type="range"
              aria-label="Video position"
              aria-valuetext={`${formatTime(time)} of ${formatTime(duration)}`}
              min={0}
              max={duration || 1}
              disabled={!duration}
              step={0.1}
              value={duration ? time : 0}
              onChange={({ currentTarget }) => {
                const next = Number(currentTarget.value);
                if (videoRef.current) videoRef.current.currentTime = next;
                setTime(next);
              }}
              className="h-11 w-full min-w-0 cursor-pointer accent-petal disabled:opacity-40"
            />
            <span className="shrink-0 pl-1 text-sm tabular-nums" aria-hidden="true">
              {formatTime(duration ? Math.max(0, duration - time) : time)}
            </span>
          </div>
        </>
      )}
    </>
  );
}
