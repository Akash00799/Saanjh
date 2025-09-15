"use client";

import { useEffect, useState } from "react";

export default function AutoScrollBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const banners = [
    {
      id: 1,
      left: "FREE SHIPPING ON LATEST PRODUCTS",
      center: "OFFER AVAILABLE TILL DATE",
      right: "GET 10% DISCOUNT ON SHOPPING 2999/-",
    },
    {
      id: 2,
      left: "NEW COLLECTION LAUNCHED",
      center: "LIMITED TIME OFFER",
      right: "BUY 2 GET 1 FREE ON ALL ITEMS",
    },
    {
      id: 3,
      left: "EXPRESS DELIVERY AVAILABLE",
      center: "SAME DAY SHIPPING",
      right: "CASH ON DELIVERY ACCEPTED",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length);
    }, 3000); // Change every 3 seconds

    return () => clearInterval(interval);
  }, [banners.length]);

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700">
      {/* Animated Banner Container */}
      <div
        className="flex transition-transform duration-1000 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {banners.map((banner, index) => (
          <div key={banner.id} className="w-full flex-shrink-0 py-3">
            <div className="max-w-7xl mx-auto px-4">
              <div className="flex flex-col sm:flex-row justify-between items-center text-white text-sm font-medium space-y-2 sm:space-y-0">
                <div className="text-center sm:text-left animate-pulse">
                  {banner.left}
                </div>
                <div className="text-center font-bold text-base">
                  {banner.center}
                </div>
                <div className="text-center sm:text-right animate-pulse">
                  {banner.right}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Decorative Green Shapes */}
      <div className="absolute top-0 right-0 h-full flex items-center">
        <div className="w-16 h-16 bg-green-500 transform rotate-45 opacity-80 mr-4"></div>
        <div className="w-12 h-12 bg-green-600 transform rotate-12 opacity-60 mr-8"></div>
      </div>

      {/* Progress Indicators */}
      <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {banners.map((_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentIndex ? "bg-white" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
