import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CLINIC } from "./config/clinic";
import { reduceMotion } from "./hooks/useMedia";
import { AppointmentContext } from "./components/AppointmentContext";
import Splash from "./components/Splash";
import ProgressBar from "./components/ProgressBar";
import Notice from "./components/Notice";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import About from "./components/About";
import Doshas from "./components/Doshas";
import Services from "./components/Services";
import Approach from "./components/Approach";
import OnlineConsultation from "./components/OnlineConsultation";
import Learn from "./components/Learn";
import FAQ from "./components/FAQ";
import Visit from "./components/Visit";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import Floating from "./components/Floating";
import AppointmentModal from "./components/AppointmentModal";
import SpecialtyPage from "./components/SpecialtyPage";
import { SERVICES } from "./data/services";

const APPOINTMENT_SESSION_KEY = "koti_appointment_seen";

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash);
  const specialtyId = hash.startsWith("#/specialities/") ? hash.slice("#/specialities/".length) : null;
  const specialty = SERVICES.find((service) => service.id === specialtyId);
  const [splashHidden, setSplashHidden] = useState(false);
  const [splashGone, setSplashGone] = useState(false);
  const [modal, setModal] = useState({ open: false, closing: false, concern: "" });
  const popupTimer = useRef(null);
  const appointmentSeen = useRef(false);
  const lastFocus = useRef(null);

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    if (specialtyId) window.scrollTo(0, 0);
    else if (hash && hash !== "#top") {
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    } else if (hash === "#top") window.scrollTo(0, 0);
  }, [hash, specialtyId]);

  /* ---------- Appointment modal ---------- */
  const open = useCallback((concern, consultationType) => {
    clearTimeout(popupTimer.current);
    appointmentSeen.current = true;
    try { sessionStorage.setItem(APPOINTMENT_SESSION_KEY, "1"); } catch { /* Storage may be unavailable. */ }
    setModal((m) => {
      if (m.open) return { ...m, concern: concern || m.concern };
      lastFocus.current = document.activeElement;
      return { open: true, closing: false, concern: concern || "", consultationType: consultationType || "" };
    });
  }, []);

  const close = useCallback(() => {
    setModal((m) => (m.open && !m.closing ? { ...m, closing: true } : m));
  }, []);

  useEffect(() => {
    if (!modal.closing) return;
    const t = setTimeout(() => {
      setModal({ open: false, closing: false, concern: "" });
      if (lastFocus.current && lastFocus.current.focus) lastFocus.current.focus({ preventScroll: true });
    }, reduceMotion ? 0 : 330);
    return () => clearTimeout(t);
  }, [modal.closing]);

  useEffect(() => {
    document.body.classList.toggle("modal-open", modal.open || modal.closing);
  }, [modal.open, modal.closing]);

  /* Show the automatic popup at most once per browsing session. */
  useEffect(() => {
    try { appointmentSeen.current = sessionStorage.getItem(APPOINTMENT_SESSION_KEY) === "1"; } catch { /* Use the in-memory guard. */ }
    const schedulePopup = () => {
      if (appointmentSeen.current) return;
      popupTimer.current = setTimeout(() => {
        if (!appointmentSeen.current) open();
      }, CLINIC.popupDelayMs);
    };
    if (document.readyState === "complete") schedulePopup();
    else window.addEventListener("load", schedulePopup, { once: true });
    return () => {
      window.removeEventListener("load", schedulePopup);
      clearTimeout(popupTimer.current);
    };
  }, [open]);

  /* ---------- Splash screen ---------- */
  useEffect(() => {
    let done = false;
    const hide = () => {
      if (done) return;
      done = true;
      setSplashHidden(true);
      document.body.classList.remove("is-loading");
      setTimeout(() => document.body.classList.add("is-ready"), 250);
      setTimeout(() => setSplashGone(true), 1200);
    };
    let loadTimer;
    const onLoad = () => { loadTimer = setTimeout(hide, CLINIC.splashMs); };
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad);
    const safety = setTimeout(hide, CLINIC.splashMs + 2500); // safety net if fonts load slowly
    return () => {
      window.removeEventListener("load", onLoad);
      clearTimeout(safety);
      clearTimeout(loadTimer);
    };
  }, [open]);

  /* ---------- Parallax on [data-speed] elements (desktop, one rAF loop) ---------- */
  useEffect(() => {
    if (reduceMotion) return;
    const els = Array.from(document.querySelectorAll("[data-speed]"));
    let ticking = false;
    const update = () => {
      ticking = false;
      if (window.innerWidth <= 980) { els.forEach((el) => (el.style.translate = "")); return; }
      const vh = window.innerHeight;
      els.forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const raw = (r.top + r.height / 2 - vh / 2) * parseFloat(el.dataset.speed);
        el.style.translate = "0 " + Math.max(-90, Math.min(90, raw)).toFixed(1) + "px";
      });
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const ctx = useMemo(() => ({ open }), [open]);

  return (
    <AppointmentContext.Provider value={ctx}>
      {!splashGone && <Splash hidden={splashHidden} />}
      <ProgressBar />
      <Notice />
      <Header key={specialtyId ? "specialty" : "home"} />
      <main>
        {specialtyId ? <SpecialtyPage service={specialty} /> : <>
        <Hero ready={splashGone} />
        <Stats ready={splashGone} />
        <Services />
        <Doshas />
        <About />
        <Approach />
        <OnlineConsultation />
        <Learn />
        <FAQ />
        <Visit />
        <CTA />
        </>}
      </main>
      <Footer />
      <Floating />
      <AppointmentModal isOpen={modal.open} closing={modal.closing} concern={modal.concern} consultationType={modal.consultationType} onClose={close} />
    </AppointmentContext.Provider>
  );
}
