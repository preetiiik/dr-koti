import { useLanguage } from "../i18n/LanguageContext";

const MANTRAS = {
  devanagari: "ॐ नमो भगवते वासुदेवाय धन्वंतरये। अमृतकलश हस्ताय सर्वामय विनाशनाय। त्रैलोक्यनाथाय श्री महाविष्णवे नमः",
  kannada: "ಓ೦ ನಮೋ ಭಗವತೇ ವಾಸುದೇವಾಯ ಧನ್ವ೦ತರಯೇ।ಅಮೃತಕಲಶ ಹಸ್ತಾಯ ಸರ್ವಾಮಯ ವಿನಾಶನಾಯ!ತ್ರೈಲೋಕ್ಯನಾಥಾಯ ಶ್ರೀ ಮಹಾವಿಷ್ಠವೇ ನಮಃ",
};

const RINGS = [
  { radius: 218, size: 18, duration: 90 },
  { radius: 180, size: 15, duration: 105 },
  { radius: 144, size: 12, duration: 120 },
  { radius: 112, size: 9.5, duration: 135 },
  { radius: 84, size: 7, duration: 150 },
];

export default function MantraArtwork() {
  const { language, t } = useLanguage();
  const mantra = language === "kn" ? MANTRAS.kannada : MANTRAS.devanagari;
  return (
    <div className="mantra-art" role="img" aria-label={`${t("Dhanvantari mantra")} — ${mantra}`}>
      <div className="mantra-art__animated" aria-hidden="true">
        <svg className="mantra-art__rings" viewBox="0 0 480 480" lang={language === "kn" ? "kn" : "sa"}>
          <defs>
            {RINGS.map(({ radius }, index) => (
              <path key={radius} id={`hero-mantra-${index}`} d={`M 240,${240 - radius} a ${radius},${radius} 0 1,1 0,${radius * 2} a ${radius},${radius} 0 1,1 0,-${radius * 2}`} />
            ))}
          </defs>
          {RINGS.map(({ radius, size, duration }, index) => (
            <g key={radius} className="mantra-art__ring" style={{ "--rotation-duration": `${duration}s` }}>
              <text fontSize={size}>
                <textPath href={`#hero-mantra-${index}`} textLength={2 * Math.PI * radius * .98} lengthAdjust="spacingAndGlyphs">
                  {mantra}
                </textPath>
              </text>
            </g>
          ))}
        </svg>
        <img className="mantra-art__foreground" src={`${import.meta.env.BASE_URL}images/guru-mantra-foreground.png`} alt="" width="1024" height="1024" fetchpriority="high" decoding="async" />
      </div>
    </div>
  );
}
