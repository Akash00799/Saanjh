"use client";

import { memo, useCallback } from "react";

// Pre-computed styles for maximum performance
const OVERLAY_STYLES = {
  container: "lg:hidden fixed inset-0 z-50 flex",
  backdrop: "fixed inset-0 bg-black bg-opacity-50",
  panel: "relative flex-1 flex flex-col max-w-xs w-full bg-white shadow-xl",
  header: "flex items-center justify-between p-4 border-b border-gray-200",
  title: "text-lg font-semibold text-gray-900",
  closeButton:
    "p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors duration-200",
  content: "flex-1 overflow-y-auto p-4",
  footer:
    "flex items-center justify-between p-4 border-t border-gray-200 bg-gray-50",
  applyButton:
    "flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200",
  clearButton:
    "px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors duration-200",
  closeIcon: "w-5 h-5",
  closeIconPath: "M6 18L18 6M6 6l12 12",
};

// Memoized close icon component for better performance
const CloseIcon = memo(({ className, iconPath }) => (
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
CloseIcon.displayName = "CloseIcon";

// Main highly optimized MobileFiltersOverlay component
const MobileFiltersOverlay = memo(
  ({
    isOpen,
    onClose,
    onApply,
    onClear,
    children,
    title = "Filters",
    className = "",
    ...props
  }) => {
    // Highly optimized close handler
    const handleClose = useCallback(
      (e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      },
      [onClose]
    );

    // Highly optimized apply handler
    const handleApply = useCallback(
      (e) => {
        onApply();
        onClose();
      },
      [onApply, onClose]
    );

    // Highly optimized clear handler
    const handleClear = useCallback(
      (e) => {
        onClear();
      },
      [onClear]
    );

    if (!isOpen) return null;

    return (
      <div className={`${OVERLAY_STYLES.container} ${className}`} {...props}>
        {/* Backdrop */}
        <div className={OVERLAY_STYLES.backdrop} onClick={handleClose} />

        {/* Panel */}
        <div className={OVERLAY_STYLES.panel}>
          {/* Header */}
          <div className={OVERLAY_STYLES.header}>
            <h2 className={OVERLAY_STYLES.title}>{title}</h2>
            <button
              onClick={onClose}
              className={OVERLAY_STYLES.closeButton}
              aria-label="Close filters"
            >
              <CloseIcon
                className={OVERLAY_STYLES.closeIcon}
                iconPath={OVERLAY_STYLES.closeIconPath}
              />
            </button>
          </div>

          {/* Content */}
          <div className={OVERLAY_STYLES.content}>{children}</div>

          {/* Footer */}
          <div className={OVERLAY_STYLES.footer}>
            <button
              onClick={handleClear}
              className={OVERLAY_STYLES.clearButton}
            >
              Clear All
            </button>
            <button
              onClick={handleApply}
              className={OVERLAY_STYLES.applyButton}
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    );
  }
);

// Add display name for debugging
MobileFiltersOverlay.displayName = "MobileFiltersOverlay";

export default MobileFiltersOverlay;
