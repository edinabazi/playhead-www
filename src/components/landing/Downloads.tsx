import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { app, downloads, links } from "../../content/site";

function HomebrewCommand() {
  const [status, setStatus] = useState("");
  const reset = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(reset.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(app.homebrew);
      setStatus("Copied!");
    } catch {
      setStatus("Copy failed. Select the command to copy manually.");
    }
    window.clearTimeout(reset.current);
    reset.current = window.setTimeout(() => setStatus(""), 2200);
  }

  const copied = status === "Copied!";
  return (
    <span className="relative inline-flex min-w-0 items-center rounded-lg bg-black/5 pl-3">
      <code className="min-w-0 select-all text-[11px] [overflow-wrap:anywhere] min-[390px]:text-xs sm:text-sm">
        {app.homebrew}
      </code>
      <button
        type="button"
        aria-label="Copy Homebrew command"
        onClick={copy}
        className="group ml-1 grid size-10 shrink-0 cursor-pointer place-items-center rounded-lg hover:bg-black/5 focus-visible:outline-2 motion-safe:transition motion-safe:active:scale-90"
      >
        <Copy size={16} aria-hidden="true" className={`col-start-1 row-start-1 motion-safe:transition-all ${copied ? "scale-50 rotate-45 opacity-0" : "opacity-70 group-hover:opacity-100"}`} />
        <Check size={18} strokeWidth={3} aria-hidden="true" className={`col-start-1 row-start-1 text-green-800 motion-safe:transition-all motion-safe:duration-200 ${copied ? "scale-100" : "scale-50 -rotate-45 opacity-0"}`} />
      </button>
      <span role="status" className={`pointer-events-none absolute right-0 bottom-full mb-1 rounded-md bg-[#22221d] px-2 py-1 text-xs text-white motion-safe:transition ${status ? "opacity-100" : "translate-y-1 opacity-0"}`}>
        {status}
      </span>
    </span>
  );
}

export function Downloads() {
  return (
    <section
      id="downloads"
      tabIndex={-1}
      aria-labelledby="downloads-heading"
      className="w-full max-w-[840px] scroll-mt-8 px-5 pt-16 focus:outline-none sm:pt-24"
    >
      <h2
        id="downloads-heading"
        className="text-center text-4xl font-bold tracking-[-0.05em] text-balance sm:text-6xl"
      >
        Download Playhead
      </h2>
      <ul className="mt-8 divide-y divide-black/15 border-y border-black/15">
        {downloads.map(({ platform, arch, files }) => (
          <li
            key={platform + arch}
            className="flex flex-wrap flex-col items-start gap-x-4 gap-y-1 py-4 min-[375px]:flex-row min-[375px]:items-center min-[375px]:justify-between"
          >
            <h3 className="text-lg font-bold tracking-tight">
              {platform}{" "}
              <span className="ml-1 text-base font-medium text-[var(--website-text-muted)]">
                {arch}
              </span>
            </h3>
            <div className="flex flex-wrap gap-x-5">
              {files.map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  aria-label={`${label} for ${platform} ${arch}`}
                  data-analytics-event="download_button_clicked"
                  data-analytics-placement="footer"
                  data-analytics-target={`${platform}_${arch}_${label}`
                    .toLowerCase()
                    .replaceAll(" ", "_")}
                  className="py-2 font-semibold tracking-tight underline decoration-black/30 underline-offset-4 hover:decoration-current"
                >
                  {label}
                </a>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm font-medium tracking-tight">
        Homebrew on macOS
        <HomebrewCommand />
      </p>
      <p className="mt-4 text-center text-sm font-semibold tracking-tight">
        <a
          href={links.releaseNotes}
          className="underline decoration-black/30 underline-offset-4 hover:decoration-current"
        >
          Release notes
        </a>
      </p>
    </section>
  );
}
