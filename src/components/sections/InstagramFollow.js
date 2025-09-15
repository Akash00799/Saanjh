"use client";

import { useState, memo, useCallback } from "react";

// Ultra-optimized constants
const SECTION_CLASSES = "py-16";
const CONTAINER_CLASSES = "max-w-7xl mx-auto px-4";
const HEADER_CLASSES = "text-left mb-12";
const TITLE_CONTAINER_CLASSES = "flex items-center mb-4";
const ACCENT_LINE_CLASSES = "w-1 h-8 bg-red-600 mr-4";
const TITLE_CLASSES = "text-3xl lg:text-4xl font-bold text-gray-800";
const SUBTITLE_CLASSES = "text-lg text-gray-600";
const CAROUSEL_CLASSES = "relative";
const ARROW_CLASSES =
  "absolute top-1/2 transform -translate-y-1/2 w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-300 transition-colors z-10 hidden lg:flex";
const LEFT_ARROW_CLASSES = "-left-16";
const RIGHT_ARROW_CLASSES = "-right-16";
const GRID_CLASSES =
  "grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 overflow-hidden";
const CARD_CLASSES =
  "group relative aspect-square bg-gray-100 rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1";
const IMAGE_CLASSES =
  "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300";
const OVERLAY_CLASSES =
  "absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center";
const ICON_CLASSES = "w-8 h-8 text-white";
const INFO_CLASSES =
  "absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300";
const TITLE_TEXT_CLASSES = "text-white text-sm font-semibold truncate";
const DESC_TEXT_CLASSES = "text-gray-200 text-xs truncate";

// Optimized Instagram posts data
const POSTS = [
  {
    id: 1,
    image: "/fabric1.png",
    title: "Cream Fabric Swirl",
    desc: "Soft, luxurious cream fabric showcasing elegant drape",
  },
  {
    id: 2,
    image: "/fabric2.jpg",
    title: "Fabric Swatches",
    desc: "Colorful fabric collection with floral patterns",
  },
  {
    id: 3,
    image: "/fabric3.jpg",
    title: "Yellow Saree",
    desc: "Traditional yellow saree with white embroidery",
  },
  {
    id: 4,
    image: "/fabric4.jpg",
    title: "Olive Green Fabric",
    desc: "Muted olive green fabric with smooth texture",
  },
  {
    id: 5,
    image: "/fabric5.jpg",
    title: "Golden Brown Textile",
    desc: "Rich golden-brown fabric with textured surface",
  },
  {
    id: 6,
    image: "/LC.jpg",
    title: "Yellow Kurta",
    desc: "Traditional yellow kurta with white embroidery",
  },
  {
    id: 7,
    image: "/CC.jpg",
    title: "Pastel Fabric Collection",
    desc: "Warm pastel tones with floral and geometric prints",
  },
];

// Instagram icon SVG path
const INSTAGRAM_ICON =
  "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z";

// Ultra-optimized navigation arrow component
const NavArrow = memo(({ direction, onClick }) => (
  <button
    onClick={onClick}
    className={`${ARROW_CLASSES} ${
      direction === "left" ? LEFT_ARROW_CLASSES : RIGHT_ARROW_CLASSES
    }`}
    style={{ display: "none" }}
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

// Ultra-optimized Instagram card component
const InstagramCard = memo(({ post }) => (
  <div className={CARD_CLASSES}>
    <div className="relative w-full h-full">
      <img src={post.image} alt={post.title} className={IMAGE_CLASSES} />

      <div className={OVERLAY_CLASSES}>
        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <svg className={ICON_CLASSES} fill="currentColor" viewBox="0 0 24 24">
            <path d={INSTAGRAM_ICON} />
          </svg>
        </div>
      </div>
    </div>

    <div className={INFO_CLASSES}>
      <h3 className={TITLE_TEXT_CLASSES}>{post.title}</h3>
      <p className={DESC_TEXT_CLASSES}>{post.desc}</p>
    </div>
  </div>
));

// Ultra-optimized posts grid component
const PostsGrid = memo(({ posts, currentSlide }) => (
  <div className={GRID_CLASSES}>
    {posts.slice(currentSlide, currentSlide + 7).map((post) => (
      <InstagramCard key={post.id} post={post} />
    ))}
  </div>
));

// Ultra-optimized header component
const SectionHeader = memo(() => (
  <div className={HEADER_CLASSES}>
    <div className={TITLE_CONTAINER_CLASSES}>
      <div className={ACCENT_LINE_CLASSES}></div>
      <h2 className={TITLE_CLASSES}>Follow us on Instagram @s</h2>
    </div>
    <p className={SUBTITLE_CLASSES}>Explore Our Most Popular Categories</p>
  </div>
));

// Main ultra-optimized component
function InstagramFollow() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % (POSTS.length - 3));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide(
      (prev) => (prev - 1 + (POSTS.length - 3)) % (POSTS.length - 3)
    );
  }, []);

  return (
    <section className={SECTION_CLASSES} style={{ backgroundColor: "#FFFFFF" }}>
      <div className={CONTAINER_CLASSES}>
        <SectionHeader />
        <div className={CAROUSEL_CLASSES}>
          <NavArrow direction="left" onClick={prevSlide} />
          <NavArrow direction="right" onClick={nextSlide} />
          <PostsGrid posts={POSTS} currentSlide={currentSlide} />
        </div>
      </div>
    </section>
  );
}

// Display names for debugging
NavArrow.displayName = "NavArrow";
InstagramCard.displayName = "InstagramCard";
PostsGrid.displayName = "PostsGrid";
SectionHeader.displayName = "SectionHeader";

export default memo(InstagramFollow);
