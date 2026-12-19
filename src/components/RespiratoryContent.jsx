import { useLanguage } from "../i18n/LanguageContext";

const symptoms = ["Frequent coughs and colds", "Repeated chest infections", "Persistent nasal congestion", "Recurrent throat infections", "Wheezing or noisy breathing", "Disturbed sleep due to coughing", "Frequent illness affecting school attendance", "Repeated hospital admissions due to respiratory infections"];
const causes = ["Frequent exposure to viral and bacterial infections", "Developing immune system", "Dust, pollution and environmental allergens", "Exposure to tobacco smoke", "Underlying respiratory conditions, such as asthma", "In some cases, underlying immune system disorders"];
const approach = [
  ["Personalised Assessment", "Understanding the frequency, severity and history of respiratory infections."],
  ["Personalised Medicine Preparation", "Where appropriate, medicines are personally prepared by Dr. Koti using selected raw materials and formulations guided by classical Ayurvedic texts."],
  ["Dietary Guidance", "Age-appropriate nutritional recommendations."],
  ["Lifestyle Guidance", "Healthy daily routines, adequate sleep and environmental precautions."],
  ["Follow-up Care", "Monitoring the child's progress and recommending further medical evaluation when necessary."],
];
const focus = ["Supporting respiratory health", "Supporting overall well-being", "Encouraging healthy dietary and lifestyle habits", "Helping children maintain their everyday activities"];

export default function RespiratoryContent({ onBook }) {
  const { t } = useLanguage();
  const list = (items) => <ul>{items.map((item) => <li key={item}>{t(item)}</li>)}</ul>;
  return (
    <div className="specialty-content">
      <p className="specialty-content__intro">{t("Personalised Ayurvedic Care for Children's Respiratory Health")}</p>
      <p>{t("Frequent coughs, colds and chest infections can affect a child's daily activities, sleep, appetite and overall well-being. While occasional respiratory infections are common during childhood, repeated, severe or prolonged infections require proper medical evaluation and individual attention.")}</p>
      <p>{t("At Koti Ayurvedalaya, the approach focuses on understanding the child's health history, body constitution, dietary habits and respiratory concerns to provide personalised supportive care.")}</p>
      <section><h2>{t("Common Symptoms")}</h2>{list(symptoms)}</section>
      <section><h2>{t("Possible Causes and Contributing Factors")}</h2>{list(causes)}</section>
      <section>
        <h2>{t("Our Ayurvedic Approach")}</h2>
        <p>{t("With 23 years of experience in Ayurvedic practice, Dr. Manjunath Koti provides individualised care based on the child's age, medical history, body constitution and specific health needs.")}</p>
        <p>{t("His approach includes:")}</p>
        <ul>{approach.map(([label, text]) => <li key={label} className={label === "Personalised Medicine Preparation" ? "specialty-content__medicine-highlight" : undefined}><strong>{t(label)}:</strong> {t(text)}</li>)}</ul>
      </section>
      <section><h2>{t("Our Focus")}</h2>{list(focus)}</section>
      <section className="specialty-content__urgent">
        <h2>{t("When to Seek Immediate Medical Attention")}</h2>
        <p>{t("Children experiencing difficulty breathing, unusually rapid breathing, bluish lips or severe weakness should receive immediate medical attention. Ayurvedic supportive care should not replace necessary paediatric treatment or prescribed medicines.")}</p>
      </section>
      <button type="button" className="btn btn--primary" onClick={onBook}>{t("Book a Consultation")}</button>
    </div>
  );
}
