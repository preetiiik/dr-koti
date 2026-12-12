import useReveal from "../hooks/useReveal";

/**
 * Wrapper that fades/slides its content in when scrolled into view.
 * variant: "left" | "right" | "zoom" | undefined
 */
export default function Reveal({ as: Tag = "div", variant, delay, className = "", style, children, ...rest }) {
  const [ref, visible] = useReveal();
  const cls = ["reveal", variant && `reveal--${variant}`, visible && "is-visible", className]
    .filter(Boolean)
    .join(" ");
  return (
    <Tag ref={ref} className={cls} style={delay ? { "--d": delay, ...style } : style} {...rest}>
      {children}
    </Tag>
  );
}
