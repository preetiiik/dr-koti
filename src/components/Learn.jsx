import { useLanguage } from "../i18n/LanguageContext";
import Reveal from "./Reveal";
import { Icon } from "./Icons";
import { SocialLink } from "./ContactLinks";
import { CLINIC } from "../config/clinic";

export default function Learn() {
  const { t } = useLanguage();
  return (
    <section className="learn section">
      <div className="container learn__grid">
        <div className="learn__copy">
          <Reveal as="p" className="eyebrow">{t("Learn With Dr. Koti")}</Reveal>
          <Reveal as="h2" delay=".05s">{t("Health tips, ")}<em>{t("straight from the doctor")}</em></Reveal>
          <Reveal as="p" delay=".1s">{t("Dr. Manjunath Koti shares short videos in Kannada, Hindi and English on common health concerns, Ayurvedic care and simple everyday habits. Follow us to watch them.")}</Reveal>
          <Reveal className="social" delay=".15s">
            <SocialLink url={CLINIC.instagram} className="social__link">
              <Icon>
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r=".8" />
              </Icon>{t("Instagram")}</SocialLink>
            <SocialLink url={CLINIC.facebook} className="social__link">
              <Icon d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" />{t("Facebook")}</SocialLink>
          </Reveal>
        </div>
        <Reveal variant="zoom" className="video">
          {/* Replace the contents with a video embed when ready */}
          <div className="video__slot">
            <span className="video__play">
              <Icon><path d="M8 5l11 7-11 7z" fill="currentColor" stroke="none" /></Icon>
            </span>
            <span>{t("Doctor's video goes here")}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
