"use client";

import { Moon, Sun } from "lucide-react";

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Storage can be blocked; the theme still changes for this visit.
  }
}

// CSS picks the icon from the theme, so nothing depends on client state.
export function ThemeToggle() {
  return (
    <button type="button" className="icon-button" onClick={toggleTheme} aria-label="লাইট বা ডার্ক থিম বদলান">
      <Moon className="icon-moon" size={20} aria-hidden="true" />
      <Sun className="icon-sun" size={20} aria-hidden="true" />
    </button>
  );
}
