"use client";

import { motion, useReducedMotion } from "motion/react";

type HeroNameProps = {
  words: string[];
  className?: string;
};

export function HeroName({ words, className }: HeroNameProps) {
  const reduceMotion = useReducedMotion();

  return (
    <h1 className={className} aria-label={words.join(" ")}>
      {words.map((word, i) => (
        <span className="display-line" key={i} aria-hidden="true">
          <motion.span
            className="display-word"
            initial={reduceMotion ? false : { y: "110%" }}
            animate={{ y: 0 }}
            transition={{
              duration: 1,
              delay: 0.15 + i * 0.12,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}
