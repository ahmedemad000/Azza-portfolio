import { useState, useEffect } from "react";
import { FaSun, FaMoon } from "react-icons/fa";

export default function ThemeToggle({ scrolled }) {
  const [dark, setDark] = useState(() => {
    const stored = localStorage.getItem("theme");
    if (stored) return stored === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <button
      onClick={() => setDark(!dark)}
      aria-label="Toggle dark mode"
      className={`w-9 h-9 flex items-center justify-center rounded-full border transition-colors duration-300 ${
        scrolled
          ? "border-charcoal/20 text-charcoal dark:border-cream/20 dark:text-cream"
          : "border-cream/40 text-cream"
      } hover:border-terracotta hover:text-terracotta`}
    >
      {dark ? <FaSun size={14} /> : <FaMoon size={14} />}
    </button>
  );
}