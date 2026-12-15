import { useLanguage } from "../i18n/LanguageContext";
import { CLINIC, phoneContacts } from "../config/clinic";
import { Icon, PhoneIcon, PinIcon } from "./Icons";

function NoticeContent({ duplicate = false }) {
  const { t } = useLanguage();
  return (
    <div className="notice__group" aria-hidden={duplicate || undefined}>
      <PinIcon />
      {duplicate ? (
        <span className="notice__link">{t(CLINIC.address)}</span>
      ) : (
        <a className="notice__link" href="#visit">{t(CLINIC.address)}</a>
      )}
      <span className="notice__separator" aria-hidden="true">•</span>
      <PhoneIcon />
      {phoneContacts.map(({ number, href }, index) => (
        <span key={number}>
          {index > 0 && <span aria-hidden="true"> / </span>}
          {duplicate ? <span className="notice__link">{number}</span> : <a className="notice__link" href={href}>{number}</a>}
        </span>
      ))}
      <span className="notice__separator" aria-hidden="true">•</span>
      <Icon d="M3 5h18v14H3zM3 6l9 7 9-7" />
      {duplicate ? <span className="notice__link">{CLINIC.email}</span> : <a className="notice__link" href={`mailto:${CLINIC.email}`}>{CLINIC.email}</a>}
      <span className="notice__separator" aria-hidden="true">•</span>
    </div>
  );
}

export default function Notice() {
  const { t } = useLanguage();
  return (
    <div id="top" className="notice notice--ticker" role="region" aria-label={t("Clinic address and contact details")}>
      <div className="notice__track">
        <NoticeContent />
        <NoticeContent duplicate />
      </div>
    </div>
  );
}



