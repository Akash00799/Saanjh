"use client";

import { memo, useCallback, useMemo } from "react";

// Pre-computed constants for maximum performance
const CONSTANTS = {
  SORT_OPTIONS: [
    { value: "popularity", label: "Sort by: Popularity" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "rating", label: "Rating" },
    { value: "newest", label: "Newest" },
  ],
  DEFAULT_SORT: "popularity",
};

// Pre-computed styles for maximum performance
const DROPDOWN_STYLES = {
  container: "relative",
  select:
    "appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200",
  iconContainer:
    "absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none",
  icon: "w-4 h-4 text-gray-400",
  iconPath: "M19 9l-7 7-7-7",
};

// Memoized dropdown icon component for better performance
const DropdownIcon = memo(({ className, iconPath }) => (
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
DropdownIcon.displayName = "DropdownIcon";

// Main highly optimized SortDropdown component
const SortDropdown = memo(
  ({
    sortBy = CONSTANTS.DEFAULT_SORT,
    onSortChange,
    options = CONSTANTS.SORT_OPTIONS,
    className = "",
    placeholder = "Sort by",
    disabled = false,
    ...props
  }) => {
    // Pre-computed sort options for maximum performance
    const sortOptions = useMemo(() => options, [options]);

    // Highly optimized sort change handler
    const handleSortChange = useCallback(
      (e) => {
        onSortChange(e.target.value);
      },
      [onSortChange]
    );

    return (
      <div className={`${DROPDOWN_STYLES.container} ${className}`}>
        <select
          value={sortBy}
          onChange={handleSortChange}
          className={DROPDOWN_STYLES.select}
          disabled={disabled}
          aria-label={placeholder}
          {...props}
        >
          {sortOptions.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <div className={DROPDOWN_STYLES.iconContainer}>
          <DropdownIcon
            className={DROPDOWN_STYLES.icon}
            iconPath={DROPDOWN_STYLES.iconPath}
          />
        </div>
      </div>
    );
  }
);

// Add display name for debugging
SortDropdown.displayName = "SortDropdown";

export default SortDropdown;
