import { app, downloads, links } from "../../content/site";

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
        <code className="rounded-lg bg-black/5 px-3 py-2 text-center text-[11px] min-[390px]:text-xs sm:text-sm select-all">
          {app.homebrew}
        </code>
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
