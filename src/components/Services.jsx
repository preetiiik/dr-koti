import { useLanguage } from "../i18n/LanguageContext";
import AyurvedaArtwork from "./AyurvedaArtwork";
import { useLayoutEffect, useRef, useState, useEffect } from "react";
import useReveal from "../hooks/useReveal";
import useTilt from "../hooks/useTilt";
import Reveal from "./Reveal";
import { ArrowRight } from "./Icons";
import { useAppointment } from "./AppointmentContext";
import { SERVICES, TABS } from "../data/services";

function ServiceCard({ s, entering, order }) {
  const { t } = useLanguage();
  const { open } = useAppointment();
  const [revealRef, revealed] = useReveal();
  const tiltRef = useRef(null);
  useTilt(tiltRef);

  const setRefs = (el) => { revealRef.current = el; tiltRef.current = el; };
  const cls = [
    "service reveal",
    s.featured && "service--featured",
    (revealed || entering) && "is-visible",
    entering && "is-entering",
  ].filter(Boolean).join(" ");

  return (
    <article ref={setRefs} className={cls} style={entering ? { animationDelay: order * 0.07 + "s" } : undefined} onClick={(event) => { if (!event.target.closest("a, button")) window.location.hash = `/specialities/${s.id}`; }}>
      <span className={"service__tag" + (s.clay ? " service__tag--clay" : "")}>{t(s.tag)}</span>
      <div className={"service__media" + (s.mediaTheme ? ` service__media--${s.mediaTheme}` : "")}>
        <img
          src={`${import.meta.env.BASE_URL}images/${encodeURIComponent(s.image)}`}
          alt={t(s.imageAlt)}
          style={s.imageFit ? { objectFit: s.imageFit } : undefined}
          loading="lazy"
          decoding="async"
          width="600"
          height="400"
        />
      </div>
      <h3>{t(s.title)}</h3>
      <p>{t(s.text)}</p>
      <a className="service__details" href={`#/specialities/${s.id}`}>{t("View more")}<ArrowRight /></a>
      <button type="button" className="service__cta" onClick={() => open(s.concern)}>{t("Book for this concern")}<ArrowRight />
      </button>
      {s.featured && <AyurvedaArtwork kind="mortar" className="service__art service__art--mortar" />}
    </article>
  );
}

export default function Services() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState("all");
  const [touched, setTouched] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(max-width: 640px)").matches
  );
  const tabRefs = useRef({});
  const sliderRef = useRef(null);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 640px)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const selectFromHero = (event) => { setFilter(event.detail); setTouched(true); setExpanded(false); };
    window.addEventListener("hero-services", selectFromHero);
    return () => window.removeEventListener("hero-services", selectFromHero);
  }, []);

  const moveSlider = () => {
    const tab = tabRefs.current[filter];
    const slider = sliderRef.current;
    if (!tab || !slider) return;
    slider.style.width = tab.offsetWidth + "px";
    slider.style.height = tab.offsetHeight + "px";
    slider.style.transform = "translate(" + tab.offsetLeft + "px," + tab.offsetTop + "px)";
  };

  useLayoutEffect(moveSlider, [filter, t]);
  useEffect(() => {
    window.addEventListener("resize", moveSlider);
    if (document.fonts) document.fonts.ready.then(moveSlider);
    return () => window.removeEventListener("resize", moveSlider);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, t]);

  const filteredServices = SERVICES.filter((s) => filter === "all" || s.group.split(" ").includes(filter));
  const visibleServices = isMobile && !expanded ? filteredServices.slice(0, 3) : filteredServices;

  return (
    <section className="services section" id="services">
      <svg className="wave wave--top" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 40 C240 90 480 0 720 30 C960 60 1200 10 1440 40 V0 H0 Z" />
      </svg>
      <div className="container">
        <div className="section__head">
          <Reveal as="p" className="eyebrow">{t("Our Specialities")}</Reveal>
          <Reveal as="h2" delay=".05s">{t("Ayurvedic care for ")}<em>{t("every stage")}</em>{t(" of life")}</Reveal>
          <Reveal as="p" delay=".1s">{t("Choose an age group to see the areas we care for. Dr. Koti assesses each patient personally before recommending treatment.")}</Reveal>
        </div>

        <Reveal className="tabs" delay=".15s" role="tablist" aria-label={t("Services by age group")}>
          <span className="tabs__slider" ref={sliderRef} aria-hidden="true" />
          {TABS.map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              ref={(el) => (tabRefs.current[id] = el)}
              className={"tab" + (filter === id ? " is-active" : "")}
              aria-selected={filter === id}
              onClick={() => { setFilter(id); setTouched(true); setExpanded(false); }}
            >
              {t(label)}
            </button>
          ))}
        </Reveal>

        <div className="service-grid" id="serviceGrid" role="tabpanel">
          {visibleServices.map((s, order) => (
            <ServiceCard
              key={s.id + ":" + (touched ? filter : "init")}
              s={s}
              entering={touched}
              order={order}
            />
          ))}
        </div>
        {isMobile && !expanded && filteredServices.length > 3 && (
          <div className="services__more">
            <button type="button" className="btn btn--ghost" aria-controls="serviceGrid" onClick={() => setExpanded(true)}>
              {t("View more")} <ArrowRight />
            </button>
          </div>
        )}
        <Reveal as="p" className="note">{t("Every patient is different. Treatment plans and results vary from person to person and are decided by the doctor after consultation.")}</Reveal>
      </div>
      <svg className="wave wave--bottom" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 40 C240 -10 480 80 720 50 C960 20 1200 70 1440 40 V80 H0 Z" />
      </svg>
    </section>
  );
}
