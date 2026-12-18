import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { links } from "../../content/site";
import { ease } from "./motion";

type Platform = "mac" | "windows" | "linux" | "other";

const caretDownPath = "M6 9L12 15L18 9";
const caretUpPath = "M6 15L12 9L18 15";

type DownloadOption = {
  label: string;
  detail: string;
  href: string;
  target: string;
  logo?: string;
};

const platformDownloads: Record<
  Platform,
  {
    label: string;
    logo: string;
    logoClassName: string;
    options: DownloadOption[];
  }
> = {
  mac: {
    label: "Download for Mac",
    logo: "/assets/apple-logo.svg",
    logoClassName: "h-[30px] w-5",
    options: [
      {
        label: "Apple Silicon",
        detail: "M-series Macs",
        href: links.downloadMacAppleSilicon,
        target: "macos_silicon",
      },
      {
        label: "Intel Macs",
        detail: "Older Intel models",
        href: links.downloadMacIntel,
        target: "macos_intel",
        logo: "/assets/intel-logo.svg",
      },
    ],
  },
  windows: {
    label: "Download for Windows",
    logo: "/assets/windows-logo.svg",
    logoClassName: "size-[25px]",
    options: [
      {
        label: "Installer",
        detail: "Windows x64 · EXE",
        href: links.downloadWindows,
        target: "windows",
      },
      {
        label: "ZIP archive",
        detail: "Windows x64",
        href: links.downloadWindowsZip,
        target: "windows_x64_zip",
      },
    ],
  },
  linux: {
    label: "Download for Linux",
    logo: "/assets/linux-logo.svg",
    logoClassName: "size-[29px]",
    options: [
      {
        label: "x86_64",
        detail: "AppImage · Intel and AMD",
        href: links.downloadLinuxX64,
        target: "linux_x86_64_appimage",
      },
      {
        label: "ARM64",
        detail: "AppImage · ARM",
        href: links.downloadLinuxArm64,
        target: "linux_arm64_appimage",
      },
    ],
  },
  other: {
    label: "Download Playhead",
    logo: "/assets/playhead-icon-logo.png",
    logoClassName: "size-7",
    options: [],
  },
};

function detectPlatform(): Platform {
  const platform =
    (
      navigator as Navigator & {
        userAgentData?: { platform?: string };
      }
    ).userAgentData?.platform ||
    navigator.platform ||
    navigator.userAgent;
  const normalizedPlatform = platform.toLowerCase();

  if (
    /android|iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (normalizedPlatform.includes("mac") && navigator.maxTouchPoints > 1)
  )
    return "other";
  if (/\bwin(?:32|64|dows)\b/.test(normalizedPlatform)) return "windows";
  if (normalizedPlatform.includes("linux")) return "linux";
  return normalizedPlatform.includes("mac") ? "mac" : "other";
}

type CtaButtonsProps = {
  placement: "hero" | "footer";
};

