import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiCommand, FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import profileImage from "../assets/celestin.png";
import { navItems, profile } from "../data";
import { useActiveSection } from "../hooks/useActiveSection";
import { useTheme } from "../context/theme-context";
import { goTo } from "../lib/actions";

const SECTION_IDS = navItems.map((item) => item.id);

export default function Navbar({ onOpenPalette }: { onOpenPalette: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);
  const { theme, toggle } = useTheme();

  const go = (id: string) => {
    setMenuOpen(false);
    goTo(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <nav
        aria-label="Main"
        className="glass mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5"
      >
        <button
          onClick={() => go("hero")}
          className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight"
          aria-label="Back to top"
        >
          <img
            src={profileImage}
            alt=""
            className="h-9 w-9 rounded-full object-cover ring-2 ring-accent/60"
          />
          {profile.firstName}
        </button>

        <ul className="hidden items-center gap-1 md:flex">
          {navItems
            .filter((item) => item.id !== "hero")
            .map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => go(item.id)}
                  aria-current={active === item.id ? "true" : undefined}
                  className={`relative rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors ${
                    active === item.id ? "text-accent" : "text-muted hover:text-fg"
                  }`}
                >
                  {item.label}
                  {active === item.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-xl bg-accent/12"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </button>
              </li>
            ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenPalette}
            className="hidden h-10 items-center gap-2 rounded-xl border border-line px-3 text-sm text-muted transition hover:border-accent hover:text-fg sm:flex"
            aria-label="Open quick search"
          >
            <FiCommand aria-hidden="true" /> Quick search <kbd>Ctrl K</kbd>
          </button>

          <button
            onClick={toggle}
            className="icon-btn"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Light mode" : "Dark mode"}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.18 }}
                className="flex"
              >
                {theme === "dark" ? <FiSun size={18} /> : <FiMoon size={18} />}
              </motion.span>
            </AnimatePresence>
          </button>

          <button
            className="icon-btn md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FiX size={19} /> : <FiMenu size={19} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="glass mx-auto mt-2 max-w-6xl rounded-2xl p-3 md:hidden"
          >
            <ul className="flex flex-col">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => go(item.id)}
                    className={`w-full rounded-xl px-4 py-3 text-left font-semibold ${
                      active === item.id ? "bg-accent/12 text-accent" : "text-fg"
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenPalette();
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-4 py-3 text-left font-semibold text-muted"
                >
                  <FiCommand aria-hidden="true" /> Quick search
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
