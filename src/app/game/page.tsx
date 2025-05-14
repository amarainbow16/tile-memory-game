"use client";

import { useEffect, useState } from "react";
import LoadingOverlay from "@/components/LoadingOverlay";
import GameGrid from "@/components/GameGrid";

export default function GamePage() {
  const [showLoading, setShowLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const blinkDuration = 2000; // time to let the text pulse
    const fadeDuration = 1000; // time for fade-out

    const startFade = setTimeout(() => {
      setFadeOut(true); // trigger opacity-0
    }, blinkDuration);

    const hideOverlay = setTimeout(() => {
      setShowLoading(false);
    }, blinkDuration + fadeDuration);

    return () => {
      clearTimeout(startFade);
      clearTimeout(hideOverlay);
    };
  }, []);

  return (
    <main className="relative min-h-screen bg-gray-900 text-white">
      {showLoading && <LoadingOverlay fade={fadeOut} />}
      <GameGrid />
    </main>
  );
}
