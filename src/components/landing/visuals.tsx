import { useId, useRef } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { Headphones, Repeat, Speaker } from "lucide-react";
import "./visuals.css";

const paper = "#ffffea";
const yellow = "#f9f768";
const ink = "#1a1a18";

// The initial HTML and reduced-motion view show a complete, paused illustration.
function usePlayback() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { amount: 0.15 });
  const reduced = useReducedMotion();
  return { ref, playing: visible && !reduced };
}

// A repeating kick with a short decay, quieter offbeats and a break before the drop.
// Round coordinates for deterministic static rendering across JS engines.
function signal(count: number, height: number, beat: number, reflection = 1) {
  return Array.from({ length: count }, (_, i) => {
    const phase = i / count;
    const transient = Math.exp(-5 * ((i % beat) / beat));
    const detail = Math.abs(Math.sin(i * 1.73) * Math.cos(i * 0.33));
    const level = 0.16 + 0.44 * detail + 0.42 * transient;
    let envelope = 1;
    if (phase < 0.23) envelope = 0.73;
    else if (phase < 0.28) envelope = 0.2;
    else if (phase >= 0.77) envelope = 0.95;
    else if (phase >= 0.64) envelope = 0.32;
    const h = Math.round(height * level * envelope);
    return `M${i * 3 + 1.5} -${h}V${Math.round(h * reflection)}`;
  }).join("");
}

const loopWave = signal(120, 49, 7);
const cloudWave = signal(240, 84, 10, 0.52);

export function WaveformVisual() {
  const { ref, playing } = usePlayback();
  const id = useId();
  return (
    <div
      ref={ref}
      className="playhead-demo"
      data-playing={playing}
      data-nosnippet=""
      aria-hidden="true"
    >
      <svg viewBox="0 0 360 204">
        <defs>
          <path id={id} d={loopWave} strokeWidth="2" strokeLinecap="round" />
          <clipPath id={id + "-played"}>
            <rect className="loop-fill" x="-260" width="360" height="204" />
          </clipPath>
        </defs>
        <g fill="#aaa9a0" fontSize="11" textAnchor="middle">
          {["1:24", "1:26", "1:28", "1:30", "1:32"].map((time, i) => (
            <text key={time} x={20 + i * 80} y="23">
              {time}
            </text>
          ))}
        </g>
        <path d="M0 42H360M0 158H360" stroke="#ffffff22" />
        <path
          stroke="#ffffea55"
          d={Array.from(
            { length: 35 },
            (_, i) => `M${i * 10 + 10} 42v${(i + 3) % 4 === 0 ? -8 : -4}`,
          ).join("")}
        />
        <rect
          x="100"
          y="42"
          width="160"
          height="116"
          fill={yellow}
          opacity=".1"
        />
        <path
          d="M140 42V158M180 42V158M220 42V158"
          stroke="#ffffea20"
          strokeDasharray="2 3"
        />
        <use href={"#" + id} y="100" stroke="#777771" />
        <g clipPath={`url(#${id}-played)`}>
          <use href={"#" + id} y="100" stroke={paper} />
        </g>
        {[
          [40, "#ff8e6a"],
          [100, yellow],
          [300, "#bca2ff"],
        ].map(([x, color], index) => (
          <g key={x} transform={`translate(${x} 42)`} fill={String(color)}>
            <path d="M0 0h15q3 0 3 3v12q0 3-3 3H5l-5 5Z" />
            <text
              x="9"
              y="13"
              textAnchor="middle"
              fontSize="12"
              fontWeight="750"
              fill={ink}
            >
              {index + 1}
            </text>
            <rect width="1.4" height="116" />
          </g>
        ))}
        <path d="M260 42V158M100 157.5H260" stroke={yellow} strokeWidth="1.5" />
        <path
          d="M100 151v7h7m146 0h7v-7"
          fill="none"
          stroke={yellow}
          strokeWidth="3"
        />
        <g className="loop-needle" fill={yellow}>
          <path d="M94 33h12l-6 9Z" />
          <rect x="99" y="41" width="2" height="119" />
          <circle cx="100" cy="159" r="3" />
        </g>
        <Repeat x="20" y="173" width="17" height="17" color={yellow} />
        <text x="44" y="186" fill={yellow} fontWeight="600" fontSize="13">
          8 beats
        </text>
        <path
          d="M205 182H341"
          stroke="#51514b"
          strokeWidth="5"
          strokeDasharray="13 4"
        />
        <path
          className="loop-beat"
          d="M205 182H218"
          stroke={yellow}
          strokeWidth="5"
        />
      </svg>
    </div>
  );
}

