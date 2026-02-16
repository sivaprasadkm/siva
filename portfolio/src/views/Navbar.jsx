import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" }
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const sectionIds = links.map((link) => link.href.replace("#", ""));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length === 0) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: [0.2, 0.45, 0.7] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="relative border-b border-white/45 bg-white/72 backdrop-blur-2xl dark:border-slate-800/60 dark:bg-[#08112a]/78">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/35 via-transparent to-blue-100/25 dark:from-slate-900/20 dark:to-indigo-900/15" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-slate-300/80 to-transparent dark:via-slate-600/80" />
        <div className="pointer-events-none absolute left-[18%] top-1/2 hidden h-14 w-96 -translate-y-1/2 rounded-full bg-indigo-300/20 blur-3xl dark:bg-indigo-400/15 md:block" />

      <nav className="relative mx-auto grid h-16 w-full max-w-7xl grid-cols-[1fr_auto_auto] items-center px-4 sm:h-20 sm:px-6 lg:px-8" aria-label="Primary navigation">

        <a className="relative text-2xl font-black tracking-tight text-indigo-700 dark:text-indigo-400 sm:text-4xl" href="#home">
          PORTFOLIO
        </a>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-400 bg-white text-slate-800 shadow-md shadow-slate-900/10 dark:border-slate-600 dark:bg-slate-900/70 dark:text-slate-200 md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          aria-controls="primary-nav-links"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path strokeLinecap="round" d="M4 7h16" />
            <path strokeLinecap="round" d="M4 12h16" />
            <path strokeLinecap="round" d="M4 17h16" />
          </svg>
        </button>

        <div className="hidden justify-self-center md:block">
          <ul className="flex items-center gap-3">
            {links.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");

              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`rounded-lg px-2.5 py-1 text-base font-semibold text-slate-600 dark:text-slate-300 ${
                      isActive ? "bg-white/65 text-slate-900 dark:bg-slate-800/45 dark:text-white" : ""
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="justify-self-end">
          <ThemeToggle />
        </div>

        <ul
          id="primary-nav-links"
          className={`col-span-3 mt-2 ${isMenuOpen ? "flex" : "hidden"} flex-col gap-1 rounded-xl border border-slate-300 bg-white py-3 shadow-lg shadow-slate-900/10 dark:border-slate-700/80 dark:bg-[#08112a]/95 dark:shadow-black/30 md:hidden`}
        >
          {links.map((link) => {
            const isActive = activeSection === link.href.replace("#", "");

            return (
              <li key={`mobile-${link.href}`}>
                <a
                  href={link.href}
                  className={`block rounded-lg px-3 py-2 text-sm font-semibold text-slate-800 dark:text-slate-200 ${
                    isActive ? "bg-slate-200 text-slate-900 dark:bg-slate-800 dark:text-white" : ""
                  }`}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
      </div>
    </header>
  );
}
