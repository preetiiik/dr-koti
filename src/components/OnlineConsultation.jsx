import { useLanguage } from "../i18n/LanguageContext";
import { useAppointment } from "./AppointmentContext";
import { ArrowRight } from "./Icons";

export default function OnlineConsultation() {
  const { t } = useLanguage();
  const { open } = useAppointment();

  return (
    <section className="online-consultation section" id="online-consultation">
      <div className="container online-consultation__inner">
        <p className="eyebrow online-consultation__label"><svg viewBox="0 0 32 32" aria-hidden="true"><rect x="4" y="4" width="24" height="19" rx="2"/><circle cx="16" cy="11" r="3"/><path d="M10 20v-1a6 6 0 0 1 12 0v1M2 27h28l-2-4H4z"/></svg>{t("Online consultation")}</p>
        <h2>{t("Consult Dr. Koti")} <em>{t("from home")}</em></h2>
        <p>{t("Request an online consultation by sharing your details and health concern. Our team will contact you to confirm the appointment and explain how to connect.")}</p>
        <button type="button" className="btn btn--primary btn--lg" onClick={() => open(undefined, "Online")}>
          <span>{t("Request an online consultation")}</span><ArrowRight />
        </button>
      </div>
    </section>
  );
}
