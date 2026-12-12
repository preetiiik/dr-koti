/** Generic stroke icon: pass one or more SVG path strings. */
export function Icon({ d, children, className, ...rest }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...rest}>
      {d && (Array.isArray(d) ? d : [d]).map((p, i) => <path key={i} d={p} />)}
      {children}
    </svg>
  );
}

export const ArrowRight = () => <Icon d="M5 12h14M13 6l6 6-6 6" />;
export const PhoneIcon = () => (
  <Icon d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
);
export const PinIcon = () => (
  <Icon>
    <path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </Icon>
);

export const WhatsAppIcon = () => (
  <Icon d={["M4 20l1.3-3.9A8 8 0 1 1 8 19z", "M9 9.5c.3 2 2.5 4.2 4.5 4.5l1-1.2 2 .9c-.3 1.3-1.3 1.8-2.3 1.7C11 15 9 13 8.6 10.8 8.5 9.8 9 8.8 10.3 8.5l.9 2z"]} />
);
