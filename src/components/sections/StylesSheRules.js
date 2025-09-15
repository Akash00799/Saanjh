"use client";

import { memo, useMemo } from "react";
import Image from "next/image";

// Constants - extracted for better performance
const BACKGROUND_COLOR = "#F3EFECC2";
const PANELS_CONFIG = [
  {
    id: "linen",
    title: "Linen Collections",
    headerColor: "bg-[#04465E]",
    imageSrc: "/LC.jpg",
    alt: "Linen Collection Model",
  },
  {
    id: "cotton",
    title: "Cotton Comforts",
    headerColor: "bg-[#8B1538]",
    imageSrc: "/CC.jpg",
    alt: "Cotton Collection Model",
  },
  {
    id: "rayon",
    title: "Everyday Rayon",
    headerColor: "bg-[#8B4513]",
    imageSrc: "/ER.jpg",
    alt: "Rayon Collection Model",
  },
];

// Memoized header component
const SectionHeader = memo(() => (
  <div className="text-center mb-12">
    <h2 className="text-4xl lg:text-5xl font-bold text-black mb-4 tracking-wide">
      The Styles She Rules
    </h2>
  </div>
));

// Memoized panel header component
const PanelHeader = memo(({ title, headerColor }) => (
  <div className={`${headerColor} py-4 px-6 relative z-10`}>
    <h3 className="text-white text-lg font-semibold text-center tracking-wide">
      {title}
    </h3>
  </div>
));

// Memoized panel image component
const PanelImage = memo(({ imageSrc, alt, priority }) => (
  <div className="relative h-[500px] bg-gray-100">
    <Image
      src={imageSrc}
      alt={alt}
      fill
      className="object-cover object-center"
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 33vw"
      priority={priority}
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
  </div>
));

// Memoized style panel component
const StylePanel = memo(({ panel, index }) => (
  <div className="group relative overflow-hidden">
    <PanelHeader title={panel.title} headerColor={panel.headerColor} />
    <PanelImage
      imageSrc={panel.imageSrc}
      alt={panel.alt}
      priority={index === 0}
    />
  </div>
));

// Memoized panels grid component
const PanelsGrid = memo(({ panels }) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    {panels.map((panel, index) => (
      <StylePanel key={panel.id} panel={panel} index={index} />
    ))}
  </div>
));

// Main optimized component
function StylesSheRules() {
  // Memoized styles for better performance
  const sectionStyle = useMemo(
    () => ({ backgroundColor: BACKGROUND_COLOR }),
    []
  );

  return (
    <section className="py-16" style={sectionStyle}>
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeader />
        <PanelsGrid panels={PANELS_CONFIG} />
      </div>
    </section>
  );
}

// Add display names for debugging
SectionHeader.displayName = "SectionHeader";
PanelHeader.displayName = "PanelHeader";
PanelImage.displayName = "PanelImage";
StylePanel.displayName = "StylePanel";
PanelsGrid.displayName = "PanelsGrid";

export default memo(StylesSheRules);
