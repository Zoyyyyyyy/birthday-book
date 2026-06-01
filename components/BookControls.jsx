"use client";

export default function BookControls({
  currentPage,
  totalPages,
  onPrev,
  onNext,
  isFlipping,
}) {
  const atStart = currentPage <= 0;
  const atEnd = currentPage >= totalPages - 1;

  return (
    <div className="book-controls">
      <button
        type="button"
        className="book-controls__btn"
        onClick={onPrev}
        disabled={atStart || isFlipping}
        aria-label="Previous page"
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M15 6l-6 6 6 6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>Previous</span>
      </button>

      <p className="book-controls__hint" aria-live="polite">
        {currentPage === 0
          ? "Tap to open the book"
          : currentPage === totalPages - 1
            ? "The end of our story"
            : "Swipe or tap to turn pages"}
      </p>

      <button
        type="button"
        className="book-controls__btn"
        onClick={onNext}
        disabled={atEnd || isFlipping}
        aria-label="Next page"
      >
        <span>Next</span>
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M9 6l6 6-6 6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}
