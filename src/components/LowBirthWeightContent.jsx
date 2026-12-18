import { useLanguage } from "../i18n/LanguageContext";

const concerns = ["Slow weight gain", "Feeding difficulties", "Poor growth and development", "Increased susceptibility to infections", "Difficulty maintaining body temperature", "Digestive concerns", "Delayed developmental milestones"];
const causes = ["Premature birth", "Restricted growth during pregnancy", "Maternal nutritional deficiencies", "Maternal health conditions during pregnancy", "Placental complications", "Multiple pregnancies, such as twins or triplets"];
const approach = [
  ["Individual Assessment", "Understanding birth history, weight, feeding patterns and overall development."],
  ["Nutritional Guidance", "Supporting appropriate infant feeding and maternal nutrition."],
  ["Digestive Health", "Providing age-appropriate guidance based on Ayurvedic principles of digestion and nourishment."],
  ["Growth Monitoring", "Encouraging regular assessment of weight gain and developmental milestones."],
  ["Parental Guidance", "Helping parents understand the baby's daily care requirements."],
  ["Personalised Care", "Tailoring guidance to the baby's individual needs, with medicinal preparations considered in consultation with the treating paediatrician."],
  ["Regular Follow-up", "Providing continued guidance according to the baby's changing developmental needs."],
];
const focus = ["Supporting healthy growth and development", "Encouraging appropriate nutrition", "Supporting healthy weight gain", "Supporting digestive health", "Promoting overall well-being", "Guiding parents throughout the baby's developmental journey"];

export default function LowBirthWeightContent({ onBook }) {
  const { t } = useLanguage();
  const list = (items) => <ul>{items.map((item) => <li key={item}>{t(item)}</li>)}</ul>;
  return (
    <div className="specialty-content">
      <p className="specialty-content__intro">{t("Gentle Care and Guidance for Healthy Growth and Development")}</p>
      <p>{t("Low birth weight refers to babies born weighing less than 2.5 kg. These babies may require additional attention, nutritional support and regular monitoring to support their growth and development.")}</p>
      <p>{t("At Dr. Koti Ayurvedalaya, the focus is on understanding each baby's health condition, birth history, feeding patterns and developmental needs through personalised Ayurvedic guidance alongside essential paediatric care.")}</p>
      <section><h2>{t("Common Health Concerns")}</h2>{list(concerns)}</section>
      <section><h2>{t("Possible Causes")}</h2>{list(causes)}</section>
      <section>
        <h2>{t("Our Ayurvedic Approach")}</h2>
        <p>{t("With 23 years of experience in Ayurvedic practice, Dr. Manjunath Koti focuses on personalised care guided by classical Ayurvedic principles, considering the baby's individual health condition, digestive function, nutritional needs and developmental requirements.")}</p>
        <ul>{approach.map(([label, text]) => <li key={label}><strong>{t(label)}:</strong> {t(text)}</li>)}</ul>
      </section>
      <section><h2>{t("Our Focus")}</h2>{list(focus)}</section>
      <section className="specialty-content__urgent">
        <h2>{t("When to Seek Medical Attention")}</h2>
        <p>{t("Parents should seek medical attention if their baby experiences slow weight gain, feeding difficulties, persistent digestive concerns or delayed developmental milestones.")}</p>
        <p>{t("Immediate medical attention is necessary if the baby refuses feeds, has difficulty breathing, develops a fever, has an unusually low body temperature or appears excessively sleepy or weak.")}</p>
        <p>{t("Regular paediatric check-ups and growth monitoring are essential to identify health concerns early and support the baby's healthy growth and development.")}</p>
      </section>
      <section>
        <h2>{t("Book a Consultation")}</h2>
        <p>{t("Every little beginning deserves special care and attention.")}</p>
        <p>{t("Consult Dr. Manjunath Koti for personalised Ayurvedic guidance and supportive care for your child's growth and development.")}</p>
      </section>
      <button type="button" className="btn btn--primary" onClick={onBook}>{t("Book an Appointment")}</button>
    </div>
  );
}
