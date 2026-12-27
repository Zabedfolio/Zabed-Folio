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

  const valid = highlights.filter((h) => typeof h === "string" && h.trim().length > 0);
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
      const isMatch = valid.includes(segment);
      if (isMatch) {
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
  color = "rgba(2, 185, 128, 0.16)",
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
          <span
            key={idx}
            className="relative inline box-decoration-clone px-1 -mx-0.5"
          >
            <motion.span
              aria-hidden="true"
              initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
              animate={active ? { scaleX: 1 } : { scaleX: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      duration,
                      delay,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
              style={{ backgroundColor: color, originX: 0 }}
              className="pointer-events-none absolute inset-x-0 bottom-[1px] top-[2px] -skew-x-6 rounded-[4px]"
            />
            <span className="relative z-10 text-[#1a1a1a] font-medium">
              {seg.text}
            </span>
          </span>
        );
      })}
    </Component>
  );
}
