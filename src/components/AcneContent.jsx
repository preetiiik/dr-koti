import { useLanguage } from "../i18n/LanguageContext";

const symptoms = ["Frequent pimples and acne breakouts", "Blackheads and whiteheads", "Oily skin", "Skin redness and inflammation", "Acne marks and scars", "Excessive hair fall", "Hair thinning and reduced hair density", "Receding hairline", "Dry or itchy scalp", "Dandruff and scalp-related concerns"];
const causes = ["Hormonal changes and imbalances", "Excessive oil production and clogged skin pores", "Nutritional deficiencies", "Stress and inadequate sleep", "Genetic and hereditary factors", "Unsuitable skin and hair care products", "Thyroid-related conditions", "Underlying scalp or skin conditions"];
const approach = [
  ["Personalised Assessment", "Understanding the nature of acne, hair fall, scalp condition and possible contributing factors."],
  ["Personalised Medicine Preparation", "Medicines, where appropriate, are personally prepared by Dr. Koti using carefully selected raw materials, following classical Ayurvedic texts and customising formulations according to individual requirements."],
  ["Dietary Guidance", "Recommending balanced nutrition to support overall skin and hair health."],
  ["Lifestyle Guidance", "Encouraging healthy sleep patterns, stress management and suitable daily routines."],
  ["Skin and Hair Care Guidance", "Recommending appropriate skin hygiene, scalp care and external applications where suitable."],
  ["Follow-up Care", "Monitoring the patient's progress and adjusting the care plan according to individual requirements."],
];
const focus = ["Supporting healthy skin and scalp", "Helping manage acne-related concerns", "Addressing contributing factors associated with excessive hair fall", "Supporting hair and scalp nourishment", "Encouraging healthy dietary and lifestyle habits", "Promoting overall well-being and confidence"];

export default function AcneContent({ onBook }) {
  const { t } = useLanguage();
  const list = (items) => <ul>{items.map((item) => <li key={item}>{t(item)}</li>)}</ul>;
  return (
    <div className="specialty-content">
      <p className="specialty-content__intro">{t("Personalised Ayurvedic Care for Healthy Skin and Hair")}</p>
      <p>{t("Acne and hair loss are common concerns among teenagers and young adults. Hormonal changes, genetic factors, nutritional deficiencies, stress and certain health conditions can contribute to skin breakouts, excessive hair fall and changes in hair density.")}</p>
      <p>{t("At Koti Ayurvedalaya the approach focuses on understanding the individual's health history, body constitution, dietary habits, lifestyle and underlying concerns to provide personalised Ayurvedic supportive care.")}</p>
      <section><h2>{t("Common Symptoms")}</h2>{list(symptoms)}</section>
      <section><h2>{t("Possible Causes and Contributing Factors")}</h2>{list(causes)}</section>
      <section>
        <h2>{t("Our Ayurvedic Approach")}</h2>
        <p>{t("With 23 years of experience in Ayurvedic practice, Dr. Manjunath Koti provides individualised care based on the patient's age, medical history, body constitution, dietary habits and specific skin and hair concerns.")}</p>
        <p>{t("The approach is guided by classical Ayurvedic principles, considering individual Dosha balance, digestive health and tissue nourishment.")}</p>
        <p>{t("His approach includes:")}</p>
        <ul>{approach.map(([label, text]) => <li key={label} className={label === "Personalised Medicine Preparation" ? "specialty-content__medicine-highlight" : undefined}><strong>{t(label)}:</strong> {t(text)}</li>)}</ul>
      </section>
      <section><h2>{t("Our Focus")}</h2>{list(focus)}</section>
      <section className="specialty-content__urgent">
        <h2>{t("When to Seek Medical Attention")}</h2>
        <p>{t("Seek medical attention if you experience persistent or painful acne, severe skin inflammation, increasing acne scars, sudden or excessive hair loss, bald patches or persistent scalp irritation.")}</p>
        <p>{t("Early assessment helps identify the underlying causes and determine appropriate care. Dermatological evaluation may also be necessary, particularly for severe acne or sudden hair loss.")}</p>
      </section>
      <section>
        <h2>{t("Book a Consultation")}</h2>
        <p>{t("Healthy skin and hair begin with understanding your individual health needs.")}</p>
        <p>{t("Consult Dr. Manjunath Koti for personalised Ayurvedic guidance and supportive care for your skin and hair concerns.")}</p>
      </section>
      <button type="button" className="btn btn--primary" onClick={onBook}>{t("Book an Appointment")}</button>
    </div>
  );
}
