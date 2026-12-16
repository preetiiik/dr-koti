import { hasWhatsApp, mapsHref, phoneContacts, telHref, waUrl } from "../config/clinic";
import { useAppointment } from "./AppointmentContext";
import { useLanguage } from "../i18n/LanguageContext";

/** Call link: real tel: link when a phone is set, otherwise opens the booking form. */
export function CallLink({ children, showNumber, ...rest }) {
  const { open } = useAppointment();
  const { t } = useLanguage();
  if (showNumber && phoneContacts.length) {
    return (
      <span {...rest}>
        {phoneContacts.map(({ number, href }, index) => (
          <span key={number} className="contact-phone-row">
            {t(index === 0 ? "Contact Dr." : "Appointment / Enquiry")}: {" "}
            <a href={href} style={{ whiteSpace: "nowrap" }}>{number}</a>
          </span>
        ))}
      </span>
    );
  }
  if (telHref) return <a href={telHref} {...rest}>{children}</a>;
  return (
    <a href="#" onClick={(e) => { e.preventDefault(); open(); }} {...rest}>{children}</a>
  );
}

export function WhatsAppLink({ children, ...rest }) {
  const { open } = useAppointment();
  if (hasWhatsApp) {
    return (
      <a href={waUrl("Hello Koti Ayurvedalaya, I would like to know more.")} target="_blank" rel="noopener" {...rest}>
        {children}
      </a>
    );
  }
  return (
    <a href="#" onClick={(e) => { e.preventDefault(); open(); }} {...rest}>{children}</a>
  );
}

export function MapsLink({ children, ...rest }) {
  if (mapsHref) return <a href={mapsHref} target="_blank" rel="noopener" {...rest}>{children}</a>;
  return <a href="#" onClick={(e) => e.preventDefault()} {...rest}>{children}</a>;
}

export function SocialLink({ url, children, ...rest }) {
  if (url) return <a href={url} target="_blank" rel="noopener" {...rest}>{children}</a>;
  return <a href="#" onClick={(e) => e.preventDefault()} target="_blank" rel="noopener" {...rest}>{children}</a>;
}
