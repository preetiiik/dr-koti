import { useLanguage } from "../i18n/LanguageContext";
import AyurvedaArtwork from "./AyurvedaArtwork";
import Reveal from "./Reveal";
import { Icon } from "./Icons";

const FEATURES = [
  { title: "Doctor-led care", text: "One-to-one consultations with Dr. Koti.", delay: ".2s",
    icon: <Icon d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"><circle cx="12" cy="7" r="4" /></Icon> },
  { title: "For the whole family", text: "Children, young adults and seniors.", delay: ".28s",
    icon: <Icon d="M3 21v-1a6 6 0 0 1 12 0v1M15 21v-1a4 4 0 0 1 6-3.5"><circle cx="9" cy="7" r="3" /><circle cx="17" cy="9" r="2.5" /></Icon> },
  { title: "Your language", text: "Kannada, Hindi and English.", delay: ".36s",
    icon: <Icon d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /> },
  { title: "Physiotherapy", text: "Guidance and suggested exercises.", delay: ".44s",
    icon: <Icon d="M8 21l3-7 3 3v4M6 12l4-4 4 3 3-1"><circle cx="13" cy="4" r="2" /></Icon> },
];

export default function About() {
  const { t } = useLanguage();
  return (
    <section className="about section" id="about">
      <div className="container about__grid">
        <Reveal variant="left" className="about__media">
          <div className="about__frame" data-speed="0.06" aria-hidden="true" />
          <img
            className="about__img"
            src={`${import.meta.env.BASE_URL}images/doctor-herbal-preparation.png`}
            alt={t("Preparing Ayurvedic herbal remedies with a mortar and pestle")}
            width="941"
            height="1672"
            loading="lazy"
            decoding="async"
          />
          <div className="about__badge">
            <strong>23</strong>
            <span>{t("years of")}<br />{t("practice")}</span>
          </div>
          <AyurvedaArtwork kind="mortar" className="about__art" data-speed="-0.2" />
        </Reveal>
        <div className="about__copy">
          <Reveal as="p" className="eyebrow">{t("Meet the Doctor")}</Reveal>
          <Reveal as="h2" delay=".05s">{t("Dr. Manjunath Koti")}</Reveal>
          <Reveal as="p" className="lead" delay=".1s">{t("For 23 years, Dr. Koti has guided patients through personalised Ayurvedic care, combining years of experience with traditional Ayurvedic wisdom.")}</Reveal>
          <Reveal as="p" delay=".15s">{t("Every consultation begins with understanding the patient's medical history, lifestyle and health concerns. Dr. Koti personally prepares medicines using carefully selected raw materials, following classical Ayurvedic texts and customising ingredient proportions to each patient's needs. His approach also includes dietary advice, lifestyle guidance and physiotherapy exercises where suitable.")}</Reveal>
          <div className="features">
            {FEATURES.map((f) => (
              <Reveal key={f.title} className="feature" delay={f.delay}>
                <span className="feature__icon">{t(f.icon)}</span>
                <div><h3>{t(f.title)}</h3><p>{t(f.text)}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
