"use client";

import { useState, useEffect } from "react";

const ScrollArrow = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const [isAtBottom, setIsAtBottom] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      const scrollTop =
        window.pageYOffset || document.documentElement.scrollTop;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      // Check if at top (within 50px of top)
      const atTop = scrollTop < 50;
      setIsAtTop(atTop);

      // Check if at bottom (within 100px of bottom)
      const atBottom = scrollTop + windowHeight >= documentHeight - 100;
      setIsAtBottom(atBottom);

      // Show arrow when scrolled down more than 200px OR when at bottom
      if (scrollTop > 200 || atBottom) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    // Initial check
    toggleVisibility();

    // Add scroll event listener with throttling
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          toggleVisibility();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // Cleanup
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTarget = () => {
    if (isAtTop) {
      // If at top, scroll to bottom
      window.scrollTo({
        top: document.documentElement.scrollHeight - window.innerHeight,
        behavior: "smooth",
      });
    } else {
      // If not at top, scroll to top
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  if (!isVisible) {
    return null;
  }

  return (
    <button
      onClick={scrollToTarget}
      className="fixed bottom-6 right-6 z-50 group cursor-pointer"
      aria-label={isAtTop ? "Scroll to bottom" : "Scroll to top"}
    >
      <div className="relative">
        {/* Main Button - Attractive Gradient Circle */}
        <div className="w-14 h-14 bg-gradient-to-br from-white via-gray-50 to-gray-100 hover:from-gray-50 hover:via-gray-100 hover:to-gray-200 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center border border-gray-300 hover:border-gray-400 group-hover:rotate-3">
          {/* Arrow Icon - Gradient Chevron */}
          <svg
            className={`w-6 h-6 text-gray-700 group-hover:text-gray-900 transition-all duration-300 ${
              isAtTop ? "rotate-180" : "rotate-0"
            }`}
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z" />
          </svg>
        </div>

        {/* Ripple Effect */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500/30 to-purple-500/30 opacity-0 group-hover:opacity-100 group-hover:scale-150 transition-all duration-500"></div>

        {/* Water Ripple Effect - Ring 1 */}
        <div className="absolute inset-0 rounded-full border-2 border-blue-400/25 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-600"></div>

        {/* Water Ripple Effect - Ring 2 */}
        <div className="absolute inset-0 rounded-full border-2 border-blue-400/20 opacity-0 group-hover:opacity-100 group-hover:scale-125 transition-all duration-800 delay-100"></div>

        {/* Water Ripple Effect - Ring 3 */}
        <div className="absolute inset-0 rounded-full border-2 border-blue-400/15 opacity-0 group-hover:opacity-100 group-hover:scale-140 transition-all duration-1000 delay-200"></div>

        {/* Water Ripple Effect - Ring 4 */}
        <div className="absolute inset-0 rounded-full border-2 border-blue-400/10 opacity-0 group-hover:opacity-100 group-hover:scale-155 transition-all duration-1200 delay-300"></div>

        {/* Continuous Water Wave */}
        <div className="absolute inset-0 rounded-full border-2 border-blue-400/30 animate-ping opacity-0 group-hover:opacity-100"></div>
      </div>
    </button>
  );
};

export default ScrollArrow;
