import { useEffect } from "react";
import { finePointer, reduceMotion } from "./useMedia";

/** 3D tilt on hover for fine pointers. `deps` re-binds when the element changes. */
export default function useTilt(ref, deps = []) {
  useEffect(() => {
    const card = ref.current;
    if (!card || !finePointer || reduceMotion) return;
    const move = (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform =
        "perspective(900px) rotateX(" + (-y * 6).toFixed(2) + "deg) rotateY(" +
        (x * 8).toFixed(2) + "deg) translateY(-6px)";
    };
    const leave = () => { card.style.transform = ""; };
    card.addEventListener("mousemove", move);
    card.addEventListener("mouseleave", leave);
    return () => {
      card.removeEventListener("mousemove", move);
      card.removeEventListener("mouseleave", leave);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
