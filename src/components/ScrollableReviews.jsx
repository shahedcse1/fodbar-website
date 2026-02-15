import React, { useEffect, useRef } from 'react';
import { translations } from '../App';

const ScrollableReviews = ({ language }) => {
  const scrollRef = useRef(null);
  const t = translations[language];

  const reviews = [
    t.reviews.review1,
    t.reviews.review2,
    t.reviews.review3,
    t.reviews.review1, // Duplicate for seamless loop
    t.reviews.review2,
    t.reviews.review3
  ];

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let scrollAmount = 0;
    const scrollSpeed = 0.5;

    const scroll = () => {
      scrollAmount += scrollSpeed;
      if (scrollContainer) {
        scrollContainer.scrollLeft = scrollAmount;
        
        // Reset scroll when halfway through (seamless loop)
        if (scrollAmount >= scrollContainer.scrollWidth / 2) {
          scrollAmount = 0;
        }
      }
    };

    const intervalId = setInterval(scroll, 20);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="relative overflow-hidden">
      <div
        ref={scrollRef}
        className="flex space-x-6 overflow-x-hidden scrollbar-hide"
        style={{ scrollBehavior: 'auto' }}
      >
        {reviews.map((review, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-80 bg-white p-8 rounded-xl shadow-lg border border-gray-100"
          >
            <div className="text-emerald-600 text-5xl mb-4 font-serif">"</div>
            <p className="text-gray-700 mb-6 italic leading-relaxed">{review.text}</p>
            <div className="border-t pt-4">
              <p className="font-bold text-gray-900">{review.author}</p>
              <p className="text-gray-600 text-sm">{review.company}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScrollableReviews;
