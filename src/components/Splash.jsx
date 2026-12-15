import { useLanguage } from "../i18n/LanguageContext";
import AyurvedaArtwork from "./AyurvedaArtwork";
import logo from "../assets/koti-ayurvedalaya-logo.png";

export default function Splash({ hidden }) {
  const { t } = useLanguage();
  return (
    <div className={"splash" + (hidden ? " is-hidden" : "")} aria-hidden="true">
      <div className="splash__panel splash__panel--top" />
      <div className="splash__panel splash__panel--bottom" />
      <div className="splash__inner">
        <AyurvedaArtwork kind="mortar" className="splash__art splash__art--1" />
        <AyurvedaArtwork kind="oil" className="splash__art splash__art--2" />
        <AyurvedaArtwork kind="lotus" className="splash__art splash__art--3" />
        <img className="splash__logo" src={logo} alt="" width="2172" height="724" />
        <p className="splash__tag">{t("Dr. Manjunath Koti · 23 Years of Ayurvedic Care")}</p>
        <span className="splash__bar"><span /></span>
      </div>
    </div>
  );
}
