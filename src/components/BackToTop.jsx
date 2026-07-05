import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useReducedMotion } from "framer-motion";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const frameId = useRef(0);

  useEffect(() => {
    const updateVisibility = () => {
      frameId.current = 0;
      setVisible(window.scrollY > 600);
    };

    const requestUpdate = () => {
      if (!frameId.current) {
        frameId.current = window.requestAnimationFrame(updateVisibility);
      }
    };

    requestUpdate();
    window.addEventListener("scroll", requestUpdate, { passive: true });

    return () => {
      if (frameId.current) {
        window.cancelAnimationFrame(frameId.current);
      }
      window.removeEventListener("scroll", requestUpdate);
    };
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Back to top"
      className={`fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-pine text-white shadow-soft transition-opacity duration-300 hover:bg-moss focus:outline-none focus:ring-2 focus:ring-moss focus:ring-offset-2 ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <ArrowUp aria-hidden="true" size={20} />
    </button>
  );
}
