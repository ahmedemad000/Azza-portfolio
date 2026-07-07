import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";
import ThemeToggle from "./ThemeToggle"; // Make sure this file exists in the same folder

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream/70 dark:bg-charcoal/80 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
        {/* ===== LOGO - FIXED MISSING "<a" HERE ===== */}
        <a
          href="#hero"
          className={`font-serif text-xl md:text-2xl tracking-wide transition-colors ${
            scrolled ? "text-burgundy dark:text-terracotta-light" : "text-cream"
          }`}
        >
          Azza <span className="text-terracotta">ElRashidy</span>
        </a>

        {/* ===== DESKTOP MENU ===== */}
        <div className="hidden lg:flex items-center gap-7">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`text-sm tracking-wide font-medium transition-colors hover:text-terracotta ${
                scrolled ? "text-charcoal dark:text-cream" : "text-cream"
              }`}
            >
              {link.label}
            </a>
          ))}
          <ThemeToggle scrolled={scrolled} />
        </div>

        {/* ===== MOBILE HAMBURGER ===== */}
        <div className="lg:hidden flex items-center gap-4">
          <ThemeToggle scrolled={scrolled} />
          <button
            onClick={() => setOpen(!open)}
            className={
              scrolled
                ? "text-charcoal dark:text-cream text-2xl"
                : "text-cream text-2xl"
            }
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* ===== MOBILE DROPDOWN MENU ===== */}
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          className="lg:hidden bg-cream/95 dark:bg-charcoal/95 backdrop-blur-md overflow-hidden"
        >
          <div className="flex flex-col items-center gap-6 py-8">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-charcoal dark:text-cream text-lg font-medium"
              >
                {link.label}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}