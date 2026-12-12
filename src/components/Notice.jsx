import { useLanguage } from "../i18n/LanguageContext";
import { CLINIC, phoneContacts } from "../config/clinic";

function NoticeContent({ duplicate = false }) {
  const { t } = useLanguage();
  return (
    <div className="notice__group" aria-hidden={duplicate || undefined}>
      <span className="notice__dot" />
      {duplicate ? (
        <span className="notice__link">{t(CLINIC.address)}</span>
      ) : (
        <a className="notice__link" href="#visit">{t(CLINIC.address)}</a>
      )}
      <span className="notice__separator" aria-hidden="true">•</span>
      <strong>{t("Contact:")}</strong>
      {phoneContacts.map(({ number, href }, index) => (
        <span key={number}>
          {index > 0 && <span aria-hidden="true"> / </span>}
          {duplicate ? <span className="notice__link">{number}</span> : <a className="notice__link" href={href}>{number}</a>}
        </span>
      ))}
      <span className="notice__separator" aria-hidden="true">•</span>
    </div>
  );
}

export default function Notice() {
  const { t } = useLanguage();
  return (
    <div className="notice notice--ticker" role="region" aria-label={t("Clinic address and contact details")}>
      <div className="notice__track">
        <NoticeContent />
        <NoticeContent duplicate />
      </div>
    </div>
  );
}
