import { useLanguage } from "../i18n/LanguageContext";
import { Icon } from "./Icons";
import { WhatsAppLink } from "./ContactLinks";

export default function Floating() {
  const { t } = useLanguage();

  return (
    <div className="floating">
      <WhatsAppLink className="floating__btn floating__btn--wa" aria-label={t("Chat on WhatsApp")}>
        <Icon d={["M4 20l1.3-3.9A8 8 0 1 1 8 19z", "M9 9.5c.3 2 2.5 4.2 4.5 4.5l1-1.2 2 .9c-.3 1.3-1.3 1.8-2.3 1.7C11 15 9 13 8.6 10.8 8.5 9.8 9 8.8 10.3 8.5l.9 2z"]} />
      </WhatsAppLink>
    </div>
  );
}
