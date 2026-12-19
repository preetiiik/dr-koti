import { useLanguage } from "../i18n/LanguageContext";

const signs = ["Delayed sitting, crawling or walking", "Delayed speech and language development", "Difficulty with learning and understanding", "Poor attention and concentration", "Difficulty with physical coordination", "Reduced muscle strength", "Difficulty with social interaction", "Delayed age-appropriate developmental milestones"];
const causes = ["Premature birth or low birth weight", "Genetic and neurological conditions", "Nutritional deficiencies", "Complications during pregnancy or birth", "Hearing or vision difficulties", "Underlying developmental conditions"];
const approach = [
  ["Individual Assessment", "Understanding the child's birth history, developmental milestones and health concerns."],
  ["Personalised Medicine Preparation", "Where appropriate, Ayurvedic medicines are personally prepared by Dr. Koti according to the child's individual requirements, in coordination with their paediatric care."],
  ["Nutritional Guidance", "Providing age-appropriate dietary recommendations."],
  ["Physical Development", "Encouraging suitable exercises and physiotherapy where required."],
  ["Mental Development", "Guiding parents on age-appropriate learning activities and healthy daily routines."],
  ["Regular Follow-up", "Monitoring developmental progress and individual care requirements."],
];
const focus = ["Supporting physical growth and development", "Encouraging speech and communication skills", "Supporting learning and cognitive development", "Improving everyday functional abilities", "Promoting overall health and well-being", "Guiding parents throughout their child's developmental journey"];

export default function DevelopmentalContent({ onBook }) {
  const { t } = useLanguage();
  const list = (items) => <ul>{items.map((item) => <li key={item}>{t(item)}</li>)}</ul>;
  return (
    <div className="specialty-content">
      <p className="specialty-content__intro">{t("Personalised Ayurvedic Care for Childhood Growth and Development")}</p>
      <p>{t("Developmental delays occur when a child takes longer than expected to achieve age-appropriate milestones in movement, speech, learning, social interaction or everyday activities. Every child develops at their own pace; however, delays in achieving important milestones require timely assessment and individual attention.")}</p>
      <p>{t("At Koti Ayurvedalaya, the focus is on understanding each child's physical, mental and developmental needs through personalised Ayurvedic guidance and supportive care.")}</p>
      <section><h2>{t("Common Signs and Concerns")}</h2>{list(signs)}</section>
      <section><h2>{t("Possible Causes")}</h2>{list(causes)}</section>
      <section>
        <h2>{t("Our Ayurvedic Approach")}</h2>
        <p>{t("With 23 years of experience in Ayurvedic practice, Dr. Manjunath Koti focuses on understanding the child's overall health, body constitution, nutritional status and individual developmental requirements.")}</p>
        <p>{t("The approach is guided by classical Ayurvedic principles of nourishment, physical strength and overall well-being.")}</p>
        <ul>{approach.map(([label, text]) => <li key={label} className={label === "Personalised Medicine Preparation" ? "specialty-content__medicine-highlight" : undefined}><strong>{t(label)}:</strong> {t(text)}</li>)}</ul>
      </section>
      <section><h2>{t("Our Focus")}</h2>{list(focus)}<p>{t("Early developmental assessment and appropriate interventions, including speech therapy, occupational therapy and physiotherapy where indicated, are important for supporting a child's development.")}</p></section>
      <section className="specialty-content__urgent">
        <h2>{t("When to Seek Medical Attention")}</h2>
        <p>{t("Parents should seek medical attention if their child experiences delays in achieving age-appropriate milestones such as sitting, crawling, walking, speaking or interacting with others. Persistent difficulties with learning, communication, physical coordination or everyday activities also require professional assessment.")}</p>
        <p>{t("Prompt medical attention is particularly important if the child loses previously acquired skills, shows unusual muscle stiffness or weakness, or experiences a sudden change in behaviour or development.")}</p>
        <p>{t("Early assessment and timely intervention help identify underlying concerns and provide appropriate support for the child's overall growth and development.")}</p>
      </section>
      <section>
        <h2>{t("Book a Consultation")}</h2>
        <p>{t("Every child develops at their own pace. The right guidance can make a meaningful difference.")}</p>
        <p>{t("Consult Dr. Manjunath Koti for personalised Ayurvedic guidance and supportive developmental care.")}</p>
      </section>
      <button type="button" className="btn btn--primary" onClick={onBook}>{t("Book an Appointment")}</button>
    </div>
  );
}
