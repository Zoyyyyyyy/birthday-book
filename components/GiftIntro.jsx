"use client";

import { useState } from "react";
import Image from "next/image";

const flowers = [
  "/intro/flower1.png",
  "/intro/flower2.png",
  "/intro/flower3.png",
  "/intro/flower4.png",
  "/intro/flower5.png",
  "/intro/flower6.png",
];

export default function GiftIntro({ onComplete }) {
  const [tapCount, setTapCount] = useState(0);
  const [showFlowers, setShowFlowers] = useState(false);
  const [shakeLevel, setShakeLevel] = useState(0);

  const handleTap = () => {
    const nextCount = tapCount + 1;

    setTapCount(nextCount);
    setShakeLevel(nextCount);

    setTimeout(() => {
      setShakeLevel(0);
    }, 500);

    if (nextCount >= 5) {
      setShowFlowers(true);

      setTimeout(() => {
        onComplete();
      }, 5500);
    }
  };

  return (
    <div className="gift-intro">
      {!showFlowers && (
        <>
          <button
            onClick={handleTap}
            className={`gift-intro__button ${
              shakeLevel > 0
                ? `gift-intro__button--shake-${Math.min(shakeLevel, 5)}`
                : ""
            }`}
          >
            <Image
              src="/intro/gift.png"
              alt="Birthday Gift"
              width={360}
              height={360}
              priority
            />
          </button>

          <p className="gift-intro__text">
            {tapCount === 0
              ? "Tap the gift 5 times ❤️"
              : `${5 - tapCount} tap${5 - tapCount !== 1 ? "s" : ""} remaining`}
          </p>
        </>
      )}

      {showFlowers && (
        <div className="flower-burst">
          <div className="flower-burst__glow" />

          {Array.from({ length: 300 }).map((_, index) => {
            const size = 60 + Math.random() * 100;

            return (
              <Image
                key={index}
                src={flowers[index % flowers.length]}
                alt=""
                width={size}
                height={size}
                className="flower-burst__flower"
                style={{
                  "--x": `${(Math.random() - 0.5) * 2200}px`,
                  "--y": `${(Math.random() - 0.5) * 1600}px`,
                  "--rotation": `${Math.random() * 1080 - 540}deg`,
                  "--scale": `${0.5 + Math.random() * 1.8}`,
                  animationDelay: `${Math.random() * 0.4}s`,
                }}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}