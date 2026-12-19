import { useLanguage } from "../i18n/LanguageContext";

const signs = ["Difficulty achieving pregnancy", "Irregular or absent menstrual cycles", "Ovulation-related concerns", "Low sperm count or reduced sperm motility", "Hormonal imbalances", "PCOD or PCOS-related fertility concerns", "Difficulty conceiving after a previous pregnancy"];
const causes = ["Hormonal and thyroid disorders", "Ovulation disorders", "Low sperm count or sperm quality concerns", "Blocked fallopian tubes", "Endometriosis", "Age-related fertility changes", "Certain lifestyle and underlying health conditions", "Unexplained fertility concerns"];
const approach = [
  ["Personalised Assessment", "Understanding both partners' medical history, reproductive health and diagnostic reports."],
  ["Personalised Medicine Preparation", "Where appropriate, medicines are personally prepared by Dr. Koti using carefully selected raw materials, following classical Ayurvedic texts and individual health requirements."],
  ["Dietary Guidance", "Recommending balanced nutrition to support overall reproductive health."],
  ["Lifestyle Guidance", "Encouraging healthy routines, adequate sleep and stress management."],
  ["Follow-up Care", "Monitoring progress and recommending further fertility evaluation when required."],
];
const focus = ["Supporting male and female reproductive health", "Encouraging healthy menstrual cycles", "Supporting overall nutritional well-being", "Addressing contributing dietary and lifestyle factors", "Providing compassionate and confidential guidance", "Supporting couples throughout their fertility journey"];

export default function FertilityContent({ onBook }) {
  const { t } = useLanguage();
  const list = (items) => <ul>{items.map((item) => <li key={item}>{t(item)}</li>)}</ul>;
  return (
    <div className="specialty-content">
      <p className="specialty-content__intro">{t("Personalised Ayurvedic Care for Fertility and Reproductive Health")}</p>
      <p>{t("Infertility refers to difficulty achieving pregnancy after 12 months of regular unprotected intercourse. Fertility concerns can arise from male factors, female factors or a combination of both, and may be associated with hormonal, reproductive or underlying health conditions.")}</p>
      <p>{t("At Koti Ayurvedalaya, the focus is on providing private, respectful and personalised Ayurvedic guidance to couples by understanding their individual health history, reproductive concerns and lifestyle.")}</p>
      <section><h2>{t("Common Signs and Concerns")}</h2>{list(signs)}</section>
      <section><h2>{t("Possible Causes and Contributing Factors")}</h2>{list(causes)}</section>
      <section>
        <h2>{t("Our Ayurvedic Approach")}</h2>
        <p>{t("With 23 years of experience in Ayurvedic practice, Dr. Manjunath Koti provides individualised supportive care guided by classical Ayurvedic principles of reproductive health, nourishment and overall well-being.")}</p>
        <ul>{approach.map(([label, text]) => <li key={label} className={label === "Personalised Medicine Preparation" ? "specialty-content__medicine-highlight" : undefined}><strong>{t(label)}:</strong> {t(text)}</li>)}</ul>
      </section>
      <section><h2>{t("Our Focus")}</h2>{list(focus)}</section>
      <section className="specialty-content__urgent">
        <h2>{t("When to Seek Medical Attention")}</h2>
        <p>{t("Couples should seek fertility assessment after 12 months of unsuccessful attempts to conceive, or after six months if the female partner is aged 35 or above. Earlier assessment is recommended for known reproductive health concerns, irregular periods or previous fertility-related conditions.")}</p>
        <p>{t("Timely fertility evaluation of both partners helps identify underlying causes and determine appropriate treatment.")}</p>
      </section>
      <section>
        <h2>{t("Book a Consultation")}</h2>
        <p>{t("Compassionate care and personalised guidance throughout your fertility journey.")}</p>
        <p>{t("Consult Dr. Manjunath Koti for private and respectful Ayurvedic supportive care for fertility-related concerns.")}</p>
      </section>
      <button type="button" className="btn btn--primary" onClick={onBook}>{t("Book an Appointment")}</button>
    </div>
  );
}
