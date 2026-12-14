import { useLanguage } from "../i18n/LanguageContext";
import { useEffect, useState } from "react";
import useReveal from "../hooks/useReveal";
import { reduceMotion } from "../hooks/useMedia";

function CountUp({ end, run, delay = 0 }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (reduceMotion) { setN(end); return; }
    let raf;
    const t0 = performance.now() + delay;
    const step = (t) => {
      const p = Math.max(0, Math.min(1, (t - t0) / 1600));
      setN(Math.round(end * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, end, delay]);
  return <span>{n}</span>;
}

function Stat({ end, plus, word, label, delay, ready }) {
  const { t } = useLanguage();
  const [ref, visible] = useReveal({ enabled: ready });
  return (
    <div ref={ref} className={"stat reveal" + (visible ? " is-visible" : "")} style={{ "--d": delay }}>
      {word ? (
        <strong className="stat__word">{t(word)}</strong>
      ) : (
        <strong><CountUp end={end} run={visible} delay={250 + parseFloat(delay) * 1000} />{plus && "+"}</strong>
      )}
      <span>{t(label)}</span>
    </div>
  );
}

export default function Stats({ ready = true }) {
  const { t } = useLanguage();
  return (
    <section id="clinic-stats" className="stats" aria-label={t("Clinic at a glance")}>
      <div className="container stats__grid">
        <Stat end={23} label={t("Years of legacy")} delay="0s" ready={ready} />
        <Stat end={11} plus label={t("Areas of care")} delay=".1s" ready={ready} />
        <Stat end={3} label={t("Languages spoken")} delay=".2s" ready={ready} />
        <Stat word={t("Personalised")} label={t("Medicine preparation")} delay=".3s" ready={ready} />
      </div>
    </section>
  );
}
