"use client";

import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({
    x: -100,
    y: -100,
    visible: false,
  });

  useEffect(() => {
    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const move = (event: PointerEvent) => {
      setPosition({
        x: event.clientX,
        y: event.clientY,
        visible: true,
      });
    };

    const leave = () => {
      setPosition((prev) => ({ ...prev, visible: false }));
    };

    const enter = () => {
      setPosition((prev) => ({ ...prev, visible: true }));
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseenter", enter);

    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseenter", enter);
    };
  }, []);

  return (
    <div
      className={`custom-cursor${position.visible ? " is-visible" : ""}`}
      style={{
        left: position.x,
        top: position.y,
      }}
      aria-hidden="true"
    >
      <span />
    </div>
  );
}