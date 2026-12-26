"use client";

import * as m from "framer-motion/m";

// One full turn that starts and ends at the same angle, so the dot is already
// in its resting place before the script loads or when motion is reduced.
export function OrbitDot() {
  return (
    <m.span
      className="orbit-track"
      initial={{ rotate: -318 }}
      animate={{ rotate: 42 }}
      transition={{ duration: 2.6, ease: [0.45, 0, 0.15, 1], delay: 0.3 }}
      aria-hidden="true"
    >
      <span className="orbit-dot" />
    </m.span>
  );
}
