import { motion, useReducedMotion } from "motion/react";
import { features } from "../../content/site";
import {
  ease,
  revealAnimate,
  softRevealInitial,
  useAnimationProps,
} from "./motion";

export function FeatureGrid() {
  const inView = useAnimationProps();
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      className="motion-preload grid w-full max-w-240 translate-y-6 grid-cols-2 gap-x-4 gap-y-10 px-5 py-20 opacity-0 sm:grid-cols-4 sm:gap-y-14 sm:py-28"
      {...inView}
      transition={{ duration: prefersReducedMotion ? 0 : 0.9, ease }}
      aria-labelledby="features-heading"
    >
      <h2 id="features-heading" className="sr-only">
        Features
      </h2>
      {features.map(({ title, Icon, iconSrc }, index) => (
        <motion.div
          key={title.join(" ")}
          className="motion-preload flex flex-col items-center gap-3 sm:gap-4 text-center opacity-0"
          initial={prefersReducedMotion ? false : softRevealInitial}
          whileInView={revealAnimate}
          viewport={{ once: true, amount: 0.35 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.78,
            ease,
            delay: Math.min(index * 0.065, 0.34),
          }}
        >
          {iconSrc ? (
            <img src={iconSrc} alt="" aria-hidden="true" className="size-10 lg:size-12" />
          ) : (
            Icon && (
              <Icon
                aria-hidden="true"
                size={48}
                strokeWidth={2.25}
                className="size-10 lg:size-12 text-black"
              />
            )
          )}
          <h3 className="text-xl font-bold leading-[1.02] tracking-[-0.035em] text-black min-[390px]:text-2xl sm:text-xl md:text-2xl lg:text-[28px]">
            {title[0]}
            <br />
            {title[1]}
          </h3>
        </motion.div>
      ))}
    </motion.section>
  );
}
