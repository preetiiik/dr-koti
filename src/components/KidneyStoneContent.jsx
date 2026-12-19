import { useLanguage } from "../i18n/LanguageContext";

const symptoms = ["Sharp pain in the lower back or abdomen", "Pain spreading towards the groin", "Burning sensation during urination", "Frequent urge to urinate", "Blood in the urine", "Difficulty passing urine", "Cloudy or foul-smelling urine", "Nausea and vomiting", "Pain occurring intermittently"];
const causes = ["Inadequate water intake and dehydration", "Excessive salt consumption", "High concentrations of stone-forming minerals in urine", "Genetic and hereditary factors", "Certain metabolic disorders", "Recurrent urinary tract infections", "Previous history of kidney stones", "Certain dietary habits and medical conditions"];
const approach = [
  ["Personalised Assessment", "Understanding the patient's symptoms, medical history, ultrasound reports, stone size and location."],
  ["Personalised Medicine Preparation", "Where appropriate, medicines are personally prepared by Dr. Koti using carefully selected raw materials, following classical Ayurvedic texts and customising ingredient proportions according to individual requirements."],
  ["Dietary Guidance", "Recommending personalised dietary modifications based on the type of kidney stone and the patient's nutritional needs."],
  ["Hydration Guidance", "Encouraging appropriate water intake according to the patient's kidney function and health condition."],
  ["Lifestyle Guidance", "Encouraging healthy daily routines and suitable physical activity."],
  ["Regular Follow-up", "Monitoring symptoms and reviewing diagnostic reports to assess progress and determine whether further medical intervention is required."],
];
const focus = ["Supporting kidney and urinary tract health", "Helping manage kidney stone-related discomfort", "Encouraging appropriate hydration", "Addressing contributing dietary and lifestyle factors", "Helping reduce the risk of recurrent kidney stones", "Promoting long-term urinary health"];

export default function KidneyStoneContent({ onBook }) {
  const { t } = useLanguage();
  const list = (items) => <ul>{items.map((item) => <li key={item}>{t(item)}</li>)}</ul>;
  return (
    <div className="specialty-content">
      <p className="specialty-content__intro">{t("Personalised Ayurvedic Care for Kidney Stones and Urinary Health")}</p>
      <p>{t("Kidney stones are hard mineral deposits that form within the kidneys when certain substances in the urine become concentrated and crystallise. Depending on their size and location, kidney stones may cause abdominal pain, urinary discomfort and other health concerns.")}</p>
      <p>{t("At Koti Ayurvedalaya, the approach focuses on understanding the patient's health history, kidney stone size and location, body constitution, dietary habits and lifestyle to provide personalised Ayurvedic supportive care.")}</p>
      <section><h2>{t("Common Symptoms")}</h2>{list(symptoms)}</section>
      <section><h2>{t("Possible Causes and Risk Factors")}</h2>{list(causes)}</section>
      <section>
        <h2>{t("Our Ayurvedic Approach")}</h2>
        <p>{t("With 23 years of experience in Ayurvedic practice, Dr. Manjunath Koti provides individualised care based on the patient's medical history, diagnostic reports, stone size, location and specific health requirements.")}</p>
        <p>{t("In Ayurveda, kidney stone-related conditions are traditionally understood under utrashmari with attention given to urinary health, digestive function and Dosha balance.")}</p>
        <p>{t("His approach includes:")}</p>
        <ul>{approach.map(([label, text]) => <li key={label} className={label === "Personalised Medicine Preparation" ? "specialty-content__medicine-highlight" : undefined}><strong>{t(label)}:</strong> {t(text)}</li>)}</ul>
      </section>
      <section><h2>{t("Our Focus")}</h2>{list(focus)}</section>
      <section className="specialty-content__urgent">
        <h2>{t("When to Seek Medical Attention")}</h2>
        <p>{t("Medical attention should be sought if you experience persistent abdominal or lower back pain, painful urination, blood in the urine or recurring urinary discomfort.")}</p>
        <p>{t("Seek immediate medical attention if you experience severe pain, fever, chills, persistent vomiting or an inability to pass urine.")}</p>
        <p>{t("Treatment depends on the stone's size, type and location. Smaller stones may pass naturally, while larger stones or those causing urinary obstruction may require specialised medical intervention.")}</p>
      </section>
      <section>
        <h2>{t("Book a Consultation")}</h2>
        <p>{t("Personalised care for kidney stone concerns and long-term urinary health.")}</p>
        <p>{t("Consult Dr. Manjunath Koti for Ayurvedic guidance based on your individual condition and diagnostic reports.")}</p>
      </section>
      <button type="button" className="btn btn--primary" onClick={onBook}>{t("Book an Appointment")}</button>
    </div>
  );
}