const tracks = [
  { name: "Midnight Drive", bpm: 124, key: "8A", color: yellow },
  { name: "Low Tide", bpm: 122, key: "9A", color: "#81e6c4" },
  { name: "Glass House", bpm: 108, key: "3B", color: "#c0aaff" },
  { name: "Static Bloom", bpm: 126, key: "7A", color: "#ffab80" },
];

// Each sleeve is a tiny original print, drawn in a 32 × 32 square.
function Sleeve({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <>
          <rect width="32" height="32" fill="#fe8d67" />
          <circle cx="19" cy="15" r="10" fill="#ffe994" />
          <path d="M0 26L11 11L17 18L23 13L32 23V32H0Z" fill="#9b324e" />
          <path d="M0 20L11 25L24 19L32 23V32H0Z" fill="#331e38" />
        </>
      );
    case 1:
      return (
        <>
          <rect width="32" height="32" fill="#83e0c4" />
          <path d="M-2 16 Q4 1 16 16T34 16V34H-2Z" fill="#14556a" />
          <path d="M0 30L17 9L33 27V33H0Z" fill="#12363e" />
          <circle cx="22" cy="9" r="4" fill={paper} />
        </>
      );
    case 2:
      return (
        <>
          <rect width="32" height="32" fill="#baa5fb" />
          {[5, 10, 15, 20].map((r) => (
            <circle
              key={r}
              cx="22"
              cy="22"
              r={r}
              stroke="#421c70"
              strokeWidth="2.5"
              fill="none"
            />
          ))}
        </>
      );
    default:
      return (
        <>
          <rect width="32" height="32" fill="#ffe5a6" />
          <path
            d="M-2 28L8 4L17 30L25 6L35 27"
            strokeLinejoin="round"
            stroke="#e93b2d"
            strokeWidth="9"
            fill="none"
          />
          <circle cx="16" cy="16" r="5" fill="#2e1936" />
        </>
      );
  }
}

export function CrateVisual() {
  const { ref, playing } = usePlayback();
  const sleeve = useId();
  return (
    <div
      ref={ref}
      className="playhead-demo"
      data-playing={playing}
      data-nosnippet=""
      aria-hidden="true"
    >
      <svg viewBox="0 0 360 204">
        <defs>
          <clipPath id={sleeve}>
            <rect width="32" height="32" rx="5" />
          </clipPath>
        </defs>
        <g fill="#b0afa6" fontSize="11" fontWeight="600">
          <text x="22" y="23">
            Title
          </text>
          <text x="251" y="23" textAnchor="middle">
            BPM
          </text>
          <text x="315" y="23" textAnchor="middle">
            Key
          </text>
        </g>
        <rect x="12" y="34" width="336" height="37" rx="8" fill="#ffffff0e" />
        <rect
          className="next-track"
          x="12"
          y="74"
          width="336"
          height="37"
          rx="8"
          fill="#f9f76817"
          stroke="#f9f76890"
        />
        {tracks.map(({ name, bpm, key, color }, index) => (
          <g
            transform={`translate(0 ${53 + 40 * index})`}
            key={name}
            opacity={index === 2 ? 0.54 : 1}
          >
            <g
              transform="translate(21 -14) scale(.875)"
              clipPath={`url(#${sleeve})`}
            >
              <Sleeve index={index} />
            </g>
            <text x="60" y="5" fill={paper} fontWeight="550" fontSize="14">
              {name}
            </text>
            <text x="251" y="5" fill={paper} fontSize="13" textAnchor="middle">
              {bpm}
            </text>
            <rect x="296" y="-10" width="38" height="20" rx="6" fill={color} />
            <text
              x="315"
              y="4.5"
              textAnchor="middle"
              fontWeight="700"
              fontSize="12"
              fill={ink}
            >
              {key}
            </text>
          </g>
        ))}
        <g fill={yellow}>
          {[7, 15, 10, 13].map((h, i) => (
            <rect
              className="track-meter"
              style={{ animationDelay: `-${i * 0.23}s` }}
              key={i}
              x={193 + 5 * i}
              y={61 - h}
              width="3"
              height={h}
              rx="1.5"
            />
          ))}
        </g>
        <path
          className="next-track"
          d="M196 93l4 4 8-9"
          stroke={yellow}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    </div>
  );
}

