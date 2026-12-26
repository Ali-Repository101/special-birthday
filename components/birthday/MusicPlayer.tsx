import { useEffect, useRef, useState } from "react";
import { Music, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { music } from "@/config/birthday";

const FADE_STEP = 0.02;
const FADE_INTERVAL_MS = 80;

const roundButton =
  "grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-blush";

/** Stays mounted from the welcome screen on, so the song never restarts. */
export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [failed, setFailed] = useState(false);

  // Ease the volume up from silence every time playback begins.
  useEffect(() => {
    const audio = audioRef.current;
    if (!playing || !audio) return;
    audio.volume = 0;
    const id = setInterval(() => {
      audio.volume = Math.min(music.volume, audio.volume + FADE_STEP);
      if (audio.volume >= music.volume) clearInterval(id);
    }, FADE_INTERVAL_MS);
    return () => clearInterval(id);
  }, [playing]);

  async function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    audio.volume = 0;
    try {
      await audio.play();
      setStarted(true);
      setFailed(false);
    } catch (error) {
      // Pausing before playback begins is normal, not a broken file.
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        setFailed(true);
      }
    }
  }

  return (
    <div className="fixed right-4 top-4 z-30 flex items-center gap-1 rounded-full bg-white/85 p-1 text-plum shadow-[0_10px_30px_-12px_rgb(110_60_140/0.6)] backdrop-blur-md">
      <audio
        ref={audioRef}
        src={music.src}
        loop
        muted={muted}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {started ? (
        <>
          <span className="flex h-5 items-end gap-0.5 pl-3" aria-hidden="true">
            {[0, 0.2, 0.35, 0.1].map((delay) => (
              <span
                key={delay}
                className={`h-full w-1 rounded-full bg-rose ${
                  playing && !muted ? "animate-equalise" : "scale-y-[0.2] origin-bottom"
                }`}
                style={{ animationDelay: `${-delay}s` }}
              />
            ))}
          </span>
          <button
            type="button"
            className={roundButton}
            onClick={togglePlay}
            aria-label={playing ? "Pause music" : "Play music"}
          >
            {playing ? <Pause size={20} /> : <Play size={20} />}
          </button>
          <button
            type="button"
            className={roundButton}
            onClick={() => setMuted(!muted)}
            aria-label={muted ? "Unmute music" : "Mute music"}
          >
            {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
        </>
      ) : (
        <button
          type="button"
          onClick={togglePlay}
          className="flex h-11 items-center gap-2 rounded-full px-4 font-semibold transition-colors hover:bg-blush"
        >
          <Music size={18} className="text-rose" aria-hidden="true" />
          {failed ? music.errorLabel : music.inviteLabel}
        </button>
      )}
    </div>
  );
}
