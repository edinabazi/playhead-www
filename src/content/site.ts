import {
  Activity,
  AudioLines,
  Captions,
  CodeXml,
  FilePen,
  Flag,
  FolderSearch,
  HardDrive,
  Headphones,
  ChartNoAxesColumn,
  ListFilter,
  Radio,
  MonitorSmartphone,
  SlidersHorizontal,
  Disc3,
  Server,
  Speaker,
  Moon,
  Sun,
  UserRoundX,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const siteUrl = "https://playheadapp.com";

const github = "https://github.com/edinabazi/playhead";
const latest = `${github}/releases/latest`;
const download = `${latest}/download/Playhead`;

export const app = {
  name: "Playhead",
  author: { name: "Edin Abazi", url: "https://edinabazi.com" },
  license: `${github}/blob/main/LICENSE`,
  homebrew: "brew install --cask edinabazi/tap/playhead",
  operatingSystems: ["macOS", "Windows", "Linux"],
} as const;

export const links = {
  github,
  issues: `${github}/issues`,
  tracking: `${github}/blob/main/docs/tracking.md`,
  releaseNotes: latest,
  downloadMacAppleSilicon: `${download}-mac-arm64.dmg`,
  downloadMacIntel: `${download}-mac-x64.dmg`,
  downloadWindows: `${download}-win-x64.exe`,
  downloadWindowsZip: `${download}-win-x64.zip`,
  downloadLinuxX64: `${download}-linux-x86_64.AppImage`,
  downloadLinuxArm64: `${download}-linux-aarch64.AppImage`,
} as const;

export const downloads = [
  {
    platform: "macOS",
    arch: "Apple silicon",
    files: [
      ["DMG", links.downloadMacAppleSilicon],
      ["ZIP", `${download}-mac-arm64.zip`],
    ],
  },
  {
    platform: "macOS",
    arch: "Intel",
    files: [
      ["DMG", links.downloadMacIntel],
      ["ZIP", `${download}-mac-x64.zip`],
    ],
  },
  {
    platform: "Windows",
    arch: "x64",
    files: [
      ["Installer", links.downloadWindows],
      ["ZIP", links.downloadWindowsZip],
    ],
  },
  {
    platform: "Linux",
    arch: "x86_64",
    files: [
      ["AppImage", links.downloadLinuxX64],
      ["Debian", `${download}-linux-amd64.deb`],
      ["tar.gz", `${download}-linux-x64.tar.gz`],
    ],
  },
  {
    platform: "Linux",
    arch: "ARM64",
    files: [
      ["AppImage", links.downloadLinuxArm64],
      ["Debian", `${download}-linux-arm64.deb`],
      ["tar.gz", `${download}-linux-arm64.tar.gz`],
    ],
  },
] as const;

export const screenshots = [
  {
    label: "Dark",
    Icon: Moon,
    src: "/assets/playhead-app-screenshot.png",
    srcSet:
      "/assets/playhead-app-screenshot-750.webp 750w, /assets/playhead-app-screenshot-1100.webp 1100w, /assets/playhead-app-screenshot-2200.webp 2200w",
    sizes: "(min-width: 1320px) 880px, (min-width: 640px) 68vw, 90vw",
    width: 2200,
    height: 1512,
    alt: "The After Hours playlist in dark mode with four hot cues on the waveform",
  },
  {
    label: "Light",
    Icon: Sun,
    src: "/assets/playhead-light.webp",
    width: 2200,
    height: 1512,
    alt: "Playhead in light mode with Movement by Sun People selected",
  },
  {
    label: "EQ",
    Icon: SlidersHorizontal,
    src: "/assets/playhead-equalizer.webp",
    width: 2984,
    height: 1512,
    alt: "A five-band parametric EQ curve next to tracks highlighted by key and tempo",
  },
  {
    label: "Spectrogram",
    Icon: ChartNoAxesColumn,
    src: "/assets/playhead-spectrogram.webp",
    width: 2200,
    height: 1512,
    alt: "The spectrogram of Movement by Sun People showing frequencies up to 22 kHz",
  },
] as const;

const title = "Playhead | Free waveform music player: Mac, Windows & Linux";
const description =
  "Playhead is a free, open-source music player for Mac, Windows and Linux. Play local files gaplessly, seek on waveforms and find tracks by BPM and key.";
const image = "/assets/ogimage.png";

export const seo = {
  title,
  description,
  canonicalPath: "/",
  openGraph: {
    title,
    description,
    image,
    imageAlt: "Playhead wordmark over golden leaves against a blue sky",
    imageWidth: 1257,
    imageHeight: 600,
  },
  twitter: { title, description, image },
} as const;

export type Feature = {
  title: readonly [string, string];
  Icon?: LucideIcon;
  iconSrc?: string;
};

export const features: Feature[] = [
  {
    title: ["Waveform", "playback"],
    Icon: AudioLines,
  },
  {
    title: ["Loops &", "hot cues"],
    Icon: Flag,
  },
  {
    title: ["BPM & key", "detection"],
    Icon: Activity,
  },
  {
    title: ["Smart", "playlists"],
    Icon: ListFilter,
  },
  {
    title: ["Folder &", "library modes"],
    Icon: FolderSearch,
  },
  {
    title: ["Gapless", "playback"],
    Icon: Disc3,
  },
  {
    title: ["Metadata", "editing"],
    Icon: FilePen,
  },
  {
    title: ["Synced", "lyrics"],
    Icon: Captions,
  },
  {
    title: ["Parametric", "equalizer"],
    Icon: SlidersHorizontal,
  },
  {
    title: ["Headphone", "profiles"],
    Icon: Headphones,
  },
  {
    title: ["Network", "streaming"],
    Icon: Radio,
  },
  {
    title: ["Track", "spectrograms"],
    Icon: ChartNoAxesColumn,
  },
  {
    title: ["Last.fm", "integration"],
    iconSrc: "/icons/lastdotfm.svg",
  },
  {
    title: ["SoundCloud", "integration"],
    iconSrc: "/icons/soundcloud.svg",
  },
  {
    title: ["Mac, Windows", "& Linux"],
    Icon: MonitorSmartphone,
  },
  {
    title: ["Free and", "open source"],
    Icon: CodeXml,
  },
];

export type Faq = {
  id: string;
  question: string;
  answer: string;
  source?: { label: string; href: string };
};

export const formats = [
  "MP3",
  "FLAC",
  "WAV",
  "AIFF",
  "M4A",
  "AAC",
  "ALAC",
  "Ogg Vorbis",
  "Opus",
  "DSD",
] as const;

export const faqs: Faq[] = [
  {
    id: "faq-about",
    question: "What is Playhead?",
    answer:
      "Playhead is a free, open-source waveform music player for macOS, Windows and Linux. Edin Abazi built the native desktop app in Rust with GPUI. Playhead 1.0 is its first stable release.",
    source: { label: "Read the MIT license", href: app.license },
  },
  {
    id: "faq-install",
    question: "Which Playhead download should I choose?",
    answer:
      "On a Mac, check About This Mac and choose the Apple silicon or Intel DMG. On Windows, use the x64 installer. On Linux, choose the x86_64 or ARM64 build for your processor. Both Linux builds come as an AppImage, a Debian package or a tar.gz archive.",
    source: { label: "View release files on GitHub", href: links.releaseNotes },
  },
  {
    id: "faq-upgrade",
    question: "Can I upgrade from 0.4 or a 1.0 beta?",
    answer:
      "Yes. Playhead opens existing SQLite libraries in place without making a separate backup. For older JSON libraries, it keeps the originals and backs them up before importing. Your playlists, favorites, cue points, tags, BPM analysis and settings carry over. You may need to reconnect SoundCloud or Last.fm. Beta users can update directly and keep their beta update preference.",
  },
  {
    id: "faq-offline",
    question: "Can I listen offline without an account?",
    answer:
      "Yes. Add a folder or drop a file onto the player. Local playback works offline without a Playhead account, ads or a subscription. Connecting other services is optional.",
  },
  {
    id: "faq-formats",
    question: "What audio formats can I play?",
    answer: `Playhead supports ${formats.slice(0, -1).join(", ")} and ${formats.at(-1)}. You can also use a CUE sheet to browse the individual tracks in a single album recording.`,
  },
  {
    id: "faq-gapless",
    question: "Does Playhead support gapless playback?",
    answer:
      "Yes. Playhead plays consecutive local tracks without adding a pause between them, so live sets and continuous albums flow from one track to the next. Turn on crossfade if you want the tracks to overlap.",
  },
  {
    id: "faq-lyrics",
    question: "Does Playhead show synced lyrics?",
    answer:
      "Yes. Playhead reads embedded lyrics and matching .lrc files. Timed lyrics follow the music, and you can click a line to jump to it.",
  },
  {
    id: "faq-folders",
    question: "Can I keep my folder structure?",
    answer:
      "Yes. Folder mode follows your existing folders and subfolders. Switch to Library mode to browse the same files by artist, album, playlist or tag. Playhead leaves the files where they are.",
  },
  {
    id: "faq-dj-sets",
    question: "How do I prepare a DJ set?",
    answer:
      "Sort tracks by BPM or key, then highlight compatible tracks, including half-time and double-time matches. Press M to drop a marker, assign up to eight hot cues and use keys 1–8 to jump between them. Loop a section to check a transition.",
  },
  {
    id: "faq-import",
    question: "Can I import playlists and cue points?",
    answer:
      "Import M3U and M3U8 playlists, rekordbox XML, Traktor NML collections and Serato crates. You can exchange cue points with rekordbox via XML and import djay Pro hot cues with their slots, labels and colors.",
  },
  {
    id: "faq-smart-playlists",
    question: "How do Smart Playlists work?",
    answer:
      "Combine groups of rules to pick tracks automatically. For example, match house or techno, then narrow the selection to 120–128 BPM. New tracks that match appear in the playlist automatically.",
  },
  {
    id: "faq-library-health",
    question: "Can I edit tags and fix missing tracks?",
    answer:
      "Yes. Edit metadata and cover art in supported files. Under Settings → Library health, you can compare duplicates, relink missing tracks and check lossless files for signs of lossy encoding. Right-click a track to see its spectrogram.",
  },
  {
    id: "faq-backup",
    question: "How do I back up my Playhead library?",
    answer:
      "Open Settings → Data in Playhead and export a library backup. This saves your library data. Back up the music files in your folders separately.",
  },
  {
    id: "faq-audio-output",
    question: "Can I use a headphone profile or an external DAC?",
    answer:
      "Import an AutoEQ profile or drag the EQ bands to make your own curve for each output. Click the audio format in the player to inspect the signal path. Compatible devices on macOS and Windows support exclusive output and automatic sample rate switching.",
  },
  {
    id: "faq-streaming",
    question: "Can I stream from Jellyfin, Navidrome or Subsonic?",
    answer:
      "Yes. Playhead can browse and play music from Jellyfin, Navidrome and Subsonic servers. You can also connect a WebDAV or SMB share, open a stream URL or link SoundCloud in Settings → Accounts.",
  },
  {
    id: "faq-privacy",
    question: "Does Playhead collect usage data?",
    answer:
      "Official Playhead builds send anonymous usage events by default. Turn off Share anonymous usage in Settings → General. Your music library stays on your computer.",
    source: { label: "See which events Playhead sends", href: links.tracking },
  },
  {
    id: "faq-contribute",
    question: "How can I contribute?",
    answer:
      "You can report bugs, suggest features and submit pull requests on GitHub. For bug reports, include your operating system, Playhead version and steps to reproduce the issue.",
    source: { label: "Playhead issues on GitHub", href: links.issues },
  },
];

export type Spotlight = {
  title: string;
  body: string;
  points: string[];
  visual: "waveform" | "crate" | "equalizer";
};

export const spotlights: Spotlight[] = [
  {
    title: "Mark the drop.",
    body: "Click the waveform to seek, then loop the part you want to hear again.",
    points: [
      "Press M to drop a marker",
      "Jump to eight hot cues with keys 1–8",
      "Skip by bars or change the loop length",
      "Import hot cues from djay Pro",
    ],
    visual: "waveform",
  },
  {
    title: "Find the next track.",
    body: "Highlight tracks that fit the key and tempo of the one you’re playing.",
    points: [
      "Read keys in Camelot notation",
      "Match half-time and double-time tracks",
      "Group rules in Smart Playlists",
      "Exchange cues with rekordbox via XML",
    ],
    visual: "crate",
  },
  {
    title: "Tune each output.",
    body: "Save one EQ curve for your headphones and another for your speakers.",
    points: [
      "Drag bands on a live parametric EQ",
      "Import AutoEQ headphone profiles",
      "Check the signal path to your DAC",
      "Switch sample rates on supported devices",
    ],
    visual: "equalizer",
  },
];

export const integrations = [
  {
    name: "Music servers",
    Icon: Server,
    body: "Browse Navidrome, Subsonic and Jellyfin libraries, connect WebDAV or SMB shares, or open a stream URL.",
  },
  {
    name: "Wireless speakers",
    Icon: Speaker,
    body: "Send music to DLNA and UPnP speakers. On macOS, use AirPlay 2 to play across multiple rooms.",
  },
  {
    name: "Listening history",
    Icon: Headphones,
    body: "Scrobble to Last.fm or ListenBrainz, including your own ListenBrainz server. Share what’s playing on Discord.",
  },
] as const;

export const soundcloudFeatures = [
  {
    title: "Your collections in the sidebar",
    body: "Stream your likes, playlists, uploads, reposts and following feed next to your local library.",
  },
  {
    title: "Comments on the waveform",
    body: "Timed comments sit along the waveform and pop up as they play. Post your own at the current moment.",
  },
  {
    title: "Edit your playlists",
    body: "Drag tracks onto your SoundCloud playlists, reorder or remove them, and create, rename or delete playlists.",
  },
  {
    title: "Search SoundCloud",
    body: "Press Tab in Playhead’s search to switch from your library to all of SoundCloud.",
  },
  {
    title: "Keep it playing",
    body: "When the queue runs out, Playhead can continue with similar tracks from SoundCloud.",
  },
  {
    title: "Likes, synced",
    body: "Optionally mirror your hearts in Playhead to your SoundCloud likes, and back.",
  },
] as const;

export const privacyPoints = [
  {
    title: "No account",
    Icon: UserRoundX,
    body: "Download it and start listening. There’s nothing to sign up for.",
  },
  {
    title: "Your files stay put",
    Icon: HardDrive,
    body: "Playhead reads your files in place and stores your library locally.",
  },
  {
    title: "Free and open source",
    Icon: CodeXml,
    body: "Listen without ads or a subscription. The code is MIT licensed.",
  },
] as const;
