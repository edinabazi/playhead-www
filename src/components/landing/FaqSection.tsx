import { motion, useReducedMotion } from "motion/react";
import { useEffect } from "react";
import { faqs } from "../../content/site";
import { ease, revealAnimate, useAnimationProps } from "./motion";

export function FaqSection() {
  const inView = useAnimationProps();
  const prefersReducedMotion = useReducedMotion();

  // Open a linked question on first visit and on subsequent fragment changes.
  useEffect(() => {
    let frame: number;
    function openLinkedQuestion() {
      cancelAnimationFrame(frame);
      const target = document.getElementById(location.hash.slice(1));
      if (
        target instanceof HTMLDetailsElement &&
        target.name === "playhead-faq"
      ) {
        target.open = true;
        // Use the new layout if the viewport changed during navigation.
        frame = requestAnimationFrame(() => target.scrollIntoView());
      }
    }

    openLinkedQuestion();
    window.addEventListener("hashchange", openLinkedQuestion);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", openLinkedQuestion);
    };
  }, []);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="w-full bg-[#1A1A18] px-5 py-16 text-[var(--website-text-primary-on-dark)] sm:py-[92px]"
    >
      <motion.div
        className="motion-preload mx-auto flex w-full max-w-[960px] translate-y-6 flex-col items-center gap-12 opacity-0 sm:gap-[92px]"
        {...inView}
        transition={{ duration: prefersReducedMotion ? 0 : 0.95, ease }}
      >
        <h2
          id="faq-heading"
          className="text-center text-5xl font-bold leading-tight tracking-[-0.04em] sm:text-[64px]"
        >
          FAQs
        </h2>
        <div className="w-full">
          {faqs.map((faq, index) => (
            <motion.details
              key={faq.id}
              id={faq.id}
              name="playhead-faq"
              className="motion-preload group scroll-mt-16 translate-y-[14px] border-b border-[var(--website-text-primary-on-dark)] opacity-0"
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: 18, filter: "blur(7px)" }
              }
              whileInView={revealAnimate}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.68,
                ease,
                delay: Math.min(index * 0.035, 0.28),
              }}
            >
              <summary className="cursor-pointer list-none select-none py-6 sm:py-8 [&::-webkit-details-marker]:hidden">
                <h3 className="flex items-center justify-between gap-6 text-left text-xl font-semibold leading-tight tracking-[-0.04em] sm:text-2xl">
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className="text-3xl font-normal group-open:rotate-45 motion-safe:transition-transform motion-safe:duration-400"
                  >
                    +
                  </span>
                </h3>
              </summary>
              <div className="overflow-hidden">
                <div className="max-w-2xl pb-7 text-base font-medium leading-7 text-[rgba(255,255,234,0.72)] sm:pb-9">
                  <p>{faq.answer}</p>
                  {faq.source && (
                    <a
                      href={faq.source.href}
                      className="mt-2 inline-block underline underline-offset-4"
                    >
                      {faq.source.label}
                    </a>
                  )}
                </div>
              </div>
            </motion.details>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
