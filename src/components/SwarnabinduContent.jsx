import { useLanguage } from "../i18n/LanguageContext";

const concerns = ["Frequent coughs and colds", "Poor appetite", "Digestive difficulties", "Slow growth and weight gain", "Frequent tiredness and weakness", "Difficulty concentrating", "Memory and learning concerns", "Recurrent illnesses"];
const concepts = [["Bala", "Physical strength and resilience."], ["Agni", "Digestive and metabolic function."], ["Medha", "Intellectual abilities."], ["Smriti", "Memory and learning."], ["Ojas", "Vitality and overall well-being."]];
const approach = [
  ["Individual Assessment", "Understanding the child's age, growth, appetite, digestion and overall health."],
  ["Personalised Medicine Preparation", "Where appropriate, formulations are personally prepared by Dr. Koti using carefully selected raw materials, following classical Ayurvedic texts."],
  ["Age-Appropriate Care", "Assessing the suitability of Swarnabindu for children up to 16 years, with preparation, dosage and frequency determined individually in consultation with their paediatrician."],
  ["Dietary Guidance", "Recommending balanced nutrition to support healthy growth and development."],
  ["Lifestyle Guidance", "Encouraging healthy sleep patterns, physical activities and daily routines."],
  ["Regular Follow-up", "Monitoring the child's overall health and developmental progress."],
];
const focus = ["Supporting healthy growth and development", "Encouraging healthy appetite and digestion", "Supporting physical strength and overall well-being", "Encouraging healthy memory and learning habits", "Promoting balanced nutrition and healthy routines", "Providing personalised childhood wellness guidance"];

export default function SwarnabinduContent({ onBook }) {
  const { t } = useLanguage();
  const list = (items) => <ul>{items.map((item) => <li key={item}>{t(item)}</li>)}</ul>;
  const labelledList = (items) => <ul>{items.map(([label, text]) => <li key={label} className={label === "Personalised Medicine Preparation" ? "specialty-content__medicine-highlight" : undefined}><strong>{t(label)}:</strong> {t(text)}</li>)}</ul>;
  return (
    <div className="specialty-content">
      <p className="specialty-content__intro">{t("Traditional Ayurvedic Care for Children's Growth and Well-being")}</p>
      <p>{t("Swarnabindu, also known as Swarnaprashana, is a traditional Ayurvedic practice described in classical texts such as the Kashyapa Samhita. It is traditionally associated with nourishment, digestion, physical strength, memory and intellectual development.")}</p>
      <p>{t("At Koti Ayurvedalaya, Swarnabindu consultations are available for children up to 16 years of age, with personalised guidance based on the child's age, body constitution, health condition and developmental requirements.")}</p>
      <section><h2>{t("Common Health Concerns")}</h2>{list(concerns)}</section>
      <section><h2>{t("Ayurvedic Perspective")}</h2><p>{t("Swarnabindu is traditionally associated with the following Ayurvedic concepts:")}</p>{labelledList(concepts)}</section>
      <section>
        <h2>{t("Our Ayurvedic Approach")}</h2>
        <p>{t("With 23 years of experience in Ayurvedic practice, Dr. Manjunath Koti provides personalised guidance based on the child's individual health and developmental requirements, following classical Ayurvedic principles.")}</p>
        {labelledList(approach)}
      </section>
      <section><h2>{t("Our Focus")}</h2>{list(focus)}</section>
      <section className="specialty-content__urgent">
        <h2>{t("When to Seek Medical Attention")}</h2>
        <p>{t("Parents should seek medical attention if their child experiences frequent or severe infections, persistent digestive difficulties, poor appetite, inadequate weight gain or delayed developmental milestones.")}</p>
        <p>{t("Swarnabindu suitability should be assessed individually. Honey-containing preparations must not be administered to infants below 12 months of age. Evidence of Swarnabindu's health benefits remains limited, and it should complement essential paediatric care and routine childhood vaccinations.")}</p>
      </section>
      <section>
        <h2>{t("Book a Consultation")}</h2>
        <p>{t("Nurturing young minds and growing bodies through traditional Ayurvedic wisdom and personalised care.")}</p>
        <p>{t("Consult Dr. Manjunath Koti to understand the suitability of Swarnabindu for your child's individual health requirements.")}</p>
      </section>
      <button type="button" className="btn btn--primary" onClick={onBook}>{t("Book an Appointment")}</button>
    </div>
  );
}
