import { useLanguage } from "../i18n/LanguageContext";
import { useEffect, useRef, useState } from "react";
import logo from "../assets/koti-ayurvedalaya-logo.png";
import LanguageSwitcher from "./LanguageSwitcher";
import { useAppointment } from "./AppointmentContext";
import { SERVICES } from "../data/services";

const LINKS = [
  ["services", "Specialities"],
  ["about", "About"],
  ["approach", "Our Approach"],
  ["faq", "FAQ"],
  ["visit", "Visit Us"],
];

export default function Header() {
  const { t } = useLanguage();
  const { open } = useAppointment();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [specialtiesOpen, setSpecialtiesOpen] = useState(false);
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
      if (!e.target.closest(".nav__specialties")) setSpecialtiesOpen(false);
      if (menuRef.current && !navRef.current.contains(e.target) && !toggleRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const onKey = (e) => { if (e.key === "Escape") { setSpecialtiesOpen(false); setMenuOpen(false); } };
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
        <nav className={"nav" + (menuOpen ? " is-open" : "")} id="nav" aria-label={t("Main")} ref={navRef}>
          {LINKS.map(([id, label]) => id === "services" ? (
            <div className="nav__specialties" key={id} onMouseEnter={() => setSpecialtiesOpen(true)} onMouseLeave={() => setSpecialtiesOpen(false)}>
              <button type="button" className={"nav__specialties-toggle" + (current === id ? " is-current" : "")} aria-expanded={specialtiesOpen} aria-controls="specialties-menu" onClick={() => setSpecialtiesOpen((value) => !value)}>
                {t(label)}
              </button>
              {specialtiesOpen && <div className="nav__specialties-menu" id="specialties-menu">
                <a className="nav__specialties-heading" href="#services" onClick={() => { setSpecialtiesOpen(false); setMenuOpen(false); }}>{t("Our Specialities")}</a>
                {SERVICES.map((service) => <a key={service.id} href={`#/specialities/${service.id}`} onClick={() => { setSpecialtiesOpen(false); setMenuOpen(false); }}>{t(service.title)}</a>)}
              </div>}
            </div>
          ) : (
            <a key={id} href={"#" + id} className={current === id ? "is-current" : ""} onClick={() => setMenuOpen(false)}>
              {t(label)}
            </a>
          ))}
          <div className="nav__booking">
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
