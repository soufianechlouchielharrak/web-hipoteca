"use client";

import { useLayoutEffect } from "react";
import { startIx2 } from "@/lib/ix2";
import {
  initHashLinks,
  initBackgroundVideos,
  initMobileMockup,
  initSplide,
  initSplitWords,
  initSearchPopup,
  initLottie,
} from "@/lib/webflow";

/** Capa de comportamiento: se monta una vez sobre el markup estático de las secciones. */
export default function Interactions() {
  useLayoutEffect(() => {
    if ("ontouchstart" in window) document.documentElement.classList.add("w-mod-touch");
    const cleanups = [
      initHashLinks(),
      initBackgroundVideos(),
      initMobileMockup(),
      initSplide(),
      initSplitWords(),
      initSearchPopup(),
      initLottie(),
      startIx2(),
    ];
    return () => cleanups.reverse().forEach((cleanup) => cleanup());
  }, []);
  return null;
}
