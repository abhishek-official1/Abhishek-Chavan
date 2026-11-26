"use client";

import { motion, useReducedMotion } from "motion/react";

export function TextReveal({
  children,
  className,
  delay = 0,
}: {
  children: string;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <span className={className}>{children}</span>;
  }

  // Split text on spaces to stagger by word
  const words = children.split(/(\s+)/);

  return (
    <span className={className} style={{ display: "inline-block" }}>
      {words.map((word, i) => {
        // preserve whitespace
        if (word.trim() === "") {
          return <span key={i}>{word}</span>;
        }

        return (
          <span key={i} style={{ display: "inline-block", overflow: "hidden", verticalAlign: "bottom" }}>
            <motion.span
              style={{ display: "inline-block" }}
              initial={{ y: "110%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.8,
                delay: delay + i * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}
