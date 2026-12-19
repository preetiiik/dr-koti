import { useLanguage } from "../i18n/LanguageContext";

const symptoms = ["Unexplained weight gain or weight loss", "Persistent fatigue and weakness", "Hair loss and dry skin", "Irregular menstrual cycles", "Sensitivity to heat or cold", "Constipation or digestive disturbances", "Mood changes and anxiety", "Irregular heartbeat"];
const causes = ["Autoimmune thyroid conditions", "Genetic and hereditary factors", "Iodine deficiency or excess", "Thyroid gland inflammation", "Thyroid nodules", "Certain medications"];
const approach = [
  ["Personalised Assessment", "Understanding symptoms, thyroid hormone levels and medical history."],
  ["Personalised Medicine Preparation", "Where appropriate, medicines are personally prepared by Dr. Koti using selected raw materials, following classical Ayurvedic texts and individual requirements."],
  ["Dietary Guidance", "Recommending balanced nutrition according to the patient's health condition."],
  ["Lifestyle Guidance", "Encouraging healthy routines, adequate sleep and stress management."],
  ["Follow-up Care", "Monitoring thyroid reports and overall health alongside prescribed treatment."],
];
const focus = ["Supporting metabolic health", "Helping manage thyroid-related symptoms", "Supporting healthy energy levels", "Encouraging balanced dietary and lifestyle habits", "Promoting long-term thyroid health"];

export default function ThyroidContent({ onBook }) {
  const { t } = useLanguage();
  const list = (items) => <ul>{items.map((item) => <li key={item}>{t(item)}</li>)}</ul>;
  return (
    <div className="specialty-content">
      <p className="specialty-content__intro">{t("Personalised Ayurvedic Care for Thyroid Health")}</p>
      <p>{t("The thyroid gland plays an important role in regulating metabolism, energy levels, body temperature and hormonal functions. An underactive or overactive thyroid can affect body weight, energy levels, menstrual health and overall well-being.")}</p>
      <p>{t("At Koti Ayurvedalaya, the focus is on understanding the patient's thyroid condition, body constitution, dietary habits and lifestyle to provide personalised Ayurvedic supportive care.")}</p>
      <section><h2>{t("Common Symptoms")}</h2>{list(symptoms)}</section>
      <section><h2>{t("Possible Causes and Contributing Factors")}</h2>{list(causes)}</section>
      <section>
        <h2>{t("Our Ayurvedic Approach")}</h2>
        <p>{t("With 23 years of experience in Ayurvedic practice, Dr. Manjunath Koti provides personalised care based on the patient's thyroid reports, body constitution and individual health requirements.")}</p>
        <ul>{approach.map(([label, text]) => <li key={label} className={label === "Personalised Medicine Preparation" ? "specialty-content__medicine-highlight" : undefined}><strong>{t(label)}:</strong> {t(text)}</li>)}</ul>
      </section>
      <section><h2>{t("Our Focus")}</h2>{list(focus)}</section>
      <section className="specialty-content__urgent">
        <h2>{t("When to Seek Medical Attention")}</h2>
        <p>{t("Seek medical attention if you experience persistent fatigue, unexplained weight changes, neck swelling, excessive hair loss or irregular heartbeats. Severe breathing difficulties, chest pain or fainting require immediate medical attention.")}</p>
        <p>{t("Regular thyroid monitoring and medical supervision are essential for effective thyroid management.")}</p>
      </section>
      <section>
        <h2>{t("Book a Consultation")}</h2>
        <p>{t("Personalised Ayurvedic care for better thyroid health and overall well-being.")}</p>
        <p>{t("Consult Dr. Manjunath Koti for individualised guidance on thyroid-related concerns.")}</p>
      </section>
      <button type="button" className="btn btn--primary" onClick={onBook}>{t("Book an Appointment")}</button>
    </div>
  );
}
