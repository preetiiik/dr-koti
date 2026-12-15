import { useLanguage } from "../i18n/LanguageContext";
import herbalBackground from "../assets/herbal-apothecary-background.png";
import Reveal from "./Reveal";
import { ArrowRight } from "./Icons";
import { useAppointment } from "./AppointmentContext";

export default function CTA() {
  const { t } = useLanguage();
  const { open } = useAppointment();
  return (
    <section className="cta cta--herbal" style={{ "--cta-background": `url("${herbalBackground}")` }}>
      <Reveal variant="zoom" className="container cta__inner">
        <div className="cta__copy">
          <h2>{t("Take the first step towards ")}<em>{t("better health")}</em></h2>
          <p>{t("Book a consultation with Dr. Manjunath Koti today.")}</p>
          <button type="button" className="btn btn--light btn--lg" onClick={() => open()}>
            <span>{t("Book an Appointment")}</span>
            <ArrowRight />
          </button>
        </div>
      </Reveal>
    </section>
  );
}
