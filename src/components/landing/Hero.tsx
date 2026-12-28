import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { screenshots } from "../../content/site";
import { CtaButtons } from "./CtaButtons";
import { ease } from "./motion";

// Match the sidebar radius plus its inset in the original screenshots.
const frameRadius = 40;

function AppPreview() {
  const [active, setActive] = useState(0);
  const [displayed, setDisplayed] = useState(0);
  const screenshot = screenshots[displayed];
  const reducedMotion = useReducedMotion();

  // Keep the previous frame visible until the requested screenshot is ready.
  useEffect(() => {
    if (active === displayed) return;
    let cancelled = false;
    const image = new Image();
    const next = screenshots[active];
    if ("srcSet" in next) {
      image.sizes = next.sizes;
      image.srcset = next.srcSet;
    }
    image.src = next.src;
    image.decode().then(
      () => {
        if (!cancelled) setDisplayed(active);
      },
      () => {
        if (!cancelled) setActive(displayed);
      },
    );
    return () => {
      cancelled = true;
    };
  }, [active, displayed]);

  return (
    <div
      className="relative isolate flex w-full flex-col items-center overflow-hidden rounded-[28px] bg-[#213541] py-5 sm:rounded-[52px] sm:py-9 lg:rounded-[68px] lg:py-12"
      style={{ cornerShape: "squircle" } as React.CSSProperties}
    >
      <picture>
        <source
          media="(max-width: 639px)"
          type="image/avif"
          srcSet="/assets/playhead-hero-bg-mobile.avif"
        />
        <img
          src="/assets/playhead-hero-bg.png"
          alt=""
          fetchPriority="high"
          className="absolute inset-0 -z-10 size-full object-cover opacity-85"
        />
      </picture>
      <div className="relative flex aspect-[1.45] w-[90%] [container-type:size] items-center justify-center sm:aspect-[1.85] sm:w-[86%]">
        <AnimatePresence initial={false}>
          <motion.img
            key={screenshot.src}
            sizes={"sizes" in screenshot ? screenshot.sizes : undefined}
            srcSet={"srcSet" in screenshot ? screenshot.srcSet : undefined}
            src={screenshot.src}
            alt={screenshot.alt}
            width={screenshot.width}
            height={screenshot.height}
            style={{
              // Fit the frame by aspect ratio, so the size is known before loading.
              width: `min(100cqw, ${(screenshot.width / screenshot.height) * 100}cqh)`,
              borderRadius: `${(frameRadius / screenshot.width) * 100}% / ${(frameRadius / screenshot.height) * 100}%`,
            }}
            fetchPriority="high"
            initial={reducedMotion ? false : { opacity: 0, scale: 0.975, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.985 }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : {
                    duration: 0.36,
                    ease,
                    opacity: { duration: 0.23, ease: "easeInOut" },
                  }
            }
            className="absolute h-auto shadow-[0_20px_64px_#0008] outline-1 -outline-offset-1 outline-white/20"
          />
        </AnimatePresence>
      </div>
      <div
        role="group"
        aria-label="Playhead screenshots"
        className="mt-5 isolate inline-flex max-w-[96%] items-center gap-1 rounded-full bg-black/75 p-1 text-[var(--website-text-primary-on-dark)] shadow-lg backdrop-blur-md sm:mt-8"
      >
        {screenshots.map(({ label, Icon }, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            className="relative cursor-pointer rounded-full px-2.5 py-2.5 text-xs font-semibold tracking-tight transition-colors duration-150 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white aria-pressed:text-[var(--website-ui-primary)] motion-reduce:transition-none min-[390px]:px-3.5 sm:px-5 sm:text-base"
          >
            {active === index && (
              <motion.span
                aria-hidden="true"
                layoutId={reducedMotion ? undefined : "playhead-preview-pill"}
                transition={{ type: "spring", stiffness: 480, damping: 38 }}
                style={{ borderRadius: 999 }}
                className="absolute inset-0 -z-10 bg-[var(--website-text-primary-on-dark)]"
              />
            )}
            <span className="flex items-center gap-2 motion-safe:transition-transform motion-safe:duration-150 motion-safe:active:scale-95">
              <Icon aria-hidden="true" size={17} className="hidden sm:block" />
              {label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="flex w-full max-w-[1320px] flex-col items-center px-5">
      {/* CSS animations, so the hero can appear before React hydrates. */}
      <div className="hero-reveal mb-9 sm:mb-12">
        <a href="/" aria-label="Playhead home" className="block">
          <img
            src="/assets/playhead-logo.svg"
            alt="Playhead"
            width="210"
            height="62"
            className="h-11 w-auto sm:h-[62px]"
          />
        </a>
      </div>

      <div className="hero-reveal mx-auto max-w-5xl text-center [animation-delay:0.1s]">
        <h1 className="text-[10.5vw] font-bold leading-[0.9] tracking-[-0.04em] text-[var(--website-text-primary)] sm:text-6xl lg:text-[64px]">
          Beautiful, local, free
          <br className="hidden sm:inline" />
          <span className="inline sm:hidden">&nbsp;</span>
          waveform music player.
        </h1>
        <p className="mx-auto mt-5 max-w-[640px] text-balance text-base font-medium leading-[1.4] tracking-[-0.03em] text-[var(--website-text-muted)] sm:text-lg">
          Playhead is an open-source music player for macOS, Windows and Linux.
          Play local albums gaplessly, mark cues on the waveform and find the
          next track by key and BPM.
        </p>
      </div>

      <div className="hero-reveal relative z-30 mt-7 flex flex-col items-center [animation-delay:0.18s] max-[600px]:w-full">
        <CtaButtons placement="hero" />
      </div>

      <div className="hero-reveal mt-8 w-full [--reveal-blur:0px] [--reveal-y:32px] [animation-delay:0.24s] sm:mt-12">
        <AppPreview />
      </div>
    </section>
  );
}