// Both profiles use the same control points so the line, shading and handles
// interpolate together without a JavaScript callback on each frame.
const bands = [
  { hz: "60", x: 38, headphones: 74, speakers: 119 },
  { hz: "250", x: 109, headphones: 134, speakers: 86 },
  { hz: "1k", x: 180, headphones: 105, speakers: 121 },
  { hz: "4k", x: 251, headphones: 69, speakers: 97 },
  { hz: "16k", x: 322, headphones: 114, speakers: 70 },
];
function curve(profile: "headphones" | "speakers") {
  const [a, b, c, d, e] = bands.map((band) => band[profile]);
  return `M0 ${a} H38 C72 ${a} 76 ${b} 109 ${b} S146 ${c} 180 ${c} S217 ${d} 251 ${d} S288 ${e} 322 ${e} H360`;
}

function ProfileChange({
  attribute,
  from,
  to,
}: {
  attribute: string;
  from: string | number;
  to: string | number;
}) {
  return (
    <animate
      attributeName={attribute}
      dur="8s"
      repeatCount="indefinite"
      values={`${from};${from};${to};${to};${from}`}
      keyTimes="0;0.36;0.50;0.86;1"
      calcMode="spline"
      keySplines="0 0 1 1;0.34 0 0.18 1;0 0 1 1;0.34 0 0.18 1"
    />
  );
}

export function EqualizerVisual() {
  const { ref, playing } = usePlayback();
  const id = useId();
  return (
    <div
      ref={ref}
      className="playhead-demo"
      data-playing={playing}
      data-nosnippet=""
      aria-hidden="true"
    >
      <svg viewBox="0 0 360 204">
        <defs>
          <linearGradient
            id={id}
            x1="0"
            x2="0"
            y1="58"
            y2="166"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor={yellow} stopOpacity=".33" />
            <stop offset="1" stopColor={yellow} stopOpacity="0" />
          </linearGradient>
          <path id={id + "-curve"} d={curve("headphones")}>
            {playing && (
              <ProfileChange
                attribute="d"
                from={curve("headphones")}
                to={curve("speakers")}
              />
            )}
          </path>
        </defs>
        <g fontSize="13" fontWeight="600" fill={paper}>
          <g>
            {playing && (
              <ProfileChange attribute="opacity" from={1} to={0.46} />
            )}
            <Headphones x="20" y="15" width="18" height="18" color={yellow} />
            <text x="45" y="29">
              Headphones
            </text>
          </g>
          <g transform="translate(221 0)" opacity=".46">
            {playing && (
              <ProfileChange attribute="opacity" from={0.46} to={1} />
            )}
            <Speaker x="20" y="15" width="18" height="18" color={yellow} />
            <text x="45" y="29">
              Speakers
            </text>
          </g>
        </g>
        <path d="M0 46H360M0 76H360M0 136H360M0 166H360" stroke="#ffffff17" />
        <path d="M0 106H360" stroke="#ffffff51" strokeDasharray="3 4" />
        {bands.map(({ x, hz }) => (
          <g key={hz}>
            <path d={`M${x} 46V166`} stroke="#ffffff17" />
            <text
              x={x}
              y="187"
              fill="#c0c0b7"
              fontSize="12"
              textAnchor="middle"
            >
              {hz}
            </text>
          </g>
        ))}
        <path fill={`url(#${id})`} d={curve("headphones") + "V166H0Z"}>
          {playing && (
            <ProfileChange
              attribute="d"
              from={curve("headphones") + "V166H0Z"}
              to={curve("speakers") + "V166H0Z"}
            />
          )}
        </path>
        <use
          href={"#" + id + "-curve"}
          stroke={yellow}
          strokeWidth="2.5"
          fill="none"
        />
        {bands.map(({ hz, x, headphones, speakers }, i) => (
          <g key={hz}>
            {i === 3 && (
              <circle cx={x} cy={headphones} r="13" fill={yellow} opacity=".2">
                {playing && (
                  <ProfileChange
                    attribute="cy"
                    from={headphones}
                    to={speakers}
                  />
                )}
              </circle>
            )}
            <circle
              cx={x}
              cy={headphones}
              r={i === 3 ? 6.5 : 5.5}
              fill={i === 3 ? yellow : paper}
              stroke={ink}
              strokeWidth="1.75"
            >
              {playing && (
                <ProfileChange attribute="cy" from={headphones} to={speakers} />
              )}
            </circle>
          </g>
        ))}
      </svg>
    </div>
  );
}

