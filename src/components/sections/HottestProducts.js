"use client";

import { memo, useMemo } from "react";
import Image from "next/image";

// Ultra-optimized constants
const BACKGROUND_COLOR = "#8814314A";
const HEIGHTS = { BANNER: "h-96", CARD: "h-80" };
const GRID_CLASSES = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6";
const CONTAINER_CLASSES = "max-w-7xl mx-auto px-4";
const SECTION_CLASSES = "py-16";

// Optimized cards configuration
const CARDS_CONFIG = [
  {
    id: "dresses",
    title: "PRETTY DRESSES",
    offer: "MIN 30% OFF",
    imageSrc: "/Banner17.jpg",
    alt: "Pretty Dresses Model",
  },
  {
    id: "kurtis",
    title: "PRETTY KURTIS",
    offer: "MIN 30% OFF",
    imageSrc: "/Banner18.jpg",
    alt: "Pretty Kurtis Model",
  },
  {
    id: "sarees",
    title: "PRETTY SAREES",
    offer: "MIN 30% OFF",
    imageSrc: "/Banner19.jpg",
    alt: "Pretty Sarees Model",
  },
  {
    id: "drapes",
    title: "PRETTY DRAPES",
    offer: "MIN 30% OFF",
    imageSrc: "/Banner20.jpg",
    alt: "Pretty Drapes Model",
  },
];

// Ultra-optimized section header
const SectionHeader = memo(() => (
  <div className="text-center mb-8">
    <h2 className="text-2xl lg:text-3xl font-semibold text-black">
      Hottest Products on offer
    </h2>
  </div>
));

// Ultra-optimized main banner
const MainBanner = memo(() => (
  <div className="relative rounded-lg mb-12 overflow-hidden group cursor-pointer">
    <div className={`relative w-full ${HEIGHTS.BANNER}`}>
      <Image
        src="/Banner16.jpg"
        alt="Main Banner with Models"
        fill
        className="object-cover object-center transition-transform duration-1000 group-hover:scale-105"
        sizes="100vw"
        priority
      />

      {/* Animated overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 via-pink-600/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

      {/* Shine effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
    </div>
  </div>
));

// Ultra-optimized text overlay
const TextOverlay = memo(({ title, offer }) => (
  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
    <h3 className="text-white text-xl font-bold mb-1">{title}</h3>
    <p className="text-white text-sm font-medium">{offer}</p>
  </div>
));

// Ultra-optimized product card
const ProductCard = memo(({ card, index }) => (
  <div className="group relative bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 hover:scale-105 cursor-pointer">
    <div className={`relative ${HEIGHTS.CARD} overflow-hidden`}>
      <Image
        src={card.imageSrc}
        alt={card.alt}
        fill
        className="object-cover object-center transition-transform duration-700 group-hover:scale-110"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 25vw, 25vw"
        priority={index === 0}
      />

      {/* Enhanced overlay with gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Animated border effect */}
      <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/30 transition-all duration-500 rounded-xl" />

      <TextOverlay title={card.title} offer={card.offer} />
    </div>
  </div>
));

// Ultra-optimized cards grid
const CardsGrid = memo(({ cards }) => (
  <div className={GRID_CLASSES}>
    {cards.map((card, index) => (
      <ProductCard key={card.id} card={card} index={index} />
    ))}
  </div>
));

// Ultra-optimized main component
function HottestProducts() {
  // Ultra-optimized memoized styles
  const sectionStyle = useMemo(
    () => ({ backgroundColor: BACKGROUND_COLOR }),
    []
  );

  // Ultra-optimized memoized content with stable references
  const content = useMemo(
    () => (
      <>
        <SectionHeader />
        <MainBanner />
        <CardsGrid cards={CARDS_CONFIG} />
      </>
    ),
    []
  );

  return (
    <section className={SECTION_CLASSES} style={sectionStyle}>
      <div className={CONTAINER_CLASSES}>{content}</div>
    </section>
  );
}

// Ultra-optimized display names
SectionHeader.displayName = "SectionHeader";
MainBanner.displayName = "MainBanner";
TextOverlay.displayName = "TextOverlay";
ProductCard.displayName = "ProductCard";
CardsGrid.displayName = "CardsGrid";

export default memo(HottestProducts);
