"use client";

import { memo, useCallback, useMemo } from "react";

// Pre-computed constants for maximum performance
const CONSTANTS = {
  FILTER_ICON:
    "M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z",
  MOBILE_FILTER_ICON:
    "M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z",
};

// Pre-computed styles for maximum performance
const BUTTON_STYLES = {
  desktop:
    "p-2 border border-gray-300 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-50 transition-colors duration-200 cursor-pointer",
  mobile:
    "flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 cursor-pointer",
  icon: "w-4 h-4",
};

// Memoized filter icon component for better performance
const FilterIcon = memo(({ className, iconPath }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d={iconPath}
    />
  </svg>
));
FilterIcon.displayName = "FilterIcon";

// Main highly optimized FilterButton component
const FilterButton = memo(
  ({
    onClick,
    variant = "desktop", // "desktop" or "mobile"
    className = "",
    title = "Filters",
    showText = false,
    disabled = false,
    ...props
  }) => {
    // Highly optimized click handler
    const handleClick = useCallback(
      (e) => {
        if (!disabled && onClick) {
          onClick(e);
        }
      },
      [onClick, disabled]
    );

    // Pre-computed button classes for maximum performance
    const buttonClasses = useMemo(() => {
      const baseClasses =
        variant === "mobile" ? BUTTON_STYLES.mobile : BUTTON_STYLES.desktop;
      const disabledClasses = disabled ? "opacity-50 cursor-not-allowed" : "";
      return `${baseClasses} ${disabledClasses} ${className}`.trim();
    }, [variant, disabled, className]);

    // Pre-computed icon path for maximum performance
    const iconPath = useMemo(
      () =>
        variant === "mobile"
          ? CONSTANTS.MOBILE_FILTER_ICON
          : CONSTANTS.FILTER_ICON,
      [variant]
    );

    return (
      <button
        onClick={handleClick}
        className={buttonClasses}
        title={title}
        aria-label={title}
        disabled={disabled}
        {...props}
      >
        <FilterIcon className={BUTTON_STYLES.icon} iconPath={iconPath} />
        {showText && <span>Filters</span>}
      </button>
    );
  }
);

// Add display name for debugging
FilterButton.displayName = "FilterButton";

export default FilterButton;
