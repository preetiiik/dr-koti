import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import AyurvedaArtwork from "./AyurvedaArtwork";
import MantraArtwork from "./MantraArtwork";
import { ArrowRight, PhoneIcon } from "./Icons";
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
    }, 400);
  }, []);
  useEffect(() => () => clearTimeout(transitionTimer.current), []);
  useEffect(() => {
    if (!ready || paused || interacting || transitioning || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => changeSlide((slide + 1) % 3), 10000);
    return () => clearTimeout(timer);
  }, [ready, paused, interacting, transitioning, slide, changeSlide]);

  const slides = [
    null,
    { image: "hero1.png", label: "CHILDREN'S AYURVEDIC CARE", title: "Gentle care for", accent: "your little ones", description: "From newborns to school-going children, Dr. Manjunath Koti offers personal Ayurvedic care for frequent coughs and colds, low birth weight, growth and development, and memory and learning, along with Swarnabindu. Medicines are personally prepared for each patient.", mobile: "Personal Ayurvedic care for children, from newborns to school-age, with personalised medicine preparation.", tags: ["Respiratory Care", "Low Birth Weight", "Development", "Memory & Learning", "Swarnabindu"], concern: "Recurrent respiratory infections (child)", link: "View Children's Services", filter: "children" },
    { image: "hero2.png", label: "ADULT & WOMEN'S HEALTH", title: "Ayurvedic care for", accent: "every stage of life", description: "Personal, doctor-led care for knee and joint pain, diabetes, thyroid, menstrual health, acne and hair loss, and infertility consultation. Medicines are personally prepared for each patient, with physiotherapy guidance where suitable.", mobile: "Doctor-led Ayurvedic care for joints, diabetes, thyroid, women's health and more.", tags: ["Knee & Joint Pain", "Diabetes", "Thyroid", "Menstrual Health", "Skin & Hair", "Fertility"], concern: "Knee and joint pain", link: "View All Services", filter: "all" },
  ];
  const current = slides[slide];

  return (
    <section className={"hero hero--heritage hero--carousel" + (current ? " hero--service-slide" : "") + (slide === 2 ? " hero--adult-slide" : "") + (transitioning ? " is-transitioning" : "")} aria-roledescription="carousel" aria-label={t("Featured care")} onFocus={() => setInteracting(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false); }}>
      {current ? <>
        <div key={current.image} className="hero__slide-image" style={{ backgroundImage: `url("${import.meta.env.BASE_URL}images/${current.image}")` }} aria-hidden="true" />
        <div className="container hero__service-content" key={slide}>
          <p className="hero__eyebrow">{t(current.label)}</p>
          <h1 className="hero__title">{t(current.title)} <em>{t(current.accent)}</em></h1>
          <p className="lead hero__description--desktop">{t(current.description)}</p>
          <p className="lead hero__description--mobile">{t(current.mobile)}</p>
          <div className="hero__tags">{current.tags.map((tag) => <span key={tag}>{t(tag)}</span>)}</div>
          <div className="hero__actions">
            <button type="button" className="btn btn--primary btn--lg" onClick={() => open(current.concern)}><span>{t("Book a Consultation")}</span><ArrowRight /></button>
            <a className="btn btn--ghost btn--lg" href="#services" onClick={() => window.dispatchEvent(new CustomEvent("hero-services", { detail: current.filter }))}><span>{t(current.link)}</span></a>
          </div>
          <p className="hero__trust">{t("23 Years of Trusted Care")}</p>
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
      <div className="hero__controls" aria-label={t("Choose a slide")}>
        {slides.map((_, index) => <button type="button" key={index} className={slide === index ? "is-active" : ""} onClick={() => { if (index !== slide) changeSlide(index); }} aria-label={`${t("Slide")} ${index + 1}`} aria-current={slide === index ? "true" : undefined} />)}
        <button type="button" className="hero__pause" onClick={() => setPaused((value) => !value)} aria-label={t(paused ? "Play slides" : "Pause slides")}>{paused ? <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 2.5v11L13 8z" /></svg> : <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 3h3v10H4zM9 3h3v10H9z" /></svg>}</button>
      </div>
    </section>
  );
}
