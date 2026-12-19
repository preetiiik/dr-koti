import { useLanguage } from "../i18n/LanguageContext";

const symptoms = ["Irregular menstrual cycles", "Delayed or missed periods", "Painful menstruation and abdominal cramps", "Excessive or prolonged menstrual bleeding", "Scanty menstrual flow", "Lower back pain during periods", "Abdominal bloating", "Mood swings and irritability", "Fatigue and weakness during menstruation", "Premenstrual discomfort (PMS)"];
const causes = ["Hormonal changes and imbalances", "Polycystic Ovary Syndrome (PCOS)", "Thyroid-related conditions", "Stress and emotional disturbances", "Irregular dietary and lifestyle habits", "Significant changes in body weight", "Inadequate sleep", "Nutritional deficiencies", "Underlying reproductive health conditions"];
const approach = [
  ["Personalised Assessment", "Understanding menstrual cycle patterns, associated symptoms, medical history and possible contributing factors."],
  ["Personalised Medicine Preparation", "Where appropriate, medicines are personally prepared by Dr. Koti using carefully selected raw materials, following classical Ayurvedic texts and customising ingredient proportions according to individual requirements."],
  ["Dietary Guidance", "Recommending balanced nutrition to support menstrual health and overall nourishment."],
  ["Lifestyle Guidance", "Encouraging healthy sleep patterns, suitable physical activity, stress management and regular daily routines."],
  ["Menstrual Health Guidance", "Providing individualised guidance on menstrual hygiene, cycle tracking and managing everyday discomfort."],
  ["Follow-up Care", "Monitoring menstrual patterns and adjusting the care plan according to the patient's individual requirements."],
];
const focus = ["Supporting healthy menstrual cycles", "Helping manage menstrual discomfort", "Supporting reproductive health", "Addressing contributing lifestyle and dietary factors", "Supporting physical and emotional well-being", "Promoting long-term menstrual health"];

export default function MenstrualContent({ onBook }) {
  const { t } = useLanguage();
  const list = (items) => <ul>{items.map((item) => <li key={item}>{t(item)}</li>)}</ul>;
  return (
    <div className="specialty-content">
      <p className="specialty-content__intro">{t("Personalised Ayurvedic Care for Menstrual Health and Well-being")}</p>
      <p>{t("Menstrual health is an important aspect of a woman's overall physical and emotional well-being. Irregular periods, painful menstruation, excessive bleeding and changes in menstrual cycles can affect daily activities, energy levels and quality of life.")}</p>
      <p>{t("At Koti Ayurvedalaya, the approach focuses on understanding each individual's menstrual history, body constitution, dietary habits, lifestyle and underlying health concerns to provide personalised Ayurvedic supportive care.")}</p>
      <section><h2>{t("Common Symptoms")}</h2>{list(symptoms)}</section>
      <section><h2>{t("Possible Causes and Contributing Factors")}</h2>{list(causes)}</section>
      <section>
        <h2>{t("Our Ayurvedic Approach")}</h2>
        <p>{t("With 23 years of experience in Ayurvedic practice, Dr. Manjunath Koti provides individualised care based on the patient's age, menstrual history, body constitution and specific health concerns.")}</p>
        <p>{t("The approach is guided by classical Ayurvedic principles, considering Dosha balance, digestive health and reproductive well-being.")}</p>
        <p>{t("His approach includes:")}</p>
        <ul>{approach.map(([label, text]) => <li key={label} className={label === "Personalised Medicine Preparation" ? "specialty-content__medicine-highlight" : undefined}><strong>{t(label)}:</strong> {t(text)}</li>)}</ul>
      </section>
      <section><h2>{t("Our Focus")}</h2>{list(focus)}</section>
      <section className="specialty-content__urgent">
        <h2>{t("When to Seek Medical Attention")}</h2>
        <p>{t("Medical attention should be sought if you experience frequently irregular or missed periods, severe menstrual pain, excessive or prolonged bleeding, bleeding between periods or significant changes in your regular menstrual cycle.")}</p>
        <p>{t("Seek urgent medical attention for heavy bleeding accompanied by dizziness or fainting, or unusual bleeding and abdominal pain when pregnancy is possible. Early assessment helps identify underlying conditions and determine appropriate care.")}</p>
      </section>
      <section>
        <h2>{t("Book a Consultation")}</h2>
        <p>{t("Understand your menstrual health through personalised care and traditional Ayurvedic wisdom.")}</p>
        <p>{t("Consult Dr. Manjunath Koti for personalised Ayurvedic guidance and supportive care for your menstrual health concerns.")}</p>
      </section>
      <button type="button" className="btn btn--primary" onClick={onBook}>{t("Book an Appointment")}</button>
    </div>
  );
}
