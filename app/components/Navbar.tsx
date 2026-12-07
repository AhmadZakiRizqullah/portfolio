"use client";

import { useState, useEffect, useRef } from "react";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  { label: "Pengalaman", href: "#experience" },
  { label: "Proyek", href: "#projects" },
  { label: "Keahlian", href: "#skills" },
  { label: "Profil", href: "#about" },
  { label: "Tulisan", href: "#blog" },
  { label: "Kontak", href: "#contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 bg-paper border-b border-line">
      <div className="wrap h-16 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="group inline-flex items-center gap-3 min-h-[44px] text-[15px] font-bold tracking-tight"
        >
          <span className="bg-signal text-signal-on font-mono text-[11px] font-semibold px-1.5 py-1 leading-none">
            AZR
          </span>
          <span className="group-hover:underline decoration-signal decoration-2 underline-offset-4">
            Ahmad Zaki
          </span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden md:block">
          <ul className="flex items-center">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex items-center min-h-[44px] px-3 text-sm font-medium text-muted hover:text-ink underline-offset-[6px] decoration-2 decoration-signal hover:underline transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-[2px] border border-line text-ink hover:border-ink active:bg-ink/10 transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="square"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              {menuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h10" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Navigasi seluler"
          className="md:hidden border-t border-line bg-paper"
        >
          <ul className="wrap py-2">
            {navItems.map((item, i) => (
              <li key={item.href} className="border-b border-line last:border-b-0">
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-baseline gap-4 min-h-[52px] py-3 text-lg font-bold hover:text-signal-ink transition-colors"
                >
                  <span className="font-mono text-xs font-normal text-muted w-5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
