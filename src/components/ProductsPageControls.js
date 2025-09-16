"use client";

import { memo, useCallback, useMemo } from "react";
import ViewToggle from "./ViewToggle";
import SortDropdown from "./SortDropdown";
import FilterButton from "./FilterButton";
import MobileFiltersOverlay from "./MobileFiltersOverlay";

// Pre-computed constants for maximum performance
const CONSTANTS = {
  SORT_OPTIONS: [
    { value: "popularity", label: "Sort by: Popularity" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "rating", label: "Rating" },
    { value: "newest", label: "Newest" },
  ],
  VIEW_MODES: {
    grid: "grid",
    list: "list",
  },
};

// Pre-computed styles for maximum performance
const CONTROLS_STYLES = {
  container: "flex items-center gap-4",
  desktopControls: "hidden md:flex items-center gap-4",
  mobileControls: "md:hidden flex items-center gap-2",
};

// Main highly optimized ProductsPageControls component
const ProductsPageControls = memo(
  ({
    viewMode,
    onViewModeChange,
    sortBy,
    onSortChange,
    onToggleMobileFilters,
    showMobileFilters,
    onApplyFilters,
    onClearFilters,
    children, // For ProductFilters component
    className = "",
    ...props
  }) => {
    // Highly optimized view mode change handler
    const handleViewModeChange = useCallback(
      (mode) => {
        onViewModeChange(mode);
      },
      [onViewModeChange]
    );

    // Highly optimized sort change handler
    const handleSortChange = useCallback(
      (value) => {
        onSortChange(value);
      },
      [onSortChange]
    );

    // Highly optimized mobile filters toggle handler
    const handleToggleMobileFilters = useCallback(() => {
      onToggleMobileFilters();
    }, [onToggleMobileFilters]);

    // Highly optimized apply filters handler
    const handleApplyFilters = useCallback(() => {
      onApplyFilters();
    }, [onApplyFilters]);

    // Highly optimized clear filters handler
    const handleClearFilters = useCallback(() => {
      onClearFilters();
    }, [onClearFilters]);

    // Pre-computed sort options for maximum performance
    const sortOptions = useMemo(() => CONSTANTS.SORT_OPTIONS, []);

    return (
      <>
        <div className={`${CONTROLS_STYLES.container} ${className}`} {...props}>
          {/* Desktop Controls */}
          <div className={CONTROLS_STYLES.desktopControls}>
            <ViewToggle
              viewMode={viewMode}
              onViewModeChange={handleViewModeChange}
            />
            <SortDropdown
              sortBy={sortBy}
              onSortChange={handleSortChange}
              options={sortOptions}
            />
            <FilterButton
              onClick={handleToggleMobileFilters}
              variant="desktop"
            />
          </div>

          {/* Mobile Controls */}
          <div className={CONTROLS_STYLES.mobileControls}>
            <FilterButton
              onClick={handleToggleMobileFilters}
              variant="mobile"
              showText={true}
            />
          </div>
        </div>

        {/* Mobile Filters Overlay */}
        <MobileFiltersOverlay
          isOpen={showMobileFilters}
          onClose={handleToggleMobileFilters}
          onApply={handleApplyFilters}
          onClear={handleClearFilters}
          title="Filters"
        >
          {children}
        </MobileFiltersOverlay>
      </>
    );
  }
);

// Add display name for debugging
ProductsPageControls.displayName = "ProductsPageControls";

export default ProductsPageControls;
