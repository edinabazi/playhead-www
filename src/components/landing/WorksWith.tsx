import { motion, useReducedMotion } from "motion/react";
import { formats, integrations } from "../../content/site";
import { ease, useAnimationProps } from "./motion";

export function WorksWith() {
  const inView = useAnimationProps();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="formats-heading"
      className="flex w-full max-w-[960px] flex-col items-center px-5 py-28 sm:py-40"
    >
      <motion.div
        className="motion-preload flex w-full translate-y-6 flex-col items-center opacity-0"
        {...inView}
        transition={{ duration: prefersReducedMotion ? 0 : 0.9, ease }}
      >
        <h2
          id="formats-heading"
          className="max-w-[720px] text-balance text-center text-5xl font-bold leading-[0.95] tracking-[-0.04em] text-[var(--website-text-primary)] sm:text-[64px]"
        >
          Plays the files you already have.
        </h2>
        <ul className="mt-10 flex max-w-[320px] sm:max-w-[540px] flex-wrap justify-center gap-2 sm:mt-14 sm:gap-3">
          {formats.map((format) => (
            <li
              key={format}
              className="rounded-full bg-[var(--website-ui-primary)] px-3.5 py-2 text-base sm:px-5 sm:py-2.5 font-bold tracking-[-0.03em] text-[var(--website-text-primary-on-dark)] sm:text-xl"
            >
              {format}
            </li>
          ))}
        </ul>
        <div className="mt-14 grid w-full gap-8 sm:mt-20 md:grid-cols-3">
          {integrations.map(({ name, body, Icon }) => (
            <div key={name}>
              <Icon aria-hidden="true" size={32} />
              <h3 className="mt-4 text-2xl font-bold leading-tight tracking-[-0.04em] text-[var(--website-text-primary)]">
                {name}
              </h3>
              <p className="mt-2 text-base font-medium leading-[1.4] tracking-[-0.03em] text-[var(--website-text-muted)]">
                {body}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
