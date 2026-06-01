"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

import RomanticBackground from "@/components/RomanticBackground";
import GiftIntro from "@/components/GiftIntro";

const BirthdayFlipbook = dynamic(() => import("@/components/BirthdayFlipbook"), {
  ssr: false,
  loading: () => (
    <div className="book-loading">
      <div className="book-loading__spine" aria-hidden="true" />
      <p className="book-loading__text">Opening your book…</p>
    </div>
  ),
});

export default function BirthdayBookExperience() {
  const [showBook, setShowBook] = useState(false);

  return (
    <div className="experience">
      <RomanticBackground />

      <main className="experience__main">
        {!showBook ? (
          <GiftIntro onComplete={() => setShowBook(true)} />
        ) : (
          <BirthdayFlipbook />
        )}
      </main>
    </div>
  );
}