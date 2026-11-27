"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";

const Confetti = dynamic(() => import("react-confetti"), {
  ssr: false,
});

export default function ConfettiAnimation() {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [isCompleted, setIsCompleted] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  const handleComplete = useCallback(() => {
    setIsCompleted(true);
  }, []);

  useEffect(() => {
    if (isCompleted) {
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      return;
    }

    let rafId = null;

    function updateSize() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }

      rafId = requestAnimationFrame(() => {
        const nextWidth = window.innerWidth;
        const nextHeight = window.innerHeight;

        setDimensions((prev) =>
          prev.width === nextWidth && prev.height === nextHeight
            ? prev
            : { width: nextWidth, height: nextHeight },
        );
      });
    }

    function handleMotionChange(event) {
      if (event.matches) {
        setIsCompleted(true);
      }
    }

    updateSize();

    window.addEventListener("resize", updateSize, { passive: true });
    mediaQuery.addEventListener("change", handleMotionChange);

    return () => {
      window.removeEventListener("resize", updateSize);
      mediaQuery.removeEventListener("change", handleMotionChange);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [isCompleted]);

  if (isCompleted || dimensions.width === 0) {
    return null;
  }

  return (
    <Confetti
      width={dimensions.width}
      height={dimensions.height}
      recycle={false}
      numberOfPieces={400}
      onConfettiComplete={handleComplete}
      style={{ pointerEvents: "none" }}
    />
  );
}
