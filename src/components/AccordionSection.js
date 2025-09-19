"use client";

import { useMemo, useCallback, memo } from "react";

// Pre-computed constants for maximum performance
const CONSTANTS = {
  ANIMATION_DURATION: 200,
  DEFAULT_ICON_SIZE: "w-5 h-5",
  ICON_ROTATION: "rotate-180",
};

// Pre-computed styles for maximum performance
const STYLES = {
  container: "border-b border-gray-200 last:border-b-0",
  button:
    "w-full flex items-center justify-between py-4 px-1 text-left hover:bg-gray-50 transition-colors duration-200 cursor-pointer",
  title: "text-lg font-semibold text-gray-800",
  icon: "text-gray-500 transition-transform duration-200",
  iconRotated: "rotate-180",
  content: "pb-4 px-1",
  contentText: "text-gray-600 leading-relaxed mb-4",
  contentList: "space-y-3",
  listItem: "flex items-start space-x-3",
  listIcon: "w-5 h-5 text-green-500 mt-0.5 flex-shrink-0",
  listText: "text-gray-700 text-sm leading-relaxed",
};

// Pre-computed utility functions for maximum performance
const UTILS = {
  // Get icon classes
  getIconClasses: (isExpanded) =>
    `${CONSTANTS.DEFAULT_ICON_SIZE} ${STYLES.icon} ${
      isExpanded ? STYLES.iconRotated : ""
    }`,

  // Validate content
  validateContent: (content) => (typeof content === "string" ? content : ""),

  // Validate items
  validateItems: (items) => (Array.isArray(items) ? items : []),
};

// Highly optimized accordion section component
const AccordionSection = memo(
  ({
    title,
    content = null,
    items = null,
    isExpanded = false,
    onToggle = null,
    disabled = false,
    className = "",
    ...props
  }) => {
    // Pre-computed data for maximum performance
    const validatedContent = useMemo(
      () => UTILS.validateContent(content),
      [content]
    );

    const validatedItems = useMemo(() => UTILS.validateItems(items), [items]);

    const hasContent = useMemo(
      () => validatedContent.length > 0,
      [validatedContent]
    );

    const hasItems = useMemo(() => validatedItems.length > 0, [validatedItems]);

    const hasAnyContent = useMemo(
      () => hasContent || hasItems,
      [hasContent, hasItems]
    );

    // Optimized event handlers
    const handleToggle = useCallback(() => {
      if (!disabled && onToggle) {
        onToggle();
      }
    }, [disabled, onToggle]);

    const handleKeyDown = useCallback(
      (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleToggle();
        }
      },
      [handleToggle]
    );

    // Safety check
    if (!title) {
      return null;
    }

    return (
      <div className={`${STYLES.container} ${className}`} {...props}>
        <button
          onClick={handleToggle}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          className={STYLES.button}
          aria-expanded={isExpanded}
          aria-controls={`accordion-content-${title
            .replace(/\s+/g, "-")
            .toLowerCase()}`}
          type="button"
        >
          <h3 className={STYLES.title}>{title}</h3>
          <svg
            className={UTILS.getIconClasses(isExpanded)}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>

        {isExpanded && hasAnyContent && (
          <div
            className={STYLES.content}
            id={`accordion-content-${title.replace(/\s+/g, "-").toLowerCase()}`}
            role="region"
            aria-labelledby={`accordion-button-${title
              .replace(/\s+/g, "-")
              .toLowerCase()}`}
          >
            {hasContent && (
              <p className={STYLES.contentText}>{validatedContent}</p>
            )}

            {hasItems && (
              <ul className={STYLES.contentList}>
                {validatedItems.map((item, index) => (
                  <li key={index} className={STYLES.listItem}>
                    <svg
                      className={STYLES.listIcon}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className={STYLES.listText}>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    );
  }
);

// Add display name for debugging
AccordionSection.displayName = "AccordionSection";

export default AccordionSection;
