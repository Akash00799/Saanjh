"use client";

import { useState, useMemo, useCallback, memo } from "react";

// Pre-computed constants for maximum performance
const CONSTANTS = {
  DEFAULT_TAB: "description",
  TAB_ANIMATION_DURATION: 200,
};

// Pre-computed styles for maximum performance
const STYLES = {
  container: "mt-16",
  tabNav: "border-b border-gray-200",
  tabList: "flex space-x-8",
  tabButton:
    "py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 cursor-pointer",
  tabButtonActive: "border-blue-500 text-blue-600",
  tabButtonInactive: "border-transparent text-gray-600 hover:text-gray-800",
  tabContent: "py-8",
  tabPanel: "prose max-w-none w-full",
};

// Pre-computed utility functions for maximum performance
const UTILS = {
  // Get tab button classes
  getTabButtonClasses: (isActive) =>
    `${STYLES.tabButton} ${
      isActive ? STYLES.tabButtonActive : STYLES.tabButtonInactive
    }`,

  // Validate tab ID
  isValidTab: (tabId, availableTabs) =>
    availableTabs.some((tab) => tab.id === tabId),

  // Get default tab
  getDefaultTab: (tabs) =>
    tabs.find((tab) => tab.default)?.id || tabs[0]?.id || CONSTANTS.DEFAULT_TAB,
};

// Highly optimized tab button component
const TabButton = memo(({ tab, isActive, onTabChange, disabled = false }) => {
  const handleClick = useCallback(() => {
    if (!disabled && onTabChange) {
      onTabChange(tab.id);
    }
  }, [tab.id, disabled, onTabChange]);

  const buttonClasses = useMemo(
    () => UTILS.getTabButtonClasses(isActive),
    [isActive]
  );

  return (
    <button
      onClick={handleClick}
      className={buttonClasses}
      disabled={disabled}
      aria-selected={isActive}
      aria-controls={`tabpanel-${tab.id}`}
      id={`tab-${tab.id}`}
      role="tab"
      type="button"
    >
      {tab.label}
    </button>
  );
});

// Main highly optimized ProductTabs component
const ProductTabs = memo(
  ({
    tabs = [],
    defaultTab = null,
    onTabChange = null,
    children = null,
    className = "",
    ...props
  }) => {
    // State management
    const [activeTab, setActiveTab] = useState(
      () => defaultTab || UTILS.getDefaultTab(tabs)
    );

    // Pre-computed tab data for maximum performance
    const availableTabs = useMemo(
      () => (Array.isArray(tabs) ? tabs : []),
      [tabs]
    );

    const currentTab = useMemo(
      () =>
        availableTabs.find((tab) => tab.id === activeTab) || availableTabs[0],
      [availableTabs, activeTab]
    );

    // Optimized event handlers
    const handleTabChange = useCallback(
      (tabId) => {
        if (UTILS.isValidTab(tabId, availableTabs)) {
          setActiveTab(tabId);
          if (onTabChange) {
            onTabChange(tabId, currentTab);
          }
        }
      },
      [availableTabs, onTabChange, currentTab]
    );

    // Safety check
    if (!availableTabs.length) {
      return (
        <div className={`${STYLES.container} ${className}`} {...props}>
          <div className="text-center py-8 text-gray-500">
            No tabs available
          </div>
        </div>
      );
    }

    return (
      <div className={`${STYLES.container} ${className}`} {...props}>
        {/* Tab Navigation */}
        <div className={STYLES.tabNav}>
          <nav className={STYLES.tabList} role="tablist">
            {availableTabs.map((tab) => (
              <TabButton
                key={tab.id}
                tab={tab}
                isActive={activeTab === tab.id}
                onTabChange={handleTabChange}
                disabled={tab.disabled}
              />
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className={STYLES.tabContent}>
          <div
            className={STYLES.tabPanel}
            id={`tabpanel-${activeTab}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeTab}`}
          >
            {children || currentTab?.content || (
              <div className="text-center py-8 text-gray-500">
                No content available for this tab
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
);

// Add display names for debugging
TabButton.displayName = "TabButton";
ProductTabs.displayName = "ProductTabs";

export default ProductTabs;
