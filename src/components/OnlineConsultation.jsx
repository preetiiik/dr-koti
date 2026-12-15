import { useLanguage } from "../i18n/LanguageContext";
import { useAppointment } from "./AppointmentContext";
import { ArrowRight } from "./Icons";
import bambooBackground from "../assets/bamboo-spa-background.png";

export default function OnlineConsultation() {
  const { t } = useLanguage();
  const { open } = useAppointment();

  return (
    <section className="online-consultation section" id="online-consultation" style={{ "--online-background": `url("${bambooBackground}")` }}>
      <div className="container online-consultation__inner">
        <p className="eyebrow">{t("Online consultation")}</p>
        <h2>{t("Consult Dr. Koti from home")}</h2>
        <p>{t("Request an online consultation by sharing your details and health concern. Our team will contact you to confirm the appointment and explain how to connect.")}</p>
        <button type="button" className="btn btn--primary btn--lg" onClick={() => open(undefined, "Online")}>
          <span>{t("Request an online consultation")}</span><ArrowRight />
        </button>
      </div>
    </section>
  );
}
