import { useLanguage } from "../i18n/LanguageContext";
import { useEffect, useState } from "react";
import { Icon } from "./Icons";
import { WhatsAppLink } from "./ContactLinks";
import { useAppointment } from "./AppointmentContext";

export default function Floating() {
  const { t } = useLanguage();
  const { open } = useAppointment();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > window.innerHeight);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="floating">
      <WhatsAppLink className="floating__btn floating__btn--wa" aria-label={t("Chat on WhatsApp")}>
        <Icon d={["M4 20l1.3-3.9A8 8 0 1 1 8 19z", "M9 9.5c.3 2 2.5 4.2 4.5 4.5l1-1.2 2 .9c-.3 1.3-1.3 1.8-2.3 1.7C11 15 9 13 8.6 10.8 8.5 9.8 9 8.8 10.3 8.5l.9 2z"]} />
      </WhatsAppLink>
      <button type="button" className="floating__btn floating__btn--book" aria-label={t("Book an appointment")} onClick={() => open()}>
        <Icon d="M3 10h18M8 3v4M16 3v4"><rect x="3" y="5" width="18" height="16" rx="2" /></Icon>
        <span>{t("Book")}</span>
      </button>
      <a href="#top" className={"floating__btn floating__btn--top" + (showTop ? " is-visible" : "")} id="toTop" aria-label={t("Back to top")}>
        <Icon d="M12 19V5M6 11l6-6 6 6" />
      </a>
    </div>
  );
}
