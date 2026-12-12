import { useLanguage } from "../i18n/LanguageContext";
import logoLight from "../assets/koti-ayurvedalaya-logo.png";
import { CallLink, MapsLink, WhatsAppLink } from "./ContactLinks";
import { CLINIC } from "../config/clinic";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <img className="footer__logo" src={logoLight} alt={t("Koti Ayurvedalaya")} width="2172" height="724" />
          <p>{t("Ayurvedic clinic with an associated laboratory, led by Dr Manjunath Koti. Caring for families for 23 years.")}</p>
        </div>
        <div>
          <h3>{t("Quick links")}</h3>
          <ul>
            <li><a href="#about">{t("About the Doctor")}</a></li>
            <li><a href="#services">{t("Services")}</a></li>
            <li><a href="#approach">{t("Our Approach")}</a></li>
            <li><a href="#faq">{t("FAQ")}</a></li>
            <li><a href="#visit">{t("Visit Us")}</a></li>
          </ul>
        </div>
        <div>
          <h3>{t("Contact Us")}</h3>
          <ul>
            <li><MapsLink>{t(CLINIC.address)}</MapsLink></li>
            <li><CallLink showNumber>{t("[Phone number]")}</CallLink></li>
            <li><WhatsAppLink>{t("WhatsApp")}</WhatsAppLink></li>
          </ul>
        </div>
      </div>
      <div className="container footer__legal">
        <p>{t("The information on this website is for general awareness and is not a substitute for medical advice. Treatment suitability and results vary for each person and are assessed by the doctor.")}</p>
        <p>© {new Date().getFullYear()}{t(" Koti Ayurvedalaya. All rights reserved.")}</p>
        <p>{t("Powered by")} <a href="https://spitel.com" target="_blank" rel="noopener noreferrer">Spitel Pvt. Ltd.</a></p>
      </div>
    </footer>
  );
}
