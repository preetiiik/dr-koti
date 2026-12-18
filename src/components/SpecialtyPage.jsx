import { useLanguage } from "../i18n/LanguageContext";
import { useAppointment } from "./AppointmentContext";
import RespiratoryContent from "./RespiratoryContent";
import LowBirthWeightContent from "./LowBirthWeightContent";
import DevelopmentalContent from "./DevelopmentalContent";
import MemoryContent from "./MemoryContent";
import AcneContent from "./AcneContent";
import MenstrualContent from "./MenstrualContent";
import DiabetesContent from "./DiabetesContent";
import KidneyStoneContent from "./KidneyStoneContent";
import ThyroidContent from "./ThyroidContent";
import FertilityContent from "./FertilityContent";
import SwarnabinduContent from "./SwarnabinduContent";
import KneeContent from "./KneeContent";

export default function SpecialtyPage({ service }) {
  const { t } = useLanguage();
  const { open } = useAppointment();
  return (
    <section className="specialty-page section">
      <div className="container">
        <a className="specialty-page__back" href="#services"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m0 0 6-6m-6 6 6 6" /></svg><span>{t("Back to Specialities")}</span></a>
        <h1>{service?.id === "resp" ? t("Recurrent Respiratory Infections in Children") : service?.id === "dev" ? t("Developmental Delays in Children") : service ? t(service.title) : t("Our Specialities")}</h1>
        {(["resp", "lbw", "dev", "memory", "acne", "menstrual", "diabetes", "kidney-stones", "thyroid", "fertility", "immunity-growth", "knee"].includes(service?.id)) && (
          <div className="specialty-page__layout">
            {service.id === "resp" ? <RespiratoryContent onBook={() => open(service.concern)} /> : service.id === "lbw" ? <LowBirthWeightContent onBook={() => open(service.concern)} /> : service.id === "dev" ? <DevelopmentalContent onBook={() => open(service.concern)} /> : service.id === "memory" ? <MemoryContent onBook={() => open(service.concern)} /> : service.id === "acne" ? <AcneContent onBook={() => open(service.concern)} /> : service.id === "menstrual" ? <MenstrualContent onBook={() => open(service.concern)} /> : service.id === "diabetes" ? <DiabetesContent onBook={() => open(service.concern)} /> : service.id === "kidney-stones" ? <KidneyStoneContent onBook={() => open(service.concern)} /> : service.id === "thyroid" ? <ThyroidContent onBook={() => open(service.concern)} /> : service.id === "fertility" ? <FertilityContent onBook={() => open(service.concern)} /> : service.id === "immunity-growth" ? <SwarnabinduContent onBook={() => open(service.concern)} /> : <KneeContent onBook={() => open(service.concern)} />}
            <div className="specialty-page__image">
              <img src={`${import.meta.env.BASE_URL}images/${encodeURIComponent(service.image)}`} alt={t(service.imageAlt)} width="600" height="400" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
