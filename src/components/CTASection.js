"use client";

import { memo } from "react";
import Link from "next/link";

// Pre-computed styles for maximum performance
const STYLES = {
  ctaSection:
    "text-center bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-12 text-white",
  ctaTitle: "text-3xl font-bold mb-4",
  ctaDescription: "text-lg mb-8 opacity-90",
  ctaButtons: "flex flex-col sm:flex-row gap-4 justify-center",
  ctaButtonPrimary:
    "bg-white text-purple-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 cursor-pointer inline-flex items-center justify-center",
  ctaButtonSecondary:
    "border-2 border-white text-white hover:bg-white hover:text-purple-600 px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 cursor-pointer inline-flex items-center justify-center",
};

// Pre-computed constants
const CONSTANTS = {
  DEFAULT_TITLE: "Can't Find What You're Looking For?",
  DEFAULT_DESCRIPTION:
    "Explore our full product catalog or get in touch with our style experts",
  DEFAULT_PRIMARY_BUTTON: {
    text: "Browse All Products",
    href: "/products",
  },
  DEFAULT_SECONDARY_BUTTON: {
    text: "Contact Us",
    href: "/about",
  },
};

/**
 * Highly optimized Call-to-Action Section Component
 * Displays a CTA section with customizable title, description, and buttons
 */
const CTASection = memo(
  ({
    title = CONSTANTS.DEFAULT_TITLE,
    description = CONSTANTS.DEFAULT_DESCRIPTION,
    primaryButton = CONSTANTS.DEFAULT_PRIMARY_BUTTON,
    secondaryButton = CONSTANTS.DEFAULT_SECONDARY_BUTTON,
    showSecondaryButton = true,
    gradient = "from-purple-600 to-pink-600",
    className = "",
    ...props
  }) => {
    return (
      <div
        className={`${STYLES.ctaSection} bg-gradient-to-r ${gradient} ${className}`}
        {...props}
      >
        {/* CTA Title */}
        <h2 className={STYLES.ctaTitle}>{title}</h2>

        {/* CTA Description */}
        <p className={STYLES.ctaDescription}>{description}</p>

        {/* CTA Buttons */}
        <div className={STYLES.ctaButtons}>
          {/* Primary Button */}
          <Link href={primaryButton.href}>
            <button
              className={`${STYLES.ctaButtonPrimary} cta-button-primary`}
              style={{ color: "#7c3aed", fontWeight: "600" }}
            >
              {primaryButton.text}
            </button>
          </Link>

          {/* Secondary Button */}
          {showSecondaryButton && (
            <Link href={secondaryButton.href}>
              <button
                className={`${STYLES.ctaButtonSecondary} cta-button-secondary`}
                style={{ color: "white", fontWeight: "600" }}
              >
                {secondaryButton.text}
              </button>
            </Link>
          )}
        </div>

        {/* Custom CSS to ensure text visibility */}
        <style jsx>{`
          .cta-button-primary {
            color: #7c3aed !important;
            font-weight: 600 !important;
          }

          .cta-button-primary:hover {
            color: #7c3aed !important;
          }

          .cta-button-secondary {
            color: white !important;
            font-weight: 600 !important;
          }

          .cta-button-secondary:hover {
            color: #7c3aed !important;
          }
        `}</style>
      </div>
    );
  }
);

CTASection.displayName = "CTASection";

export default CTASection;
