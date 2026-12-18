import { Icon } from "./Icons";
import { CLINIC } from "../config/clinic";

export const socialIcons = [
  { name: "Instagram", url: CLINIC.instagram, icon: <Icon><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" /></Icon> },
  { name: "Facebook", url: CLINIC.facebook, icon: <Icon><path fill="currentColor" stroke="none" d="M13.5 22v-9h3l.5-3.5h-3.5V7.3c0-1 .3-1.7 1.8-1.7H17V2.4c-.3 0-1.3-.2-2.6-.2-2.6 0-4.4 1.6-4.4 4.6v2.7H7V13h3v9z" /></Icon> },
  { name: "Twitter", url: CLINIC.twitter, icon: <Icon><path d="M4 3h4.5L20 21h-4.5L4 3zM20 3l-7 8M11 13l-7 8" /></Icon> },
  { name: "YouTube", url: CLINIC.youtube, icon: <Icon><rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor" stroke="none" /><path d="M10 9l5 3-5 3z" className="youtube-play" stroke="none" /></Icon> },
  { name: "LinkedIn", url: CLINIC.linkedin, icon: <Icon><path fill="currentColor" stroke="none" d="M4.5 3a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zM2.7 9h3.6v12H2.7zM9 9h3.5v1.6h.1c.5-.9 1.7-1.9 3.6-1.9 3.8 0 4.5 2.5 4.5 5.8V21h-3.6v-5.8c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V21H9z" /></Icon> },
];
