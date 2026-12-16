import { useLanguage } from "../i18n/LanguageContext";
import logoLight from "../assets/koti-ayurvedalaya-logo.png";
import { CallLink, MapsLink, WhatsAppLink } from "./ContactLinks";
import { CLINIC } from "../config/clinic";
import { Icon, PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <a href="#top" aria-label={t("Koti Ayurvedalaya, home")}>
            <img className="footer__logo" src={logoLight} alt={t("Koti Ayurvedalaya")} width="2172" height="724" />
          </a>
          <p>{t("Ayurvedic clinic with an associated laboratory, led by Dr. Manjunath Koti. Caring for families for 23 years.")}</p>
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
            <li><MapsLink className="footer__contact"><PinIcon /><span>{t(CLINIC.address)}</span></MapsLink></li>
            <li className="footer__contact"><PhoneIcon /><CallLink showNumber>{t("[Phone number]")}</CallLink></li>
            <li><a className="footer__contact" href={`mailto:${CLINIC.email}`}><Icon d={["M3 6h18v12H3z", "M3 6l9 7 9-7"]} /><span>{CLINIC.email}</span></a></li>
            <li><WhatsAppLink className="footer__contact"><WhatsAppIcon /><span>{t("WhatsApp")}</span></WhatsAppLink></li>
          </ul>
        </div>
      </div>
      <div className="container footer__legal">
        <p>© {new Date().getFullYear()}{t(" Koti Ayurvedalaya. All Rights Reserved.")}</p>
        <p>{t("Powered by")} <a href="https://spitel.com" target="_blank" rel="noopener noreferrer">Spitel Pvt. Ltd.</a></p>
      </div>
    </footer>
  );
}
