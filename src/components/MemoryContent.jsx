import { useLanguage } from "../i18n/LanguageContext";

const symptoms = ["Difficulty concentrating on studies", "Frequent forgetfulness", "Short attention span", "Difficulty remembering lessons", "Slow learning and understanding", "Frequent distraction and restlessness", "Mental fatigue during studies", "Difficulty completing schoolwork"];
const causes = ["Nutritional deficiencies", "Inadequate sleep", "Irregular dietary and lifestyle habits", "Excessive screen time interfering with sleep and study", "Academic pressure and emotional stress", "Attention-related difficulties", "Underlying learning or developmental conditions"];
const approach = [
  ["Personalised Assessment", "Understanding the child's memory, concentration, learning patterns and overall health."],
  ["Personalised Medicine Preparation", "Where appropriate, medicines are personally prepared by Dr. Koti using carefully selected raw materials, following classical Ayurvedic texts and considering the child's individual requirements in coordination with paediatric care."],
  ["Dietary Guidance", "Age-appropriate nutritional recommendations to support overall health and development."],
  ["Lifestyle Guidance", "Encouraging healthy sleep patterns, structured daily routines and balanced activities."],
  ["Follow-up Care", "Monitoring the child's progress and providing continued guidance, including specialist assessment where necessary."],
];
const focus = ["Supporting memory and concentration", "Encouraging healthy learning abilities", "Supporting cognitive development", "Promoting mental and emotional well-being", "Encouraging healthy dietary and lifestyle habits", "Supporting confidence in everyday learning"];

export default function MemoryContent({ onBook }) {
  const { t } = useLanguage();
  const list = (items) => <ul>{items.map((item) => <li key={item}>{t(item)}</li>)}</ul>;
  return (
    <div className="specialty-content">
      <p className="specialty-content__intro">{t("Personalised Ayurvedic Care for Children's Memory and Concentration")}</p>
      <p>{t("Difficulty with memory, concentration and learning can affect a child's academic performance, confidence and everyday activities. While every child has a different learning pace, persistent difficulties in attention, understanding and remembering information require proper assessment and individual attention.")}</p>
      <p>{t("At Koti Ayurvedalaya, the approach focuses on understanding the child's health history, body constitution, dietary habits, sleep patterns and learning concerns to provide personalised Ayurvedic supportive care.")}</p>
      <section><h2>{t("Common Symptoms")}</h2>{list(symptoms)}</section>
      <section><h2>{t("Possible Causes and Contributing Factors")}</h2>{list(causes)}</section>
      <section>
        <h2>{t("Our Ayurvedic Approach")}</h2>
        <p>{t("With 23 years of experience in Ayurvedic practice, Dr. Manjunath Koti provides individualised care based on the child's age, medical history, body constitution and specific learning concerns.")}</p>
        <p>{t("His approach includes:")}</p>
        <ul>{approach.map(([label, text]) => <li key={label} className={label === "Personalised Medicine Preparation" ? "specialty-content__medicine-highlight" : undefined}><strong>{t(label)}:</strong> {t(text)}</li>)}</ul>
      </section>
      <section><h2>{t("Our Focus")}</h2>{list(focus)}</section>
      <section className="specialty-content__urgent">
        <h2>{t("When to Seek Medical Attention")}</h2>
        <p>{t("Parents should seek medical attention if their child experiences persistent memory difficulties, significant problems with concentration, difficulty understanding age-appropriate lessons, sudden behavioural changes or a noticeable decline in academic performance.")}</p>
        <p>{t("Early assessment helps identify underlying concerns and determine the appropriate care and guidance required to support the child's learning and overall development.")}</p>
      </section>
      <section>
        <h2>{t("Book a Consultation")}</h2>
        <p>{t("Nurturing young minds with personalised care and Ayurvedic wisdom.")}</p>
        <p>{t("Consult Dr. Manjunath Koti for personalised guidance on your child's memory, concentration and learning concerns.")}</p>
      </section>
      <button type="button" className="btn btn--primary" onClick={onBook}>{t("Book an Appointment")}</button>
    </div>
  );
}
