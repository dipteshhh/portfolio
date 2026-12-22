"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import ContactButton from "./ContactButton";

const sections = [
  ["hero", "Home"],
  ["labs", "Technical Labs"],
  ["projects", "Software Projects"],
  ["experience", "Experience"],
  ["credentials", "Credentials & Education"],
  ["research", "Research"],
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [active, setActive] = useState("hero");
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isHome) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      let section = "hero";
      for (const [id] of sections) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= 112) section = id;
      }
      setActive(section);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [isHome]);

  function toggleTheme() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = theme;
    try { localStorage.setItem("portfolio-theme", theme); } catch {}
  }

  function focusSection(id: string) {
    setOpen(false);
    if (!isHome) return;
    requestAnimationFrame(() => {
      const heading = document.getElementById(id)?.querySelector<HTMLElement>("h1, h2");
      heading?.setAttribute("tabindex", "-1");
      heading?.focus({ preventScroll: true });
    });
  }

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        menuButton.current?.focus();
      }
    }}>
      <div className="portfolio-shell nav-inner">
        <Link className="wordmark" href={isHome ? "#hero" : "/#hero"} onClick={() => focusSection("hero")} aria-label="Diptesh Shahi Thakuri, home">DST<span>.</span></Link>
        <nav id="site-navigation" className="nav-links" aria-label="Main navigation" data-open={open}>
          {sections.map(([id, label]) => (
            <Link key={id} href={isHome ? `#${id}` : `/#${id}`} onClick={() => focusSection(id)}
              aria-current={isHome && active === id ? "location" : !isHome && pathname.startsWith("/projects/") && id === "projects" ? "true" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <button type="button" className="icon-button theme-toggle" onClick={toggleTheme} aria-label="Toggle light and dark mode">
            <svg className="moon" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M20.5 15.4A8.7 8.7 0 0 1 8.6 3.5a8.8 8.8 0 1 0 11.9 11.9Z" /></svg>
            <svg className="sun" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="12" cy="12" r="4" /><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2" /></svg>
          </button>
          <ContactButton className="button button-secondary header-contact">Contact</ContactButton>
          <button ref={menuButton} type="button" className="icon-button menu-toggle" aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>
            <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d={open ? "m6 6 12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} /></svg>
          </button>
        </div>
      </div>
    </header>
  );
}
