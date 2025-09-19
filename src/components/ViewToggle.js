"use client";

import { memo, useCallback, useMemo } from "react";

// Pre-computed constants for maximum performance
const CONSTANTS = {
  VIEW_MODES: {
    grid: "grid",
    list: "list",
  },
  ICONS: {
    list: "M4 6h16M4 10h16M4 14h16M4 18h16",
    grid: "M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z",
  },
};

// Pre-computed styles for maximum performance
const TOGGLE_STYLES = {
  container:
    "flex items-center border border-gray-300 rounded-lg overflow-hidden",
  button: "p-2 transition-colors duration-200 cursor-pointer",
  buttonActive: "bg-gray-100 text-gray-900",
  buttonInactive: "bg-white text-gray-500 hover:text-gray-700",
  icon: "w-4 h-4",
};

// Memoized SVG icon component for better performance
const ToggleIcon = memo(({ iconPath, className }) => (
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
ToggleIcon.displayName = "ToggleIcon";

// Pre-computed view toggle buttons for maximum performance
const getViewToggleButtons = (viewMode) => [
  {
    mode: CONSTANTS.VIEW_MODES.list,
    label: "List",
    isActive: viewMode === CONSTANTS.VIEW_MODES.list,
    icon: CONSTANTS.ICONS.list,
  },
  {
    mode: CONSTANTS.VIEW_MODES.grid,
    label: "Grid",
    isActive: viewMode === CONSTANTS.VIEW_MODES.grid,
    icon: CONSTANTS.ICONS.grid,
  },
];

// Main highly optimized ViewToggle component
const ViewToggle = memo(({ viewMode, onViewModeChange, className = "" }) => {
  // Pre-computed view toggle buttons for maximum performance
  const viewToggleButtons = useMemo(
    () => getViewToggleButtons(viewMode),
    [viewMode]
  );

  // Highly optimized view mode change handler
  const handleViewModeChange = useCallback(
    (mode) => {
      onViewModeChange(mode);
    },
    [onViewModeChange]
  );

  return (
    <div className={`${TOGGLE_STYLES.container} ${className}`}>
      {viewToggleButtons.map(({ mode, label, isActive, icon }) => (
        <button
          key={mode}
          onClick={() => handleViewModeChange(mode)}
          className={`${TOGGLE_STYLES.button} ${
            isActive ? TOGGLE_STYLES.buttonActive : TOGGLE_STYLES.buttonInactive
          }`}
          title={`${label} View`}
          aria-label={`Switch to ${label} View`}
          aria-pressed={isActive}
        >
          <ToggleIcon iconPath={icon} className={TOGGLE_STYLES.icon} />
        </button>
      ))}
    </div>
  );
});

// Add display name for debugging
ViewToggle.displayName = "ViewToggle";

export default ViewToggle;
