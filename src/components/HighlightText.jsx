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
  gradient = "linear-gradient(90deg, #1FB57A 0%, #12A36B 100%)",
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

        const duration = 0.48;
        const delay = seg.order * 0.44;

        return (
          <motion.span
            key={idx}
            initial={
              prefersReducedMotion
                ? { backgroundSize: "100% 92%", color: "#ffffff" }
                : { backgroundSize: "0% 92%", color: "#1a1a1a" }
            }
            animate={
              active
                ? { backgroundSize: "100% 92%", color: "#ffffff" }
                : { backgroundSize: "0% 92%", color: "#1a1a1a" }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : {
                    backgroundSize: {
                      duration,
                      delay,
                      ease: [0.22, 1, 0.36, 1],
                    },
                    color: {
                      duration: 0.3,
                      delay: delay + 0.08,
                      ease: "easeOut",
                    },
                  }
            }
            style={{
              backgroundImage: gradient,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "left center",
              WebkitBoxDecorationBreak: "clone",
              boxDecorationBreak: "clone",
            }}
            className="inline rounded-[5px] px-1.5 py-[1px] font-medium"
          >
            {seg.text}
          </motion.span>
        );
      })}
    </Component>
  );
}
