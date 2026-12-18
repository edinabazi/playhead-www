import { useEffect, useRef, useState } from "react";
import {
  AudioLines,
  ListMusic,
  Minus,
  Pause,
  Play,
  Repeat1,
  Shuffle,
  SkipBack,
  SkipForward,
  Square,
  Volume2,
  VolumeX,
} from "lucide-react";
import tracks from "./tracks.json";
import "./player.css";

const pad = (n: number) => String(Math.floor(n)).padStart(2, "0");
const time = (seconds: number) => pad(seconds / 60) + ":" + pad(seconds % 60);

// Seven-segment display, including the faint inactive segments.
const segments = [
  "abcdef",
  "bc",
  "abdeg",
  "abcdg",
  "bcfg",
  "acdfg",
  "acdefg",
  "abc",
  "abcdefg",
  "abcdfg",
];
function Clock({ seconds }: { seconds: number }) {
  return (
    <svg
      className="digits"
      viewBox="0 0 104 36"
      aria-label={time(seconds)}
      role="img"
    >
      <path d="M51 10h4v4h-4z M51 22h4v4h-4z" />
      {pad(seconds / 60)
        .concat(pad(seconds % 60))
        .split("")
        .map((digit, i) => (
          <g
            key={i}
            transform={`translate(${i * 24 + (i >= 2 ? 10 : 0)} 0) skewX(-4)`}
          >
            {[
              "M5 2H19",
              "M20 4V16",
              "M19 20V32",
              "M3 34H17",
              "M2 20V32",
              "M3 4V16",
              "M4 18H18",
            ].map((d, j) => (
              <path
                key={d}
                d={d}
                stroke="currentColor"
                strokeWidth="3.5"
                opacity={
                  segments[Number(digit)].includes("abcdefg"[j]) ? 1 : 0.09
                }
              />
            ))}
          </g>
        ))}
    </svg>
  );
}

// Each character encodes the RMS level of one slice of the recording.
const waveforms = tracks.map(({ peaks }) =>
  Array.from(peaks, (peak, i) => {
    const height = Math.max(1, parseInt(peak, 36));
    return `M${i} ${35 - height}v${2 * height}`;
  }).join(""),
);

const cue = 10;
const initialVolume = 65;

