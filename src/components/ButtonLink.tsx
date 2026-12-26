"use client";

import * as m from "framer-motion/m";
import type { ReactNode } from "react";

type Props = {
  href: string;
  variant?: "primary" | "outline";
  className?: string;
  children: ReactNode;
};

export function ButtonLink({ href, variant = "primary", className = "", children }: Props) {
  const external = href.startsWith("http");
  return (
    <m.a
      href={href}
      className={`button button-${variant} ${className}`}
      whileTap={{ scale: 0.97 }}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {children}
    </m.a>
  );
}
