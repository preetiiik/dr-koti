import { useLanguage } from "../i18n/LanguageContext";
import AyurvedaArtwork from "./AyurvedaArtwork";
import MantraArtwork from "./MantraArtwork";
import { ArrowRight, PhoneIcon } from "./Icons";
import { useAppointment } from "./AppointmentContext";
import { CallLink } from "./ContactLinks";

const W = ({ d, children, accent }) => (
  <span className={"hero-word" + (accent ? " hero__accent" : "")} style={{ "--d": d }}>{children}</span>
);

export default function Hero() {
  const { t } = useLanguage();
  const { open } = useAppointment();

  return (
    <section className="hero hero--heritage">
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
          <p className="lead hero-in" style={{ "--d": ".75s" }}>{t("For 23 years,")} <strong>{t("Dr Manjunath Koti")}</strong> {t("has cared for families with Ayurvedic medicines carefully prepared in our own clinic. Guided by the study of classical Ayurvedic texts, medicines are individually prepared to suit each patient's needs.")}</p>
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

    </section>
  );
}