export default function Player() {
  const audio = useRef<HTMLAudioElement>(null);
  const spectrum = useRef<HTMLDivElement>(null);
  const analyser = useRef<AnalyserNode | null>(null);
  const context = useRef<AudioContext | null>(null);
  const [index, setIndex] = useState(0);
  const [position, setPosition] = useState(cue);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(initialVolume);
  const [mute, setMute] = useState(false);
  const [loop, setLoop] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [playlist, setPlaylist] = useState(false);
  const [compact, setCompact] = useState(false);
  const [error, setError] = useState(false);
  const track = tracks[index];
  const progress = (position / track.duration) * 100;

  // Metadata can load before React hydrates the prerendered audio element.
  useEffect(() => {
    const player = audio.current!;
    player.volume = initialVolume / 100;
    player.currentTime = cue;
    return () => {
      void context.current?.close();
    };
  }, []);

  useEffect(() => {
    const node = analyser.current;
    if (
      !node ||
      !playing ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const bars = spectrum.current!.querySelectorAll("i");
    const bins = new Uint8Array(node.frequencyBinCount);
    // Sample logarithmically spaced frequency bands, independent of UI renders.
    const timer = window.setInterval(() => {
      node.getByteFrequencyData(bins);
      let start = 1;
      bars.forEach((bar, i) => {
        const end = Math.max(start + 1, Math.round(2 ** ((i + 1) / 3)));
        const peak = Math.max(...bins.subarray(start, end));
        bar.style.height = Math.max(1, Math.round(peak / 25.5)) * 4 + "px";
        start = end;
      });
    }, 60);
    return () => clearInterval(timer);
  }, [playing]);

  function play() {
    setError(false);
    if (window.AudioContext && !analyser.current) {
      context.current = new AudioContext();
      const node = context.current.createAnalyser();
      node.fftSize = 1024;
      node.maxDecibels = -15;
      context.current
        .createMediaElementSource(audio.current!)
        .connect(node)
        .connect(context.current.destination);
      analyser.current = node;
    }
    void context.current?.resume();
    audio.current!.play().catch((err) => {
      if (err.name !== "AbortError") setError(true);
    });
  }

  function select(next: number, autoplay = playing) {
    const player = audio.current!;
    player.src = `/aero/${next + 1}.mp3`;
    setIndex(next);
    setPosition(0);
    setError(false);
    if (autoplay) play();
  }

  function next(autoplay = playing) {
    const step = shuffle
      ? 1 + Math.floor(Math.random() * (tracks.length - 1))
      : 1;
    select((index + step) % tracks.length, autoplay);
  }

  function seek(seconds: number) {
    audio.current!.currentTime = seconds;
    setPosition(seconds);
  }

  return (
    <section
      className="deck"
      aria-label="Playhead demo player"
      data-compact={compact}
    >
      <audio
        ref={audio}
        src="/aero/1.mp3"
        preload="metadata"
        loop={loop}
        muted={mute}
        onTimeUpdate={({ currentTarget }) =>
          setPosition(currentTarget.currentTime)
        }
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => next(true)}
        onError={() => setError(true)}
      />
      <div className="deck-title">
        <AudioLines size={19} strokeWidth={3} /> Playhead
        <i /> Demo player <i />
        <button
          aria-label={compact ? "Expand player" : "Minimize player"}
          onClick={() => setCompact(!compact)}
        >
          {compact ? <Square size={11} /> : <Minus size={15} />}
        </button>
      </div>
      <div className="display">
        <div
          className="sleeve"
          style={{ backgroundPositionX: index * 50 + "%" }}
        />
        <div className="track">
          <strong aria-live="polite">
            {error ? "Audio unavailable" : `${pad(index + 1)}. ${track.title}`}
          </strong>
          <span>
            MP3 <b>128 kbps</b> <b>44.1 kHz</b> <b>{track.bpm} BPM</b>{" "}
            <b>{track.key}</b>
          </span>
        </div>
        <div className="spectrum" aria-hidden="true" ref={spectrum}>
          {[
            5, 7, 9, 6, 10, 8, 7, 4, 6, 8, 5, 4, 6, 3, 5, 7, 6, 5, 3, 4, 2, 3,
            4, 2,
          ].map((h, i) => (
            <i key={i} style={{ height: h * 4 }} />
          ))}
        </div>
        <Clock seconds={position} />
        <div className="seek">
          <svg
            viewBox="0 0 384 70"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="signal">
                <stop offset={progress + "%"} stopColor="#bcff34" />
                <stop offset={progress + "%"} stopColor="#36dbff" />
              </linearGradient>
            </defs>
            <path
              stroke="url(#signal)"
              strokeWidth=".78"
              d={waveforms[index]}
            />
          </svg>
          <i style={{ left: progress + "%" }} />
          <input
            type="range"
            aria-label="Seek"
            min="0"
            max={track.duration}
            step=".01"
            value={position}
            aria-valuetext={time(position) + " of " + time(track.duration)}
            onChange={(e) => seek(Number(e.target.value))}
          />
        </div>
      </div>
      <div className="controls">
        <div className="transport">
          <button
            aria-label="Previous track"
            onClick={() => select((index + tracks.length - 1) % tracks.length)}
          >
            <SkipBack />
          </button>
          <button
            className="play"
            aria-label={playing ? "Pause" : "Play"}
            onClick={() => (playing ? audio.current!.pause() : play())}
          >
            {playing ? <Pause /> : <Play />}
          </button>
          <button
            aria-label="Stop"
            onClick={() => {
              audio.current!.pause();
              seek(0);
            }}
          >
            <Square size={16} />
          </button>
          <button aria-label="Next track" onClick={() => next()}>
            <SkipForward />
          </button>
        </div>
        <div className="volume">
          <button
            aria-label={mute ? "Unmute" : "Mute"}
            onClick={() => setMute(!mute)}
          >
            {mute || !volume ? <VolumeX /> : <Volume2 />}
          </button>
          <input
            aria-label="Volume"
            type="range"
            value={mute ? 0 : volume}
            style={{ backgroundSize: (mute ? 0 : volume) + "% 100%" }}
            onChange={(e) => {
              const value = Number(e.target.value);
              setVolume(value);
              setMute(false);
              audio.current!.volume = value / 100;
            }}
          />
        </div>
        <div className="modes">
          <button
            aria-label="Shuffle"
            aria-pressed={shuffle}
            onClick={() => setShuffle(!shuffle)}
          >
            <Shuffle />
          </button>
          <button
            aria-label="Repeat track"
            aria-pressed={loop}
            onClick={() => setLoop(!loop)}
          >
            <Repeat1 />
          </button>
          <button
            aria-label="Playlist"
            aria-expanded={playlist}
            onClick={() => setPlaylist(!playlist)}
          >
            <ListMusic />
          </button>
        </div>
        <i className="vent" />
      </div>
      {playlist && (
        <div className="queue">
          {tracks.map((item, i) => (
            <button
              key={item.title}
              aria-current={index === i}
              onClick={() => select(i, true)}
            >
              {pad(i + 1)}. {item.title}
              <span>{time(item.duration)}</span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
