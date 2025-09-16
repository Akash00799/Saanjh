"use client";

import { memo, useMemo } from "react";

// Pre-computed styles for maximum performance
const HEADER_STYLES = {
  container: "mb-6 flex items-center justify-between",
  title: "text-3xl font-bold text-gray-900 mb-2",
  subtitle: "text-sm text-gray-600 mt-1",
  count: "text-sm text-gray-600",
  controls: "flex items-center gap-4",
  desktopControls: "hidden md:flex items-center gap-4",
  mobileControls: "md:hidden flex items-center gap-2",
};

// Main highly optimized PageHeader component
const PageHeader = memo(
  ({
    title,
    subtitle,
    count,
    children,
    className = "",
    showCount = true,
    ...props
  }) => {
    // Pre-computed header content for maximum performance
    const headerContent = useMemo(
      () => ({
        title: title || "Products",
        subtitle: subtitle || null,
        count: count || "0 products found",
      }),
      [title, subtitle, count]
    );

    return (
      <div className={`${HEADER_STYLES.container} ${className}`} {...props}>
        <div>
          <h1 className={HEADER_STYLES.title}>{headerContent.title}</h1>
          {headerContent.subtitle && (
            <p className={HEADER_STYLES.subtitle}>{headerContent.subtitle}</p>
          )}
        </div>

        <div className={HEADER_STYLES.controls}>
          {showCount && (
            <div className={HEADER_STYLES.count}>{headerContent.count}</div>
          )}

          {/* Desktop Controls */}
          <div className={HEADER_STYLES.desktopControls}>{children}</div>

          {/* Mobile Controls */}
          <div className={HEADER_STYLES.mobileControls}>{children}</div>
        </div>
      </div>
    );
  }
);

// Add display name for debugging
PageHeader.displayName = "PageHeader";

export default PageHeader;
