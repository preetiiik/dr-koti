import { useLanguage } from "../i18n/LanguageContext";

const symptoms = ["Persistent knee and joint pain", "Joint stiffness and swelling", "Difficulty walking or climbing stairs", "Pain while sitting or standing", "Reduced joint flexibility", "Difficulty bending the knees", "Muscle weakness around the joints"];
const causes = ["Age-related degenerative changes", "Osteoarthritis and cartilage wear", "Previous joint injuries", "Muscle and ligament weakness", "Joint inflammation", "Excessive strain on joints"];
const approach = [
  ["Personalised Assessment", "Understanding joint pain, mobility and underlying health concerns."],
  ["Personalised Medicine Preparation", "Personally prepared Ayurvedic medicines, where appropriate, using selected raw materials and formulations guided by classical Ayurvedic texts."],
  ["Physiotherapy Guidance", "Suitable exercises to support joint mobility and muscle strength."],
  ["Dietary and Lifestyle Guidance", "Encouraging healthy habits to support joint health."],
  ["Follow-up Care", "Monitoring progress and adjusting the care plan as required."],
];
const focus = ["Helping manage joint pain and stiffness", "Supporting joint mobility and flexibility", "Maintaining muscle strength", "Supporting comfortable everyday movement", "Promoting long-term joint health"];

export default function KneeContent({ onBook }) {
  const { t } = useLanguage();
  const list = (items) => <ul>{items.map((item) => <li key={item}>{t(item)}</li>)}</ul>;
  return (
    <div className="specialty-content">
      <p className="specialty-content__intro">{t("Personalised Ayurvedic Care for Joint Health and Mobility")}</p>
      <p>{t("Knee and joint pain are common concerns among adults, particularly between the ages of 35 and 75. Age-related degeneration, joint inflammation and injuries can lead to pain, stiffness and reduced mobility.")}</p>
      <p>{t("At Koti Ayurvedalaya, knee and joint pain management is a major area of focus, combining personalised Ayurvedic care with physiotherapy guidance, suitable exercises and lifestyle recommendations.")}</p>
      <p className="specialty-content__highlight">{t("Knee joint pain is treatable, but a 100% permanent cure may not always be possible. As age increases, the body naturally undergoes changes in bone strength, cartilage, ligaments and cellular function (Vaata Vrudhi Lakshanas). Therefore, age-related knee joint conditions require lifelong care and maintenance. With appropriate treatment and guidance, the doctor focuses on managing pain, maintaining joint strength and improving mobility for a better quality of life.")}</p>
      <section><h2>{t("Common Symptoms")}</h2>{list(symptoms)}</section>
      <section><h2>{t("Possible Causes")}</h2>{list(causes)}</section>
      <section>
        <h2>{t("Understanding Age-Related Joint Degeneration")}</h2>
        <img className="specialty-content__illustration" src={`${import.meta.env.BASE_URL}images/${encodeURIComponent("KNEE PAIN GRAPH.png")}`} alt={t("Illustration of knee joint changes and mobility at different ages")} loading="lazy" />
        <p>{t("Knee joint pain is treatable, but a complete and permanent cure may not always be possible in degenerative conditions. As age increases, the body naturally undergoes changes in bone strength, cartilage, muscles, ligaments and cellular repair.")}</p>
        <p>{t("Therefore, age-related joint conditions may require lifelong care and maintenance to support mobility and quality of life.")}</p>
      </section>
      <section>
        <h2>{t("Our Ayurvedic Approach")}</h2>
        <p>{t("With 23 years of experience in Ayurvedic practice, Dr. Manjunath Koti provides personalised care based on the patient's age, joint condition and individual requirements.")}</p>
        <ul>{approach.map(([label, text]) => <li key={label} className={label === "Personalised Medicine Preparation" ? "specialty-content__medicine-highlight" : undefined}><strong>{t(label)}:</strong> {t(text)}</li>)}</ul>
      </section>
      <section><h2>{t("Our Focus")}</h2>{list(focus)}</section>
      <section className="specialty-content__urgent">
        <h2>{t("When to Seek Medical Attention")}</h2>
        <p>{t("Seek medical attention if you experience persistent joint pain, swelling, stiffness or difficulty walking. Sudden severe pain, inability to bear weight or joint swelling accompanied by fever requires urgent medical attention.")}</p>
      </section>
      <section>
        <h2>{t("Book a Consultation")}</h2>
        <p>{t("The focus is not just on pain relief, but on maintaining joint health throughout life.")}</p>
        <p>{t("Consult Dr. Manjunath Koti for personalised Ayurvedic care and physiotherapy guidance.")}</p>
      </section>
      <button type="button" className="btn btn--primary" onClick={onBook}>{t("Book an Appointment")}</button>
    </div>
  );
}