// Illustrative comments every three seconds across a 12-second excerpt.
const comments = [
  { name: "Lio", time: "1:20", message: "Love that intro", color: "#ff9768" },
  { name: "Mina", time: "1:23", message: "That bassline!", color: "#bfa1ff" },
  { name: "Kai", time: "1:26", message: "On repeat all day", color: "#8ce7cb" },
  { name: "Jules", time: "1:29", message: "What a drop", color: "#ffda72" },
];

function Avatar({ index }: { index: number }) {
  const hair = [
    "M6 18Q2 2 18 2Q32 2 29 17Q22 16 16 10Q13 16 6 18",
    "M4 29V15C4 -3 32 -3 32 15V29H27V14H22L20 9L19 14H9V29Z",
    "M6 17Q0 15 5 10Q4 5 10 5Q14 -2 19 4Q26 0 27 7Q35 9 29 17L26 12Q19 17 11 12Z",
    "M5 17Q2 3 17 3Q32 2 30 16L26 17L24 10Q17 16 5 17",
  ];
  return (
    <svg viewBox="0 0 36 36" width="36" height="36" fill={ink}>
      <circle cx="18" cy="18" r="18" fill={comments[index].color} />
      <ellipse cx="18" cy="39" rx="13" ry="11" />
      <rect x="8" y="7" width="20" height="22" rx="10" fill={paper} />
      <path d={hair[index]} />
      <circle cx="14" cy="18" r="1.25" />
      <circle cx="22" cy="18" r="1.25" />
      <path
        d="M15 22q3 4 6 0"
        fill="none"
        stroke={ink}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {index === 2 && <path d="M9 16h8v4q-4 4-8 0ZM19 16h8v4q-4 4-8 0Z" />}
    </svg>
  );
}

export function SoundCloudVisual() {
  const { ref, playing } = usePlayback();
  const id = useId();
  return (
    <div
      ref={ref}
      className="playhead-demo cloud-demo"
      data-playing={playing}
      data-nosnippet=""
      aria-hidden="true"
    >
      <svg viewBox="0 0 720 140" preserveAspectRatio="none">
        <defs>
          <path id={id} d={cloudWave} strokeWidth="2.1" strokeLinecap="round" />
          <clipPath id={id + "-played"}>
            <rect className="cloud-fill" width="720" height="140" />
          </clipPath>
          <linearGradient id={id + "-orange"} x1="0" x2="0" y1="0" y2="1">
            <stop stopColor="#ffad55" />
            <stop offset=".68" stopColor="#ff5c16" />
          </linearGradient>
        </defs>
        <use href={"#" + id} y="89" stroke="#8c8b83" />
        <g clipPath={`url(#${id}-played)`}>
          <use href={"#" + id} y="89" stroke={`url(#${id}-orange)`} />
        </g>
        <rect y="90" width="720" height="50" fill={ink} opacity=".55" />
        <path d="M0 89H720" stroke={ink} strokeWidth="3" />
        <path
          className="cloud-needle"
          d="M1 0V140"
          stroke={paper}
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {comments.map(({ name, time, message }, index) => (
        <div
          key={name}
          className="cloud-comment"
          style={
            {
              "--position": `${10 + index * 25}%`,
              "--delay": `${(10 + index * 25) * 0.12}s`,
            } as React.CSSProperties
          }
        >
          <div className="cloud-avatar">
            <Avatar index={index} />
          </div>
          <div className="cloud-bubble">
            <strong>{name}</strong>
            <span>{message}</span>
            <span className="cloud-time">{time}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
