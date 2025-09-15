"use client";

import { memo } from "react";

// Ultra-optimized constants
const SECTION_CLASSES = "py-16 w-full";
const CONTAINER_CLASSES =
  "w-full p-8 bg-[#F3EFECC2] shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1),0_-2px_4px_-1px_rgba(0,0,0,0.06),0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-1px_rgba(0,0,0,0.06)]";
const GRID_CLASSES = "flex justify-between items-center w-full";
const CARD_CLASSES = "flex items-center space-x-4";
const ICON_CLASSES = "text-gray-700 flex-shrink-0 w-8 h-8";
const TEXT_CLASSES = "space-y-1";
const TITLE_CLASSES = "text-lg font-bold text-gray-800";
const DESC_CLASSES = "text-sm text-gray-600";

// Optimized service benefits data
const BENEFITS = [
  {
    id: 1,
    title: "High Quality",
    desc: "crafted from top materials",
    icon: "star",
  },
  { id: 2, title: "Warranty Protection", desc: "Over 2 years", icon: "shield" },
  { id: 3, title: "Free Shipping", desc: "Order over 150 $", icon: "truck" },
  { id: 4, title: "24 / 7 Support", desc: "Dedicated support", icon: "phone" },
];

// Ultra-optimized icon component
const Icon = memo(({ type }) => {
  const icons = {
    star: (
      <path
        strokeWidth={1.5}
        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
      />
    ),
    shield: (
      <>
        <circle cx="12" cy="12" r="10" strokeWidth={1.5} />
        <path strokeWidth={1.5} d="M9 12l2 2 4-4" />
      </>
    ),
    truck: (
      <path
        strokeWidth={1.5}
        d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
      />
    ),
    phone: (
      <path
        strokeWidth={1.5}
        d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"
      />
    ),
  };

  return (
    <svg
      className={ICON_CLASSES}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      {icons[type]}
    </svg>
  );
});

// Ultra-optimized benefit card
const BenefitCard = memo(({ benefit }) => (
  <div className={CARD_CLASSES}>
    <Icon type={benefit.icon} />
    <div className={TEXT_CLASSES}>
      <h3 className={TITLE_CLASSES}>{benefit.title}</h3>
      <p className={DESC_CLASSES}>{benefit.desc}</p>
    </div>
  </div>
));

// Ultra-optimized benefits grid
const BenefitsGrid = memo(() => (
  <div className={GRID_CLASSES}>
    {BENEFITS.map((benefit) => (
      <BenefitCard key={benefit.id} benefit={benefit} />
    ))}
  </div>
));

// Main ultra-optimized component
function ServiceBenefits() {
  return (
    <section
      className={`${SECTION_CLASSES} hidden md:block`}
      style={{ backgroundColor: "#F3EFECC2" }}
    >
      <div className={CONTAINER_CLASSES}>
        <BenefitsGrid />
      </div>
    </section>
  );
}

// Display names for debugging
Icon.displayName = "Icon";
BenefitCard.displayName = "BenefitCard";
BenefitsGrid.displayName = "BenefitsGrid";

export default memo(ServiceBenefits);
