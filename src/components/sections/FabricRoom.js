"use client";

import { useState, memo, useCallback } from "react";

// Ultra-optimized constants
const SECTION_CLASSES = "py-16";
const CONTAINER_CLASSES = "max-w-7xl mx-auto px-4";
const BANNER_HEIGHT = "h-80";
const CARD_HEIGHT = "h-64";

// Optimized fabric types configuration
const FABRIC_TYPES = [
  { id: 1, name: "SILK", imageSrc: "/fabric1.png" },
  { id: 2, name: "COTTON", imageSrc: "/fabric2.jpg" },
  { id: 3, name: "JACQUARD", imageSrc: "/fabric3.jpg" },
  { id: 4, name: "LINEN", imageSrc: "/fabric4.jpg" },
  { id: 5, name: "BROCADE", imageSrc: "/fabric5.jpg" },
];

// Ultra-optimized section header
const SectionHeader = memo(() => (
  <div className="text-center mb-12">
    <h2 className="text-4xl lg:text-5xl font-bold text-black mb-4">
      The Fabric Room
    </h2>
  </div>
));

// Ultra-optimized navigation arrow
const NavArrow = memo(({ direction, onClick }) => (
  <button
    onClick={onClick}
    className={`absolute ${
      direction === "left" ? "left-4" : "right-4"
    } top-1/2 transform -translate-y-1/2 w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center text-gray-700 hover:bg-gray-400 transition-colors z-10`}
  >
    <svg
      className="w-6 h-6"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d={direction === "left" ? "M15 19l-7-7 7-7" : "M9 5l7 7-7 7"}
      />
    </svg>
  </button>
));

// Ultra-optimized fabric card
const FabricCard = memo(({ fabric }) => (
  <div className="group relative bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
    <div className={`relative ${CARD_HEIGHT}`}>
      <img
        src={fabric.imageSrc}
        alt={fabric.name}
        className="w-full h-full object-cover object-center"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
        }}
      />
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
        <h3 className="text-white text-lg font-bold uppercase text-center">
          {fabric.name}
        </h3>
      </div>
    </div>
  </div>
));

// Ultra-optimized floating element
const FloatingElement = memo(({ className, animationDelay }) => (
  <div className={className} style={{ animationDelay }}></div>
));

// Ultra-optimized banner
const FabricBanner = memo(() => (
  <div className="relative mb-16 group">
    <div
      className={`relative ${BANNER_HEIGHT} rounded-2xl overflow-hidden cursor-pointer`}
    >
      <img
        src="/fabricbanner.jpg"
        alt="The Fabric Room"
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
      <div className="absolute inset-0 overflow-hidden">
        <FloatingElement
          className="absolute top-16 right-12 w-8 h-8 bg-white/15 rounded-full animate-bounce group-hover:scale-150 group-hover:bg-white/25 transition-all duration-500"
          animationDelay="0.5s"
        />
        <FloatingElement
          className="absolute bottom-20 left-16 w-10 h-10 bg-white/10 rounded-full animate-pulse group-hover:scale-125 group-hover:bg-white/20 transition-all duration-500"
          animationDelay="1s"
        />
        <FloatingElement
          className="absolute bottom-12 right-8 w-6 h-6 bg-white/20 rounded-full animate-bounce group-hover:scale-150 group-hover:bg-white/30 transition-all duration-500"
          animationDelay="1.5s"
        />
      </div>
    </div>
  </div>
));

// Ultra-optimized fabric grid
const FabricGrid = memo(({ fabrics }) => (
  <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
    {fabrics.map((fabric) => (
      <FabricCard key={fabric.id} fabric={fabric} />
    ))}
  </div>
));

// Ultra-optimized carousel container
const CarouselContainer = memo(({ fabrics, onPrevSlide, onNextSlide }) => (
  <div className="relative">
    <NavArrow direction="left" onClick={onPrevSlide} />
    <NavArrow direction="right" onClick={onNextSlide} />
    <FabricGrid fabrics={fabrics} />
  </div>
));

// Main optimized component
function FabricRoom() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % FABRIC_TYPES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide(
      (prev) => (prev - 1 + FABRIC_TYPES.length) % FABRIC_TYPES.length
    );
  }, []);

  return (
    <section
      className={SECTION_CLASSES}
      style={{ backgroundColor: "#F3EFECC2" }}
    >
      <div className={CONTAINER_CLASSES}>
        <SectionHeader />
        <FabricBanner />
        <CarouselContainer
          fabrics={FABRIC_TYPES}
          onPrevSlide={prevSlide}
          onNextSlide={nextSlide}
        />
      </div>
    </section>
  );
}

// Ultra-optimized display names
SectionHeader.displayName = "SectionHeader";
NavArrow.displayName = "NavArrow";
FabricCard.displayName = "FabricCard";
FloatingElement.displayName = "FloatingElement";
FabricBanner.displayName = "FabricBanner";
FabricGrid.displayName = "FabricGrid";
CarouselContainer.displayName = "CarouselContainer";

export default memo(FabricRoom);
