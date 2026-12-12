import { useLanguage } from "../i18n/LanguageContext";
import { useEffect, useRef, useState } from "react";
import logo from "../assets/koti-ayurvedalaya-logo.png";
import portraitLogo from "../assets/nav-portrait-logo.png";
import AyurvedaArtwork from "./AyurvedaArtwork";
import LanguageSwitcher from "./LanguageSwitcher";
import { useAppointment } from "./AppointmentContext";

const LINKS = [
  ["about", "About"],
  ["services", "Services"],
  ["approach", "Our Approach"],
  ["faq", "FAQ"],
  ["visit", "Visit Us"],
];

export default function Header() {
  const { t } = useLanguage();
  const { open } = useAppointment();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [current, setCurrent] = useState("");
  const navRef = useRef(null);
  const toggleRef = useRef(null);
  const menuRef = useRef(menuOpen);
  menuRef.current = menuOpen;

  // Keep the sticky header stationary; only change its shadow on scroll.
  useEffect(() => {
    let ticking = false;
    let frame;
    const update = () => {
      const y = window.scrollY;
      setScrolled((wasScrolled) => wasScrolled ? y > 8 : y > 32);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; frame = requestAnimationFrame(update); }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Highlight the nav link of the section in view
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    LINKS.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  // Close mobile menu on outside click / Escape
  useEffect(() => {
    const onClick = (e) => {
      if (menuRef.current && !navRef.current.contains(e.target) && !toggleRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const cls = "header" + (scrolled ? " is-scrolled" : "");

  return (
    <header className={cls}>
      <div className="container header__row">
        <a href="#top" className="brand" aria-label={t("Koti Ayurvedalaya, home")}>
          <img src={logo} alt={t("Koti Ayurvedalaya")} width="2172" height="724" />
        </a>
        <span className="nav__portrait header__mobile-portrait">
          <img src={portraitLogo} alt={t("Portrait with a golden halo")} width="1280" height="1280" />
        </span>
        <nav className={"nav" + (menuOpen ? " is-open" : "")} id="nav" aria-label={t("Main")} ref={navRef}>
          {LINKS.map(([id, label]) => (
            <a key={id} href={"#" + id} className={current === id ? "is-current" : ""} onClick={() => setMenuOpen(false)}>
              {t(label)}
            </a>
          ))}
          <div className="nav__booking">
            <span className="nav__portrait-frame">
              <AyurvedaArtwork kind="lotus" className="nav__lotus" />
              <span className="nav__portrait">
                <img src={portraitLogo} alt={t("Portrait with a golden halo")} width="1280" height="1280" />
              </span>
              <AyurvedaArtwork kind="lotus" className="nav__lotus" />
            </span>
            <button type="button" className="btn btn--primary nav__cta" onClick={() => { setMenuOpen(false); open(); }}>
              <span>{t("Book Appointment")}</span>
            </button>
          </div>
        </nav>
        <div className="header__controls">
        <LanguageSwitcher />
        <button
          type="button"
          className="menu-toggle"
          id="menuToggle"
          ref={toggleRef}
          aria-label={t(menuOpen ? "Close menu" : "Open menu")}
          aria-expanded={menuOpen}
          aria-controls="nav"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span /><span /><span />
        </button>
        </div>
      </div>
    </header>
  );
}
