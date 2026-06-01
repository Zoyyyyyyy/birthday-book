"use client";

import GrandFinale from "@/components/GrandFinale";
import { useCallback, useEffect, useRef, useState } from "react";
import HTMLFlipBook from "react-pageflip";
import FlipbookPage from "@/components/FlipbookPage";
import BookControls from "@/components/BookControls";
import useBookDimensions from "@/hooks/useBookDimensions";
import { BOOK_PAGES, TOTAL_PAGES } from "@/lib/book-pages";

export default function BirthdayFlipbook() {
  const bookRef = useRef(null);
  const flipSoundRef = useRef(null);

  const { width, height, usePortrait } = useBookDimensions();

  const [currentPage, setCurrentPage] = useState(0);
  const [showFinale, setShowFinale] = useState(false);
  const [isFlipping, setIsFlipping] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    BOOK_PAGES.forEach(({ src }, index) => {
      const link = document.createElement("link");

      link.rel = "preload";
      link.as = "image";
      link.href = src;

      if (index > 2) {
        link.fetchPriority = "low";
      }

      document.head.appendChild(link);
    });
  }, []);

  useEffect(() => {
  flipSoundRef.current = new Audio("/sounds/page-flip.mp3");

  flipSoundRef.current.volume = 0.4;
}, []);

  const handleFlip = useCallback((event) => {
    const page = event.data;
    if (flipSoundRef.current) {
  flipSoundRef.current.currentTime = 0;
  flipSoundRef.current.play();
}
    setCurrentPage(page);
    setIsFlipping(false);

    if (page >= TOTAL_PAGES - 1) {
  setTimeout(() => {
    setShowFinale(true);
  }, 1300);
    }
  }, []);

  const handleChangeState = useCallback((event) => {
    setIsFlipping(event.data === "flipping");
  }, []);

  const handleInit = useCallback(() => {
    setIsReady(true);
  }, []);

  const flipNext = useCallback(() => {
    bookRef.current?.pageFlip()?.flipNext();
  }, []);

  const flipPrev = useCallback(() => {
    bookRef.current?.pageFlip()?.flipPrev();
  }, []);

  // =========================
  // JIKA FINALE AKTIF
  // BUKU DISSEMBUNYIKAN TOTAL
  // =========================

  if (showFinale) {
    return <GrandFinale />;
  }

  return (
    <div className={`book-stage ${isReady ? "book-stage--ready" : ""}`}>
      <div className="book-stage__glow" aria-hidden="true" />

      <div className="book-stage__book">
        <HTMLFlipBook
          key={`${width}-${height}-${usePortrait}`}
          ref={bookRef}
          width={width}
          height={height}
          size="fixed"
          minWidth={180}
          maxWidth={520}
          minHeight={255}
          maxHeight={740}
          maxShadowOpacity={0.55}
          showCover
          mobileScrollSupport
          drawShadow
          usePortrait={usePortrait}
          flippingTime={950}
          swipeDistance={24}
          showPageCorners
          useMouseEvents
          autoSize={false}
          className="birthday-flipbook"
          onFlip={handleFlip}
          onChangeState={handleChangeState}
          onInit={handleInit}
        >
          {BOOK_PAGES.map((page, index) => (
            <FlipbookPage
              key={page.src}
              src={page.src}
              alt={page.alt}
              priority={index < 3}
            />
          ))}
        </HTMLFlipBook>
      </div>

      <BookControls
        currentPage={currentPage}
        totalPages={TOTAL_PAGES}
        onPrev={flipPrev}
        onNext={flipNext}
        isFlipping={isFlipping}
      />
    </div>
  );
}