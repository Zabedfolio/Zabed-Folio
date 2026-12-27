'use client';

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function splitByHighlights(text, highlights) {
  if (!text || !Array.isArray(highlights) || highlights.length === 0) {
    return [{ text, highlighted: false, order: -1 }];
  }

  const valid = highlights.filter(
    (h) => typeof h === "string" && h.trim().length > 0
  );
  if (valid.length === 0) {
    return [{ text, highlighted: false, order: -1 }];
  }

  const pattern = new RegExp(
    `(${[...valid]
      .sort((a, b) => b.length - a.length)
      .map(escapeRegExp)
      .join("|")})`,
    "g"
  );

  let matchIndex = 0;
  return text
    .split(pattern)
    .filter(Boolean)
    .map((segment) => {
      if (valid.includes(segment)) {
        const order = matchIndex;
        matchIndex += 1;
        return { text: segment, highlighted: true, order };
      }
      return { text: segment, highlighted: false, order: -1 };
    });
}

export function HighlightText({
  text,
  highlights = [],
  gradient = "linear-gradient(120deg, rgba(31, 181, 122, 0.28) 0%, rgba(18, 163, 107, 0.22) 100%)",
  className = "",
  as: Component = "span",
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: "some" });
  const prefersReducedMotion = useReducedMotion();

  const segments = splitByHighlights(text, highlights);
  const active = isInView || prefersReducedMotion;

  return (
    <Component ref={ref} className={className}>
      {segments.map((seg, idx) => {
        if (!seg.highlighted) {
          return <span key={idx}>{seg.text}</span>;
        }

        const duration = 0.45;
        const delay = seg.order * 0.42;

        return (
          <motion.span
            key={idx}
            initial={
              prefersReducedMotion
                ? { backgroundSize: "100% 85%" }
                : { backgroundSize: "0% 85%" }
            }
            animate={
              active
                ? { backgroundSize: "100% 85%" }
                : { backgroundSize: "0% 85%" }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : {
                    duration,
                    delay,
                    ease: [0.22, 1, 0.36, 1],
                  }
            }
            style={{
              backgroundImage: gradient,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "left center",
              WebkitBoxDecorationBreak: "clone",
              boxDecorationBreak: "clone",
            }}
            className="inline rounded-[4px] px-1 py-[1px] text-[#1a1a1a]"
          >
            {seg.text}
          </motion.span>
        );
      })}
    </Component>
  );
}
