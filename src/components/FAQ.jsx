import { useLanguage } from "../i18n/LanguageContext";
import { useRef, useState } from "react";
import Reveal from "./Reveal";
import { WhatsAppLink } from "./ContactLinks";
import { reduceMotion } from "../hooks/useMedia";
import bambooBackground from "../assets/bamboo-spa-background.png";

const ITEMS = [
  ["Do I need an appointment?", "We recommend booking ahead so the doctor can give you enough time. Please also call us before visiting, as we have recently moved to a new clinic."],
  ["How are your medicines prepared?", "Our Ayurvedic medicines are personally prepared to suit each patient's needs."],
  ["Do you treat children?", "Yes. We see children for concerns such as recurrent respiratory infections, low birth weight, developmental delays and memory or learning concerns."],
  ["Which languages does the doctor speak?", "Consultations are available in Kannada, Hindi and English."],
  ["Can I continue my current medicines?", "Please bring a list of all medicines you take and any recent reports. The doctor will review them with you. Do not stop any prescribed medicine without speaking to your doctor."],
  ["How long will treatment take?", "This depends on the person and the concern. The doctor will explain the plan and expected follow-ups after your consultation."],
];

function Item({ q, a, delay, isOpen, onToggle }) {
  const { t } = useLanguage();
  const body = useRef(null);

  const handle = (e) => {
    e.preventDefault();
    const el = body.current;
    if (reduceMotion || !el.animate) { onToggle(!isOpen, false); return; }
    if (isOpen) {
      const anim = el.animate(
        [{ height: el.offsetHeight + "px", opacity: 1 }, { height: "0px", opacity: 0 }],
        { duration: 350, easing: "cubic-bezier(.22,1,.36,1)" }
      );
      anim.onfinish = () => onToggle(false, false);
    } else {
      onToggle(true, true, el);
    }
  };

  return (
    <Reveal as="details" delay={delay} open={isOpen}>
      <summary onClick={handle}>{t(q)}</summary>
      <div className="faq__body" ref={body}><p>{t(a)}</p></div>
    </Reveal>
  );
}

export default function FAQ() {
  const { t } = useLanguage();
  const [openIdx, setOpenIdx] = useState(-1);

  const toggle = (i) => (open, animate, el) => {
    setOpenIdx(open ? i : -1);
    if (open && animate && el) {
      // measure after the <details> has opened
      requestAnimationFrame(() => {
        const h = el.offsetHeight;
        el.animate([{ height: "0px", opacity: 0 }, { height: h + "px", opacity: 1 }], {
          duration: 450, easing: "cubic-bezier(.22,1,.36,1)",
        });
      });
    }
  };

  return (
    <section className="faq faq--spa section" id="faq" style={{ "--faq-background": `url("${bambooBackground}")` }}>
      <div className="container faq__grid">
        <div className="faq__intro faq__intro--spa">
          <Reveal as="p" className="eyebrow">{t("Questions")}</Reveal>
          <Reveal as="h2" delay=".05s">{t("Frequently asked ")}<em>{t("questions")}</em></Reveal>
          <Reveal as="p" delay=".1s">{t("Can't find your answer? Call or WhatsApp us and our team will help.")}</Reveal>
          <Reveal delay=".15s">
            <WhatsAppLink className="btn btn--ghost"><span>{t("Ask on WhatsApp")}</span></WhatsAppLink>
          </Reveal>
        </div>
        <div className="faq__list">
          {ITEMS.map(([q, a], i) => (
            <Item key={q} q={q} a={a} delay={i * 0.05 + "s"} isOpen={openIdx === i} onToggle={toggle(i)} />
          ))}
        </div>
      </div>
    </section>
  );
}
