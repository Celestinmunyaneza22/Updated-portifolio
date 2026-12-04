import { useEffect, useMemo, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiCopy, FiDownload, FiGithub, FiLinkedin, FiMail, FiMoon, FiSearch, FiSun, FiCornerDownRight,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import { navItems, profile } from "../data";
import { useTheme } from "../context/theme-context";
import { copyEmail, goTo } from "../lib/actions";

interface Item {
  id: string;
  label: string;
  hint: string;
  icon: IconType;
  run: () => void | Promise<void>;
  keepOpen?: boolean;
}

export default function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>{open && <Palette onClose={onClose} />}</AnimatePresence>
  );
}

function Palette({ onClose }: { onClose: () => void }) {
  const { theme, toggle } = useTheme();
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const [notice, setNotice] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<Item[]>(() => {
    const open = (url: string) => () => {
      window.open(url, "_blank", "noopener,noreferrer");
    };
    return [
      ...navItems.map((n) => ({
        id: `go-${n.id}`,
        label: n.id === "hero" ? "Go to top" : `Go to ${n.label}`,
        hint: "Navigate",
        icon: FiCornerDownRight,
        run: () => goTo(n.id),
      })),
      {
        id: "theme",
        label: theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
        hint: "Theme",
        icon: theme === "dark" ? FiSun : FiMoon,
        run: toggle,
      },
      { id: "cv", label: "Download CV", hint: "Action", icon: FiDownload, run: () => {
        const a = document.createElement("a");
        a.href = profile.cv;
        a.download = "CelestinCV.pdf";
        a.click();
      } },
      { id: "github", label: "Open GitHub", hint: "Link", icon: FiGithub, run: open(profile.githubUrl) },
      { id: "linkedin", label: "Open LinkedIn", hint: "Link", icon: FiLinkedin, run: open(profile.linkedinUrl) },
      { id: "mail", label: "Send an email", hint: "Link", icon: FiMail, run: () => { window.location.href = `mailto:${profile.email}`; } },
      {
        id: "copy",
        label: "Copy email address",
        hint: "Action",
        icon: FiCopy,
        keepOpen: true,
        run: async () => {
          const ok = await copyEmail();
          setNotice(ok ? "Email address copied." : "Could not copy. Please copy it manually: " + profile.email);
        },
      },
    ];
  }, [theme, toggle]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? items.filter((i) => i.label.toLowerCase().includes(q) || i.hint.toLowerCase().includes(q)) : items;
  }, [items, query]);

  const safeCursor = Math.min(cursor, Math.max(0, results.length - 1));

  useEffect(() => {
    inputRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  const execute = (item: Item | undefined) => {
    if (!item) return;
    void item.run();
    if (!item.keepOpen) onClose();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") onClose();
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((safeCursor + 1) % Math.max(1, results.length));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((safeCursor - 1 + results.length) % Math.max(1, results.length));
    } else if (e.key === "Enter") {
      e.preventDefault();
      execute(results[safeCursor]);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-start justify-center bg-black/40 px-4 pt-[14vh] backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Quick search"
        onKeyDown={onKeyDown}
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-solid shadow-2xl"
        initial={{ opacity: 0, y: -12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -12, scale: 0.98 }}
        transition={{ duration: 0.16 }}
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <FiSearch className="text-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setCursor(0);
              setNotice("");
            }}
            placeholder="Search sections and actions"
            aria-label="Search sections and actions"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            className="w-full bg-transparent py-4 text-base text-fg outline-none placeholder:text-muted"
          />
          <kbd>Esc</kbd>
        </div>

        <ul id="palette-list" role="listbox" className="max-h-80 overflow-y-auto p-2">
          {results.length === 0 && (
            <li className="px-3 py-6 text-center text-sm text-muted">Nothing matches “{query}”. Try “projects” or “theme”.</li>
          )}
          {results.map((item, index) => {
            const Icon = item.icon;
            const selected = index === safeCursor;
            return (
              <li key={item.id} role="option" aria-selected={selected}>
                <button
                  onMouseEnter={() => setCursor(index)}
                  onClick={() => execute(item)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                    selected ? "bg-accent/14 text-fg" : "text-muted"
                  }`}
                >
                  <Icon size={17} className={selected ? "text-accent" : ""} aria-hidden="true" />
                  <span className="flex-1 font-medium">{item.label}</span>
                  <span className="text-xs text-muted">{item.hint}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center justify-between border-t border-line px-4 py-2.5 text-xs text-muted" aria-live="polite">
          <span>{notice || "Use the arrow keys, then press Enter"}</span>
          <span className="hidden sm:inline"><kbd>↑</kbd> <kbd>↓</kbd> <kbd>Enter</kbd></span>
        </div>
      </motion.div>
    </motion.div>
  );
}
