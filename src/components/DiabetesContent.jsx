import { useLanguage } from "../i18n/LanguageContext";

const symptoms = ["Frequent urination", "Excessive thirst", "Increased hunger", "Persistent fatigue and weakness", "Unexplained weight loss", "Blurred vision", "Slow healing of wounds", "Tingling or numbness in hands and feet", "Recurrent infections"];
const causes = ["Insufficient insulin production", "Insulin resistance", "Genetic and hereditary factors", "Physical inactivity", "Excess abdominal fat", "Unhealthy dietary habits", "Increasing age", "History of gestational diabetes"];
const approach = [
  ["Personalised Assessment", "Understanding blood sugar levels, medical history, dietary habits and associated health concerns."],
  ["Personalised Medicine Preparation", "Where appropriate, medicines are personally prepared by Dr. Koti using carefully selected raw materials, following classical Ayurvedic texts and customising formulations according to individual requirements, alongside prescribed diabetes treatment."],
  ["Dietary Guidance", "Recommending balanced, personalised dietary plans, including suitable millets, whole grains and fibre-rich foods according to individual nutritional requirements."],
  ["Lifestyle Guidance", "Encouraging healthy daily routines, adequate sleep and stress management."],
  ["Physical Activity", "Recommending suitable exercises and regular physical activity according to the patient's health condition."],
  ["Regular Monitoring", "Encouraging blood sugar monitoring, HbA1c testing and regular follow-ups."],
];
const focus = ["Supporting effective blood sugar management", "Encouraging healthy eating habits", "Supporting metabolic health", "Promoting regular physical activity", "Supporting overall energy and well-being", "Reducing risk factors associated with diabetes complications", "Encouraging long-term diabetes management"];

export default function DiabetesContent({ onBook }) {
  const { t } = useLanguage();
  const list = (items) => <ul>{items.map((item) => <li key={item}>{t(item)}</li>)}</ul>;
  return (
    <div className="specialty-content">
      <p className="specialty-content__intro">{t("Personalised Ayurvedic Care for Blood Sugar Management and Healthy Living")}</p>
      <p>{t("Diabetes is a chronic health condition that occurs when the body does not produce sufficient insulin or cannot effectively utilise the insulin it produces, resulting in elevated blood sugar levels. Effective diabetes management requires proper nutrition, regular monitoring, appropriate treatment and consistent lifestyle habits.")}</p>
      <p>{t("At Koti Ayurvedalaya, the approach focuses on understanding the patient's health history, blood sugar levels, body constitution, dietary habits and lifestyle to provide personalised Ayurvedic supportive care.")}</p>
      <section><h2>{t("Common Symptoms")}</h2>{list(symptoms)}<p>{t("Some individuals may have diabetes without noticeable symptoms, making regular blood sugar screening important.")}</p></section>
      <section><h2>{t("Possible Causes and Risk Factors")}</h2>{list(causes)}</section>
      <section>
        <h2>{t("Our Ayurvedic Approach")}</h2>
        <p>{t("With 23 years of experience in Ayurvedic practice, Dr. Manjunath Koti provides individualised care based on the patient's age, medical history, blood sugar levels, body constitution and overall health condition.")}</p>
        <p>{t("In Ayurveda, diabetes-related concerns are traditionally discussed under Prameha and Madhumeha with attention given to digestive function, metabolism, dietary habits and Dosha balance.")}</p>
        <p>{t("His approach includes:")}</p>
        <ul>{approach.map(([label, text]) => <li key={label} className={label === "Personalised Medicine Preparation" ? "specialty-content__medicine-highlight" : undefined}><strong>{t(label)}:</strong> {t(text)}</li>)}</ul>
      </section>
      <section><h2>{t("Our Focus")}</h2>{list(focus)}</section>
      <section className="specialty-content__urgent">
        <h2>{t("When to Seek Medical Attention")}</h2>
        <p>{t("Medical attention should be sought if you experience excessive thirst, frequent urination, unexplained weight loss, persistent fatigue, blurred vision or wounds that do not heal.")}</p>
        <p>{t("Seek immediate medical attention if you experience severe vomiting, breathing difficulties, confusion or loss of consciousness.")}</p>
        <p>{t("Diabetes requires ongoing monitoring and appropriate medical treatment. Ayurvedic supportive care should complement prescribed diabetes treatment, and changes to insulin or other medicines should be made only under medical supervision.")}</p>
      </section>
      <section>
        <h2>{t("Book a Consultation")}</h2>
        <p>{t("Manage your diabetes with personalised care, balanced nutrition and healthier lifestyle habits.")}</p>
        <p>{t("Consult Dr. Manjunath Koti for personalised Ayurvedic guidance and supportive diabetes management.")}</p>
      </section>
      <button type="button" className="btn btn--primary" onClick={onBook}>{t("Book an Appointment")}</button>
    </div>
  );
}
