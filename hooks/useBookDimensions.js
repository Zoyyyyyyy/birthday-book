"use client";

import { useEffect, useState } from "react";
import { PAGE_ASPECT } from "@/lib/book-pages";

function computeDimensions() {
  if (typeof window === "undefined") {
    return { width: 320, height: 453, usePortrait: true };
  }

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const isMobile = vw < 768;
  const isPortrait = vh >= vw;
  const usePortrait = isMobile && isPortrait;

  const verticalBudget = vh * (usePortrait ? 0.72 : 0.78);
  const horizontalBudget = usePortrait ? vw * 0.9 : vw * 0.88;

  let pageWidth;
  let pageHeight;

  if (usePortrait) {
    pageWidth = Math.min(horizontalBudget, 440);
    pageHeight = pageWidth / PAGE_ASPECT;

    if (pageHeight > verticalBudget) {
      pageHeight = verticalBudget;
      pageWidth = pageHeight * PAGE_ASPECT;
    }
  } else {
    const spreadWidth = Math.min(horizontalBudget, 920);
    pageWidth = spreadWidth / 2;
    pageHeight = pageWidth / PAGE_ASPECT;

    if (pageHeight > verticalBudget) {
      pageHeight = verticalBudget;
      pageWidth = pageHeight * PAGE_ASPECT;
    }
  }

  return {
    width: Math.round(pageWidth),
    height: Math.round(pageHeight),
    usePortrait,
  };
}

export default function useBookDimensions() {
  const [dimensions, setDimensions] = useState(computeDimensions);

  useEffect(() => {
    const handleResize = () => setDimensions(computeDimensions());

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return dimensions;
}
