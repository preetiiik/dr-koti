import { useLanguage } from "../i18n/LanguageContext";
import { useId } from "react";
import Reveal from "./Reveal";
import AyurvedaArtwork from "./AyurvedaArtwork";
import { ArrowRight } from "./Icons";
import { useAppointment } from "./AppointmentContext";

function DoshaArt({ kind }) {
  const id = useId().replaceAll(":", "");
  return (
    <svg className="dosha__art" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-fire`} x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#a33916" /><stop offset=".5" stopColor="#e97620" /><stop offset="1" stopColor="#f5ba4d" />
        </linearGradient>
        <linearGradient id={`${id}-water`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#a5c8ba" /><stop offset=".5" stopColor="#467d85" /><stop offset="1" stopColor="#173e4a" />
        </linearGradient>
        <linearGradient id={`${id}-earth`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#f5be48" /><stop offset=".5" stopColor="#e99624" /><stop offset="1" stopColor="#b54e15" />
        </linearGradient>
      </defs>
      {kind === "vata" && (
        <g fill="none" strokeLinecap="round">
          <circle cx="100" cy="100" r="76" stroke="#d7dfcc" strokeWidth="2" />
          <path d="M100 25c-62 0-95 69-59 119 27 39 84 42 114 4 25-32 12-79-25-91-29-10-61 10-61 39 0 23 24 37 42 25 12-8 11-27-2-30" stroke={`url(#${id}-water)`} strokeWidth="15" />
          <path d="M143 38c-50-29-115 14-108 70 5 42 53 67 90 46 30-17 33-60 5-80-21-15-52-3-56 21-3 18 13 33 29 28" stroke="#b7c7a6" strokeWidth="9" />
          <path d="M161 63c-31-45-99-32-118 14-17 42 15 84 55 83 34-1 55-34 43-63-9-23-39-29-56-11-11 12-6 32 9 36" stroke="#d5bd76" strokeWidth="6" />
        </g>
      )}
      {kind === "pitta" && (
        <g stroke="#f7df9a" strokeWidth="1.5">
          <path fill={`url(#${id}-fire)`} d="M100 174C48 171 21 145 17 105c21 13 39 13 51 26C51 107 46 83 56 51c8 18 20 23 25 42-5-37 10-55 19-77 9 22 24 40 19 77 5-19 17-24 25-42 10 32 5 56-12 80 12-13 30-13 51-26-4 40-31 66-83 69Z" />
          <path fill="#edab35" d="M100 169c-33-13-47-34-47-63 19 6 32 19 36 32-11-28-6-53 11-76 17 23 22 48 11 76 4-13 17-26 36-32 0 29-14 50-47 63Z" />
          <path fill="#f8dfa0" d="M100 168c-24-14-28-36 0-64 28 28 24 50 0 64Z" />
          <path fill="#fff0c6" d="M100 167c-12-8-14-19 0-35 14 16 12 27 0 35Z" />
        </g>
      )}
      {kind === "kapha" && (
        <>
          <path fill={`url(#${id}-earth)`} stroke="#c87d23" d="M29 124c3 40 32 59 71 59s68-19 71-59Z" />
          <ellipse cx="100" cy="124" rx="71" ry="13" fill="#9c431b" stroke="#efb93d" strokeWidth="4" />
          <path d="M100 124V58m0 35c-9-14-22-20-36-21m36 32c9-15 22-22 38-23" fill="none" stroke="#514d2c" strokeWidth="4" />
          <path fill="#64853d" d="M100 73c-23-16-19-37 0-57 17 23 22 43 0 57ZM84 87C56 94 42 76 40 57c25-1 43 7 44 30ZM115 95c-1-25 18-40 44-39-3 25-18 42-44 39Z" />
          <path fill="#a5b65a" d="M100 16v57c-23-16-19-37 0-57Z" />
          <path fill="#3f6333" d="M40 57c25-1 43 7 44 30ZM115 95l44-39c-3 25-18 42-44 39Z" />
          <path d="M40 137c13 27 37 37 62 38" fill="none" stroke="#ffcf63" strokeWidth="3" />
        </>
      )}
    </svg>
  );
}

const DOSHAS = [
  { id: "vata", name: "Vata", elements: "Air & space", quality: "Movement", text: "In Ayurvedic tradition, Vata represents movement and is associated with breathing, circulation and the flow of activity in the body." },
  { id: "pitta", name: "Pitta", elements: "Fire & water", quality: "Transformation", text: "Pitta represents transformation. In the Ayurvedic framework, it is associated with digestion, metabolism and body heat." },
  { id: "kapha", name: "Kapha", elements: "Earth & water", quality: "Stability", text: "Kapha represents structure and stability. Traditionally, it is associated with nourishment, lubrication and the body's physical foundation." },
];

export default function Doshas() {
  const { t } = useLanguage();
  const { open } = useAppointment();
  return (
    <section className="doshas section" id="doshas" aria-labelledby="doshas-title">
      <div className="container">
        <div className="section__head">
          <Reveal as="p" className="eyebrow">{t("The wisdom of Ayurveda")}</Reveal>
          <Reveal as="h2" id="doshas-title">{t("Three doshas. ")}<em>{t("Your unique nature.")}</em></Reveal>
          <Reveal as="p" delay=".1s">{t("Ayurveda describes Vata, Pitta and Kapha as three complementary principles. Each person has a unique combination, known as their prakriti.")}</Reveal>
        </div>
        <div className="doshas__grid">
          {DOSHAS.map((dosha, i) => (
            <Reveal as="article" className={`dosha dosha--${dosha.id}`} key={dosha.id} delay={`${i * .12}s`}>
              <div className="dosha__canvas"><DoshaArt kind={dosha.id} /></div>
              <div className="dosha__copy">
                <p className="dosha__elements">{t(dosha.elements)}</p>
                <h3>{t(dosha.name)}</h3>
                <span className="dosha__quality">{t(dosha.quality)}</span>
                <p>{t(dosha.text)}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="doshas__consult">
          <AyurvedaArtwork kind="mortar" className="doshas__mortar" />
          <div><h3>{t("Care begins with understanding you.")}</h3><p>{t("Explore your constitution with Dr Koti through a personal consultation.")}</p></div>
          <button type="button" className="btn btn--primary" onClick={() => open()}><span>{t("Talk to Dr Koti")}</span><ArrowRight /></button>
        </Reveal>
        <p className="doshas__source">{t("Explore the traditional concept of prakriti with the ")}<a href="https://ayurved.uk.gov.in/service/prakriti-parikshan/" target="_blank" rel="noreferrer">{t("Uttarakhand Department of Ayurveda & Unani")}</a>.</p>
      </div>
    </section>
  );
}
