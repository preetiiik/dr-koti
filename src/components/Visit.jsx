import { useLanguage } from "../i18n/LanguageContext";
import Reveal from "./Reveal";
import { PhoneIcon, PinIcon, WhatsAppIcon, Icon } from "./Icons";
import { CallLink, MapsLink, WhatsAppLink } from "./ContactLinks";
import { CLINIC, mapsEmbed } from "../config/clinic";

export default function Visit() {
  const { t } = useLanguage();
  return (
    <section className="visit section" id="visit">
      <div className="container">
        <div className="section__head">
          <Reveal as="p" className="eyebrow">{t("Visit Our New Clinic")}</Reveal>
          <Reveal as="h2" delay=".05s">{t("We have moved ")}<em>{t("closer to you")}</em></Reveal>
          <Reveal as="p" delay=".1s">{t("Our new clinic near Google Road is easier to reach. Please call or WhatsApp us before your visit.")}</Reveal>
        </div>
        <div className="visit__grid">
          <Reveal variant="left" className="visit__card">
            <div className="info">
              <span className="info__icon"><PinIcon /></span>
              <div><h3>{t("Address")}</h3><p>{t(CLINIC.address)}</p></div>
            </div>
            <div className="info">
              <span className="info__icon"><PhoneIcon /></span>
              <div>
                <h3>{t("Phone")}</h3>
                <p><CallLink showNumber>{t("[Phone number]")}</CallLink></p>
              </div>
            </div>
            <div className="info">
              <span className="info__icon">
                <Icon d="M12 7v5l3 2"><circle cx="12" cy="12" r="9" /></Icon>
              </span>
              <div><h3>{t("Clinic hours")}</h3><p>{t(CLINIC.hours)}</p></div>
            </div>
            <div className="visit__actions">
              <MapsLink className="btn btn--primary"><PinIcon /><span>{t("Get Directions")}</span></MapsLink>
              <WhatsAppLink className="btn btn--ghost"><WhatsAppIcon /><span>{t("WhatsApp Us")}</span></WhatsAppLink>
            </div>
          </Reveal>
          <Reveal variant="right" className="map" id="mapBox">
            {mapsEmbed ? (
              <iframe
                title={t("Map to Koti Ayurvedalaya")}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={mapsEmbed}
              />
            ) : (
              <div className="map__placeholder">
                <span className="map__pin"><PinIcon /></span>
                <span>{t("The map appears here once the clinic address is added")}</span>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
