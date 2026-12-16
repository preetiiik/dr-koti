import { useLanguage } from "../i18n/LanguageContext";
import AyurvedaArtwork from "./AyurvedaArtwork";
import { useEffect, useRef, useState } from "react";
import logoLight from "../assets/koti-ayurvedalaya-logo.png";
import { Icon } from "./Icons";
import { CONCERNS } from "../data/services";
import { CLINIC, digits } from "../config/clinic";

const EMPTY = { name: "", phone: "", age: "Child", date: "", concern: "", message: "", consultationType: "In-clinic" };

export default function AppointmentModal({ isOpen, closing, concern, consultationType, onClose }) {
  const { t } = useLanguage();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({ name: false, phone: false });
  const [errorText, setErrorText] = useState("");
  const [sent, setSent] = useState(false);
  const modalRef = useRef(null);
  const nameRef = useRef(null);

  const today = (() => {
    const now = new Date();
    return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  })();

  // Reset each time it opens; preselect concern
  useEffect(() => {
    if (!isOpen) return;
    setSent(false);
    setErrors({ name: false, phone: false });
    setErrorText("");
    setValues((v) => ({ ...v, consultationType: consultationType || v.consultationType, concern: concern || v.concern, age: concern === "Knee and joint pain" ? "Middle age - 41 to 60 yrs." : concern === "Recurrent respiratory infections (child)" ? "Child" : v.age }));
    const t = setTimeout(() => nameRef.current && nameRef.current.focus({ preventScroll: true }), 80);
    return () => clearTimeout(t);
  }, [isOpen, concern, consultationType]);

  // Escape + focus trap
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && modalRef.current) {
        const f = Array.from(modalRef.current.querySelectorAll("button, input, select, textarea, a[href]"))
          .filter((el) => el.offsetParent !== null);
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen && !closing) return null;

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const bad = { name: !values.name.trim(), phone: digits(values.phone).length < 10 };
    setErrors(bad);
    const msgs = [];
    if (bad.name) msgs.push(t("Please enter your name."));
    if (bad.phone) msgs.push(t("Please enter a valid phone number."));
    if (msgs.length) { setErrorText(msgs.join(" ")); return; }
    setErrorText("");

    const msg = [
      "New appointment request: Koti Ayurvedalaya",
      "Name: " + values.name.trim(),
      "Phone: " + values.phone.trim(),
      "Consultation type: " + values.consultationType,
      "Age group: " + values.age,
      "Concern: " + (values.concern || "Not specified"),
      "Preferred date: " + (values.date || "Any"),
      values.message.trim() ? "Message: " + values.message.trim() : "",
    ].filter(Boolean).join("\n");

    window.location.href = `mailto:${CLINIC.email}?subject=${encodeURIComponent("Appointment request: Koti Ayurvedalaya")}&body=${encodeURIComponent(msg)}`;
    setSent(true);
  };

  return (
    <div className={"modal" + (closing ? " is-closing" : "")} id="appointment" role="dialog" aria-modal="true" aria-labelledby="apptTitle" ref={modalRef}>
      <div className="modal__backdrop" onClick={onClose} />
      <div className="modal__card">
        <button type="button" className="modal__close" onClick={onClose} aria-label={t("Close")}>
          <Icon d="M6 6l12 12M18 6L6 18" />
        </button>
        <div className="modal__side">
          <img className="modal__logo" src={logoLight} alt="" width="2172" height="724" />
          <h2 id="apptTitle">{t("Book an Appointment")}</h2>
          <p>{t("Share your details and our team will contact you to confirm a time with Dr. Manjunath Koti.")}</p>
          <ul className="ticks">
            <li>{t("23 years of Ayurvedic care")}</li>
            <li>{t("Personalised medicine preparation")}</li>
            <li>{t("Kannada · Hindi · English")}</li>
          </ul>
          <AyurvedaArtwork kind="oil" className="modal__art" />
        </div>
        <div className="modal__main">
          {!sent ? (
            <form className="form" id="appointmentForm" noValidate onSubmit={submit}>
              <div className={"field" + (errors.name ? " has-error" : "")}>
                <label htmlFor="f-name">{t("Full name")}</label>
                <input id="f-name" ref={nameRef} name="name" type="text" autoComplete="name" placeholder={t("Your name")} required value={values.name} onChange={set("name")} />
              </div>
              <div className={"field" + (errors.phone ? " has-error" : "")}>
                <label htmlFor="f-phone">{t("Phone number")}</label>
                <input id="f-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder={t("10-digit mobile number")} required value={values.phone} onChange={set("phone")} />
              </div>
              <div className="field">
                <label htmlFor="f-consultation-type">{t("Consultation type")}</label>
                <select id="f-consultation-type" name="consultationType" value={values.consultationType} onChange={set("consultationType")}>
                  <option value="In-clinic">{t("In-clinic consultation")}</option>
                  <option value="Online">{t("Online consultation")}</option>
                </select>
              </div>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="f-age">{t("Patient's age group")}</label>
                  <select id="f-age" name="age" value={values.age} onChange={set("age")}>
                    <option value="Child">{t("Child")}</option>
                    <option value="Young adults - 18 - 26 yrs">{t("Young adults - 18 - 26 yrs")}</option>
                    <option value="Working age - 26 to 40 yrs.">{t("Working age - 26 to 40 yrs.")}</option>
                    <option value="Middle age - 41 to 60 yrs.">{t("Middle age - 41 to 60 yrs.")}</option>
                    <option value="Senior - 60 +">{t("Senior - 60 +")}</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="f-date">{t("Preferred date")}</label>
                  <input id="f-date" name="date" type="date" min={today} value={values.date} onChange={set("date")} />
                </div>
              </div>
              <div className="field">
                <label htmlFor="f-concern">{t("Health concern")}</label>
                <select id="f-concern" name="concern" value={values.concern} onChange={set("concern")}>
                  <option value="">{t("Select a concern")}</option>
                  {CONCERNS.map((c) => <option key={c} value={c}>{t(c)}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="f-msg">{t("Message (optional)")}</label>
                <textarea id="f-msg" name="message" rows="2" placeholder={t("Anything you'd like the doctor to know")} value={values.message} onChange={set("message")} />
              </div>
              <p className="form__error" id="formError" role="alert">{t(errorText)}</p>
              <button type="submit" className="btn btn--primary btn--block btn--lg"><span>{t("Request Appointment")}</span></button>
              <p className="form__hint">{t("Your email app will open with your request. Please send the email to the clinic.")}</p>
            </form>
          ) : (
            <div className="form__success" id="formSuccess">
              <span className="form__check"><Icon d="M5 12l5 5 9-10" /></span>
              <h3>{t("Thank you!")}</h3>
              <p>{t("Please send the email from your email app. Our team will call you to confirm your appointment.")}</p>
              <button type="button" className="btn btn--ghost" onClick={() => setSent(false)}><span>{t("Back")}</span></button>
              <button type="button" className="btn btn--ghost" onClick={onClose}><span>{t("Close")}</span></button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
