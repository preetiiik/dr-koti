import { useLanguage } from "../i18n/LanguageContext";
import AyurvedaArtwork from "./AyurvedaArtwork";
import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { ArrowRight } from "./Icons";
import { useAppointment } from "./AppointmentContext";

const STEPS = [
  ["01", "Consultation", "Dr Koti listens to your concerns and reviews your health history."],
  ["02", "Assessment", "Lab tests are suggested where needed, through our associated laboratory."],
  ["03", "Your personal plan", "Medicines prepared in our clinic, plus diet and lifestyle advice."],
  ["04", "Ongoing support", "Follow-up visits and physiotherapy exercises where suitable."],
];

export default function Approach() {
  const { t } = useLanguage();
  const { open } = useAppointment();
  const timeline = useRef(null);
  const fill = useRef(null);
  const stepRefs = useRef([]);
  const [active, setActive] = useState([]);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const vh = window.innerHeight;
      const r = timeline.current.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * 0.6 - r.top) / r.height));
      fill.current.style.transform = "scaleY(" + p + ")";
      const next = stepRefs.current.map((el) => el.getBoundingClientRect().top + 40 < vh * 0.65);
      setActive((prev) => (prev.length === next.length && prev.every((v, i) => v === next[i]) ? prev : next));
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="approach section" id="approach">
      <AyurvedaArtwork kind="oil" className="approach__art approach__art--2" data-speed="0.15" />
      <div className="container approach__grid">
        <div className="approach__intro">
          <Reveal as="p" className="eyebrow eyebrow--light">{t("Our Approach")}</Reveal>
          <Reveal as="h2" delay=".05s">{t("Prepared with care, ")}<em>{t("in our own clinic")}</em></Reveal>
          <Reveal as="p" delay=".1s">{t("Our Ayurvedic medicines are prepared in-house, so we know exactly how each one is made. This hands-on approach helps Dr Koti plan care that suits you.")}</Reveal>
          <Reveal as="button" type="button" className="btn btn--lime btn--lg" delay=".15s" onClick={() => open()}>
            <span>{t("Book a Consultation")}</span>
            <ArrowRight />
          </Reveal>
        </div>
        <ol className="timeline" id="timeline" ref={timeline}>
          <span className="timeline__line" aria-hidden="true"><span ref={fill} /></span>
          {STEPS.map(([n, title, text], i) => (
            <li key={n} className={"tstep" + (active[i] ? " is-active" : "")} ref={(el) => (stepRefs.current[i] = el)}>
              <span className="tstep__dot">{n}</span>
              <div><h3>{t(title)}</h3><p>{t(text)}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
