import { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { NAV_ITEMS, PROFILE } from "../../data";
import useTheme from "../../hooks/useTheme";

const ThemeToggle = ({ theme, onToggle }) => {
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      onClick={onToggle}
      className="icon-btn !h-10 !w-10"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
    >
      {isDark ? <FiSun /> : <FiMoon />}
    </button>
  );
};

const Navbar = () => {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  // Frosted background once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in the middle of the screen.
  useEffect(() => {
    const sections = NAV_ITEMS.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Lock page scroll and allow Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const linkClass = (item) =>
    `relative px-1 py-2 capitalize transition-colors ${active === item ? "text-fg" : "text-muted hover:text-fg"}`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled || open
          ? "bg-bg/90 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.25)] backdrop-blur-xl backdrop-saturate-150"
          : "bg-transparent"
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between gap-4 lg:h-20" aria-label="Main">
        <a href="#home" className="text-2xl font-semibold tracking-tight lg:text-[28px]">
          {PROFILE.shortName}
          <span className="text-gradient">.</span>
        </a>

        <ul className="hidden items-center gap-8 text-[15px] md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item}>
              <a href={`#${item}`} className={linkClass(item)} aria-current={active === item ? "true" : undefined}>
                {item}
                <span
                  className={`absolute -bottom-0.5 left-0 h-0.5 rounded-full bg-gradient-brand transition-all duration-300 ${
                    active === item ? "w-full" : "w-0"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <a href="#contact" className="btn-primary hidden !px-5 !py-2.5 text-sm md:inline-flex">
            Let&apos;s talk
          </a>
          <button
            type="button"
            className="-mr-2 grid h-11 w-11 place-items-center rounded-full text-2xl md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <HiX /> : <HiOutlineMenuAlt3 />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`overflow-hidden transition-[max-height] duration-300 md:hidden ${open ? "max-h-[420px]" : "max-h-0"}`}
      >
        <ul className="container-x flex flex-col gap-1 pb-6 pt-2">
          {NAV_ITEMS.map((item) => (
            <li key={item}>
              <a
                href={`#${item}`}
                onClick={() => setOpen(false)}
                className={`block rounded-xl px-4 py-3 text-lg capitalize ${
                  active === item ? "bg-soft text-fg" : "text-muted"
                }`}
              >
                {item}
              </a>
            </li>
          ))}
          <li className="mt-2">
            <a href="#contact" onClick={() => setOpen(false)} className="btn-primary w-full">
              Let&apos;s talk
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