export function CtaButtons({ placement }: CtaButtonsProps) {
  const [isDownloadOpen, setIsDownloadOpen] = useState(false);
  const [activePlatform, setActivePlatform] = useState<Platform>("other");
  const dropdownId = useId();
  const downloadRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const activeDownload = platformDownloads[activePlatform];
  const { options } = activeDownload;

  function showAllDownloads(event: React.MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;

    const downloads = document.getElementById("downloads");
    if (!downloads) return;

    event.preventDefault();
    setIsDownloadOpen(false);
    downloads.focus({ preventScroll: true });
    downloads.scrollIntoView({
      behavior: prefersReducedMotion ? "instant" : "smooth",
    });
  }

  useEffect(() => {
    setActivePlatform(detectPlatform());
  }, []);

  useEffect(() => {
    if (!isDownloadOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !downloadRef.current?.contains(event.target)
      ) {
        setIsDownloadOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsDownloadOpen(false);
        downloadRef.current?.querySelector("button")?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDownloadOpen]);

  const downloadButtonContent = (
    <div className="inline-flex translate-x-0 items-center gap-3 transition duration-300 ease-out group-hover:-translate-x-8 group-aria-expanded:-translate-x-8">
      <span className="shrink-0 translate-x-0 opacity-100 transition duration-300 ease-out group-hover:-translate-x-full group-hover:scale-x-50 group-hover:opacity-0 group-hover:blur-sm group-aria-expanded:opacity-0">
        <img
          src={activeDownload.logo}
          alt=""
          aria-hidden="true"
          className={activeDownload.logoClassName}
        />
      </span>
      <span>{activeDownload.label}</span>
    </div>
  );

  return (
    <div className="flex items-center gap-4 flex-row max-[600px]:w-full max-[600px]:flex-col sm:items-start sm:gap-8">
      <div
        ref={downloadRef}
        onBlur={(event) => {
          if (
            event.relatedTarget &&
            !event.currentTarget.contains(event.relatedTarget)
          ) {
            setIsDownloadOpen(false);
          }
        }}
        className="relative flex flex-col items-center gap-2 max-[600px]:w-full"
      >
        {options.length > 0 ? (
          <button
            type="button"
            aria-expanded={isDownloadOpen}
            aria-controls={isDownloadOpen ? dropdownId : undefined}
            onClick={() => setIsDownloadOpen((open) => !open)}
            className="group relative inline-flex h-16 min-w-[244px] cursor-pointer items-center justify-center overflow-hidden rounded-xl bg-[var(--website-ui-primary)] px-5 py-4 text-xl font-semibold tracking-[-0.04em] text-[var(--website-text-primary-on-dark)] shadow-[0_18px_52px_rgba(34,34,29,0.22)] transition duration-300 ease-out hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--website-ui-primary)] max-[600px]:w-full"
          >
            {downloadButtonContent}
            <motion.svg
              aria-hidden="true"
              width="25"
              height="25"
              viewBox="0 0 24 24"
              fill="none"
              className="pointer-events-none absolute right-5 translate-x-[180%] scale-x-50 opacity-0 blur-sm transition duration-300 ease-out group-hover:translate-x-0 group-hover:scale-x-100 group-hover:opacity-100 group-hover:blur-none"
              style={
                isDownloadOpen
                  ? {
                      transform: "translateX(0) scaleX(1)",
                      opacity: 1,
                      filter: "blur(0)",
                    }
                  : undefined
              }
            >
              <motion.path
                d={isDownloadOpen ? caretUpPath : caretDownPath}
                animate={{ d: isDownloadOpen ? caretUpPath : caretDownPath }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease }}
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.svg>
          </button>
        ) : (
          <a
            href="#downloads"
            onClick={showAllDownloads}
            className="group relative inline-flex h-16 cursor-pointer items-center justify-center overflow-hidden rounded-xl bg-[var(--website-ui-primary)] px-5 py-4 text-xl font-semibold tracking-[-0.04em] text-[var(--website-text-primary-on-dark)] shadow-[0_18px_52px_rgba(34,34,29,0.22)] transition duration-300 ease-out hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--website-ui-primary)] max-[600px]:w-full"
          >
            {downloadButtonContent}
            <ArrowRight
              aria-hidden="true"
              size={24}
              strokeWidth={2}
              className="absolute right-5 translate-x-full scale-x-50 opacity-0 blur-sm transition duration-300 ease-out group-hover:translate-x-0 group-hover:scale-x-100 group-hover:opacity-100 group-hover:blur-none"
            />
          </a>
        )}
        <AnimatePresence>
          {isDownloadOpen && (
            <motion.div
              id={dropdownId}
              className="absolute left-0 top-[76px] z-20 w-full overflow-hidden rounded-xl border border-[rgba(34,34,29,0.12)] bg-[rgba(255,255,234,0.72)] p-2 text-left shadow-[0_28px_80px_rgba(34,34,29,0.28)] min-[601px]:left-1/2 min-[601px]:w-[330px] min-[601px]:-translate-x-1/2"
              style={{
                backdropFilter: "blur(28px) saturate(1.5)",
                WebkitBackdropFilter: "blur(28px) saturate(1.5)",
              }}
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: -10, scale: 0.96 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -8, scale: 0.98 }
              }
              transition={{ duration: prefersReducedMotion ? 0 : 0.34, ease }}
            >
              <div className="pointer-events-none absolute inset-x-3 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(34,34,29,0.42),transparent)]" />
              {options.map((download, index) => (
                <motion.a
                  key={download.href}
                  href={download.href}
                  onClick={() => setIsDownloadOpen(false)}
                  data-analytics-event="download_button_clicked"
                  data-analytics-target={download.target}
                  data-analytics-placement={placement}
                  className="group/item relative flex cursor-pointer items-center gap-3 overflow-hidden rounded-lg px-3 py-3 text-[var(--website-text-primary)] transition-colors duration-150 ease-out hover:bg-[var(--website-ui-primary)] hover:text-[var(--website-text-primary-on-dark)] focus-visible:bg-[var(--website-ui-primary)] focus-visible:text-[var(--website-text-primary-on-dark)] focus-visible:outline-none"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.28,
                    ease,
                    delay: prefersReducedMotion ? 0 : index * 0.045,
                  }}
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-[var(--website-ui-primary)]">
                    <img
                      src={download.logo ?? activeDownload.logo}
                      alt=""
                      aria-hidden="true"
                      className="h-7 w-auto"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-base font-bold leading-none tracking-[-0.04em]">
                      {download.label}
                    </span>
                    <span className="mt-1 block text-sm font-medium leading-none tracking-[-0.03em] opacity-70">
                      {download.detail}
                    </span>
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    size={21}
                    strokeWidth={2.1}
                    className="shrink-0 translate-x-0 opacity-55 transition duration-300 ease-out group-hover/item:translate-x-1 group-hover/item:opacity-100 group-focus-visible/item:translate-x-0 group-focus-visible/item:opacity-100"
                  />
                </motion.a>
              ))}
              <div className="mx-3 my-1 border-t border-black/15" />
              <a
                href="#downloads"
                onClick={showAllDownloads}
                className="group/all flex items-center justify-between rounded-lg px-3 py-3 text-base font-semibold tracking-[-0.04em] transition-colors duration-150 hover:bg-[var(--website-ui-primary)] hover:text-[var(--website-text-primary-on-dark)] focus-visible:bg-[var(--website-ui-primary)] focus-visible:text-[var(--website-text-primary-on-dark)] focus-visible:outline-none"
              >
                All downloads
                <ArrowDown
                  aria-hidden="true"
                  size={21}
                  strokeWidth={2.1}
                  className="opacity-55 transition duration-300 group-hover/all:translate-y-0.5 group-hover/all:opacity-100"
                />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
        <a
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          data-analytics-event="github_button_clicked"
          data-analytics-target="github"
          data-analytics-placement={placement}
          className="hidden items-center gap-2 text-sm font-semibold tracking-[-0.03em] text-[var(--website-text-primary)] underline decoration-[rgba(34,34,29,0.28)] underline-offset-4 transition duration-200 ease-out hover:decoration-[var(--website-text-primary)] max-[600px]:inline-flex"
        >
          <img
            src="/assets/github-logo.svg"
            alt=""
            aria-hidden="true"
            className="size-4"
          />
          View on GitHub
        </a>
      </div>
      <a
        href={links.github}
        target="_blank"
        rel="noopener noreferrer"
        data-analytics-event="github_button_clicked"
        data-analytics-target="github"
        data-analytics-placement={placement}
        className="group relative inline-flex h-16 items-center justify-center overflow-hidden rounded-xl border-2 border-[var(--website-ui-primary)] px-5 py-4 pl-15 text-base font-semibold tracking-[-0.04em] text-[var(--website-text-primary)] transition duration-300 ease-out hover:bg-[rgba(34,34,29,0.06)] max-[600px]:hidden sm:text-xl"
      >
        <div className="absolute left-5 translate-x-0 opacity-100 transition duration-300 ease-out group-hover:-translate-x-full group-hover:scale-x-50 group-hover:opacity-0 group-hover:blur-sm">
          <img
            src="/assets/github-logo.svg"
            alt=""
            aria-hidden="true"
            className="size-[30px]"
          />
        </div>
        <div className="translate-x-0 transition duration-300 ease-out group-hover:-translate-x-8">
          View on GitHub
        </div>
        <ArrowRight
          aria-hidden="true"
          size={24}
          strokeWidth={2}
          className="absolute right-5 translate-x-full scale-x-50 opacity-0 blur-sm transition duration-300 ease-out group-hover:translate-x-0 group-hover:scale-x-100 group-hover:opacity-100 group-hover:blur-none"
        />
      </a>
    </div>
  );
}
