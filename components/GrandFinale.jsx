"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function GrandFinale() {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowConfetti(true);
    }, 6000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="grand-finale">
      <div className="grand-finale__overlay" />

      {showConfetti && (
        <div className="confetti-container">
          {Array.from({ length: 80 }).map((_, i) => (
            <span
              key={i}
              className="confetti"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      )}

      <div className="grand-finale__content">
        <h1 className="grand-finale__title">
          Happy Birthday ❤️
        </h1>

        <div className="grand-finale__subtitle">
          19 Years of Being Wonderful ✨
        </div>

        <div className="grand-finale__photo">
          <Image
            src="/special/photo20.jpeg"
            alt="Special Memory"
            width={500}
            height={700}
            priority
          />
        </div>

        <p className="grand-finale__quote">
          From this little girl...
          <br />
          to the woman I love today ❤️
        </p>

        <div className="grand-finale__message">
          <p>
            Thank you for every smile,
            every laugh,
            and every beautiful memory
            we've shared together.
          </p>

          <p>
            The little girl in this photo
            had no idea that one day
            she would become
            the most precious person
            in my life.
          </p>

          <p>
            You are my favorite chapter,
            my safest place,
            and one of the greatest blessings
            I have ever received.
          </p>
        </div>

        <p className="grand-finale__ending">
          No matter how many birthdays come,
          I will always be grateful
          that you exist in this world.
        </p>

        <p className="grand-finale__signature">
          Happy 19th Birthday ❤️
        </p>

        <p className="grand-finale__signature">
          The End of Our Story,
          <br />
          The Beginning of Forever ✨
        </p>
      </div>
    </div>
  );
}