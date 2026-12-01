"use client";

import { useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaBars,
  FaTimes,
  FaSun,
  FaMoon,
  FaDesktop,
} from "react-icons/fa";

const links = [
  ["About", "about"],
  ["Experience", "experience"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Credentials", "credentials"],
  ["Contact", "contact"],
];




function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  // Avoid hydration mismatch without setting state inside an effect.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const options = [
    { value: "light", label: "Light mode", icon: FaSun },
    { value: "system", label: "System theme", icon: FaDesktop },
    { value: "dark", label: "Dark mode", icon: FaMoon },
  ];

  return (
    <div
      className="theme-switcher"
      role="group"
      aria-label="Choose color theme"
    >
      {options.map(({ value, label, icon: Icon }) => {
        const active = mounted && theme === value;

        return (
          <button
            key={value}
            type="button"
            onClick={() => setTheme(value)}
            aria-label={label}
            aria-pressed={active}
            title={label}
            disabled={!mounted}
            className={`theme-option ${active ? "active" : ""}`}
          >
            <Icon size={14} />
          </button>
        );
      })}
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav className="site-nav mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-5 py-3 shadow-2xl md:px-7">

        <a
          href="#home"
          aria-label="Workneh Haile home"
          className="focus-ring text-lg font-bold tracking-tight"
        >
          <span className="text-[#8bafff]">W</span>
          H<span className="text-[#7b8799]">.</span>
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {links.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className="nav-link focus-ring text-sm"
            >
              {label}
            </a>
          ))}

          <a href="#contact" className="nav-cta">
            Let Us talk <span aria-hidden>↗</span>
          </a>

          <ThemeSwitcher />
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeSwitcher />

          <button
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="focus-ring rounded-lg p-2 text-xl nav-link"
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="site-menu mx-auto mt-2 max-w-6xl rounded-2xl p-3 shadow-xl backdrop-blur-xl md:hidden"
          >
            {links.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className="mobile-nav-link block rounded-xl px-4 py-3 text-sm"
              >
                {label}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="nav-cta mt-2 block text-center"
            >
              Let Us talk
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}