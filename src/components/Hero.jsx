import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import AyurvedaArtwork from "./AyurvedaArtwork";
import MantraArtwork from "./MantraArtwork";
import { ArrowRight, PhoneIcon, Icon } from "./Icons";
import { CLINIC } from "../config/clinic";
import { useAppointment } from "./AppointmentContext";
import { CallLink } from "./ContactLinks";

const W = ({ d, children }) => (
  <span className="hero-word" style={{ "--d": d }}>{children}</span>
);

export default function Hero({ ready = true }) {
  const { t } = useLanguage();
  const { open } = useAppointment();
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const transitionTimer = useRef(null);
  const changeSlide = useCallback((next) => {
    if (transitionTimer.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSlide(next);
      return;
    }
    setTransitioning(true);
    transitionTimer.current = setTimeout(() => {
      setSlide(next);
      setTransitioning(false);
      transitionTimer.current = null;
    }, 200);
  }, []);
  useEffect(() => () => clearTimeout(transitionTimer.current), []);
  useEffect(() => {
    if (!ready || paused || interacting || transitioning || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => changeSlide(slide === 0 || slide === 3 ? 1 : slide + 1), 5000);
    return () => clearTimeout(timer);
  }, [ready, paused, interacting, transitioning, slide, changeSlide]);

  const slides = [
    null,
    { image: "hero1.png", label: "CHILDREN'S AYURVEDIC CARE", title: "Gentle care for", accent: "your little ones", description: "From newborns to school-going children, Dr. Manjunath Koti offers personal Ayurvedic care for frequent coughs and colds, low birth weight, growth and development, and memory and learning, along with Swarnabindu. Medicines are personally prepared for each patient.", mobile: "Personal Ayurvedic care for children, from newborns to school-age, with personalised medicine preparation.", tags: ["Respiratory Care", "Low Birth Weight", "Development", "Memory & Learning", "Swarnabindu"], concern: "Recurrent respiratory infections (child)", link: "View Children's Services", filter: "children" },
    { image: "hero2.png", label: "ADULT & WOMEN'S HEALTH", title: "Ayurvedic care for", accent: "every stage of life", description: "Personal, doctor-led care for knee and joint pain, diabetes, thyroid, menstrual health, acne and hair loss, and infertility consultation. Medicines are personally prepared for each patient, with physiotherapy guidance where suitable.", mobile: "Doctor-led Ayurvedic care for joints, diabetes, thyroid, women's health and more.", tags: ["Knee & Joint Pain", "Diabetes", "Thyroid", "Menstrual Health", "Skin & Hair", "Fertility"], concern: "Knee and joint pain", link: "View All Services", filter: "all" },
    { image: "hero3.png", label: "AYURVEDIC CARE", title: "Relief from Knee & Joint Pain", accent: "with Personalised Ayurvedic Care", description: "Holistic, doctor-led treatment to reduce knee and joint pain, improve mobility, and support long-term joint health with Ayurvedic medicines, physiotherapy guidance and suitable exercises.", mobile: "Holistic, doctor-led treatment to reduce knee and joint pain, improve mobility, and support long-term joint health with Ayurvedic medicines, physiotherapy guidance and suitable exercises.", tags: ["Ayurvedic Treatment", "Physiotherapy Guidance", "Personalised Exercises", "Mobility Support"], concern: "Knee and joint pain", link: "View All Services", filter: "all" },
  ];
  const current = slides[slide];

  return (
    <section className={"hero hero--heritage hero--carousel" + (current ? " hero--service-slide" : "") + (slide === 2 ? " hero--adult-slide" : "") + (transitioning ? " is-transitioning" : "")} aria-roledescription="carousel" aria-label={t("Featured care")} onFocus={() => setInteracting(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false); }}>
      {current ? <>
        <div key={current.image} className="hero__slide-image" style={{ backgroundImage: `url("${import.meta.env.BASE_URL}images/${current.image}")` }} aria-hidden="true" />
        <div className="container hero__service-content" key={slide}>
          <p className="hero__eyebrow hero-in" style={{ "--d": ".1s" }}>{t(current.label)}</p>
          <h1 className="hero__title hero-in" style={{ "--d": ".2s" }}>{t(current.title)} <em>{t(current.accent)}</em></h1>
          <p className="lead hero__description--desktop hero-in" style={{ "--d": ".4s" }}>{t(current.description)}</p>
          <p className="lead hero__description--mobile hero-in" style={{ "--d": ".4s" }}>{t(current.mobile)}</p>
          <div className="hero__tags hero-in" style={{ "--d": ".5s" }}>{current.tags.map((tag) => <span key={tag}>{t(tag)}</span>)}</div>
          <div className="hero__actions hero-in" style={{ "--d": ".6s" }}>
            <button type="button" className="btn btn--primary btn--lg" onClick={() => open(current.concern)}><span>{t("Book a Consultation")}</span><ArrowRight /></button>
            <a className="btn btn--ghost btn--lg" href="#services" onClick={() => window.dispatchEvent(new CustomEvent("hero-services", { detail: current.filter }))}><span>{t(current.link)}</span></a>
          </div>
          <p className="hero__trust hero-in" style={{ "--d": ".7s" }}>{t("23 Years of Trusted Care")}</p>
        </div>
      </> : <>
      <img
        className="hero__vishnu-bg"
        src={`${import.meta.env.BASE_URL}images/hero-vishnu.png`}
        alt=""
        aria-hidden="true"
        width="1024"
        height="1535"
        decoding="async"
      />
      <AyurvedaArtwork kind="lotus" className="hero-art hero-art--c" data-speed="-0.45" />
      <div className="hero__leaves hero__leaves--left" aria-hidden="true"><span /><span /><span /></div>
      <div className="hero__leaves hero__leaves--right" aria-hidden="true"><span /><span /><span /></div>

      <div className="container hero__grid">
        <div className="hero__copy">
          <h1 className="hero__title">
            <span className="line">
              <W d=".2s">{t("Rooted in")}</W>
            </span>
            <span className="line">
              <W d=".36s">{t("tradition,")}</W>
            </span>
            <span className="line">
              <W d=".44s">{t("caring for")}</W>
            </span>
            <span className="line line--accent">
              <em className="hero-word hero__accent" style={{ "--d": ".6s" }}>{t("every age.")}<svg className="scribble" viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M4 14 C60 4 140 2 296 10" />
                </svg>
              </em>
            </span>
          </h1>
          <div className="hero__principle hero-in" style={{ "--d": ".65s" }}>
            <span className="hero__principle-label">{t("THE PRINCIPLE OF PERSONALIZED CARE")}</span>
            <p className="hero__principle-phrase" lang="sa-Latn">"Purusham Purusham Parikshayet"</p>
            <span className="hero__principle-divider" aria-hidden="true" />
          </div>
          <p className="lead hero-in" style={{ "--d": ".75s" }}>{t("With 23 years of clinical experience and expertise in Ayurvedic medicine preparation, Dr. Manjunath Koti personally formulates and prepares medicines using carefully selected raw materials. Guided by classical Ayurvedic texts, each formulation is tailored to the individual health needs of every patient.")}</p>
          <div className="hero__actions hero-in" style={{ "--d": ".9s" }}>
            <button type="button" className="btn btn--primary btn--lg" onClick={() => open()}>
              <span>{t("Book an Appointment")}</span>
              <ArrowRight />
            </button>
            <CallLink className="btn btn--ghost btn--lg">
              <PhoneIcon />
              <span>{t("Call the Clinic")}</span>
            </CallLink>
          </div>
        </div>

        <div className="hero__visual hero-in" style={{ "--d": ".4s" }}>
          <MantraArtwork />
        </div>
      </div>

      </>}
      <div className="hero__social" aria-label="Social media">
        <a href={CLINIC.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Icon><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" /></Icon></a>
        {CLINIC.facebook ? <a href={CLINIC.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Icon d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" /></a> : <span aria-label="Facebook link not available"><Icon d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" /></span>}
        {CLINIC.twitter ? <a href={CLINIC.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter"><Icon d="M22 5.9a8 8 0 0 1-2.4.7 4.2 4.2 0 0 0 1.8-2.3 8.4 8.4 0 0 1-2.7 1 4.2 4.2 0 0 0-7.2 3.8A12 12 0 0 1 3 4.8a4.2 4.2 0 0 0 1.3 5.6 4.2 4.2 0 0 1-1.9-.5c0 2 1.4 3.7 3.4 4.1a4.2 4.2 0 0 1-1.9.1 4.2 4.2 0 0 0 3.9 2.9A8.5 8.5 0 0 1 2 18.7a12 12 0 0 0 18.4-10.1v-.5A8.6 8.6 0 0 0 22 5.9z" /></a> : <span aria-label="Twitter link not available"><Icon d="M22 5.9a8 8 0 0 1-2.4.7 4.2 4.2 0 0 0 1.8-2.3 8.4 8.4 0 0 1-2.7 1 4.2 4.2 0 0 0-7.2 3.8A12 12 0 0 1 3 4.8a4.2 4.2 0 0 0 1.3 5.6 4.2 4.2 0 0 1-1.9-.5c0 2 1.4 3.7 3.4 4.1a4.2 4.2 0 0 1-1.9.1 4.2 4.2 0 0 0 3.9 2.9A8.5 8.5 0 0 1 2 18.7a12 12 0 0 0 18.4-10.1v-.5A8.6 8.6 0 0 0 22 5.9z" /></span>}
      </div>
      <div className="hero__controls" aria-label={t("Choose a slide")}>
        {slides.map((_, index) => index === 0 && slide !== 0 ? null : <button type="button" key={index} className={slide === index ? "is-active" : ""} onClick={() => { if (index !== slide) changeSlide(index); }} aria-label={`${t("Slide")} ${index + 1}`} aria-current={slide === index ? "true" : undefined} />)}
        <button type="button" className="hero__pause" onClick={() => setPaused((value) => !value)} aria-label={t(paused ? "Play slides" : "Pause slides")}>{paused ? <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 2.5v11L13 8z" /></svg> : <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 3h3v10H4zM9 3h3v10H9z" /></svg>}</button>
      </div>
    </section>
  );
}
