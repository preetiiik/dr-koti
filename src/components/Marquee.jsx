import { useLanguage } from "../i18n/LanguageContext";
import { MARQUEE } from "../data/services";

export default function Marquee() {
  const { t } = useLanguage();
  return (
    <div className="marquee" id="marquee" aria-label={t("Treatment areas")}>
      <div className="marquee__track">
        <ul>{MARQUEE.map((m) => <li key={m}>{t(m)}</li>)}</ul>
        <ul aria-hidden="true">{MARQUEE.map((m) => <li key={m}>{t(m)}</li>)}</ul>
      </div>
    </div>
  );
}
