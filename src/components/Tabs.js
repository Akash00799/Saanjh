import { forwardRef, memo, useMemo, useCallback, useState } from "react";
import { cn } from "@/lib/utils";

// Pre-computed styles for better performance
const TABS_VARIANTS = {
  default: "border-b border-gray-200",
  pills: "bg-gray-100 p-1 rounded-lg",
  underline: "border-b-2 border-gray-200",
  cards: "bg-white border border-gray-200 rounded-lg shadow-sm",
};

const TABS_SIZES = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-sm",
  lg: "px-6 py-3 text-base",
};

const TAB_VARIANTS = {
  default: "text-gray-500 hover:text-gray-700 hover:border-gray-300",
  active: "text-blue-600 border-blue-500",
  disabled: "text-gray-400 cursor-not-allowed",
};

const BASE_TABS_STYLES = "flex";
const BASE_TAB_STYLES =
  "flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2";

// Memoized Tab component
const Tab = memo(
  forwardRef(
    (
      {
        children,
        isActive = false,
        isDisabled = false,
        variant = "default",
        size = "md",
        className = "",
        onClick,
        ...props
      },
      ref
    ) => {
      // Memoize tab styles
      const tabStyles = useMemo(() => {
        const sizeStyle = TABS_SIZES[size];
        const stateStyle = isDisabled
          ? TAB_VARIANTS.disabled
          : isActive
          ? TAB_VARIANTS.active
          : TAB_VARIANTS.default;

        return cn(BASE_TAB_STYLES, sizeStyle, stateStyle, className);
      }, [size, isDisabled, isActive, className]);

      const handleClick = useCallback(() => {
        if (!isDisabled) {
          onClick?.();
        }
      }, [isDisabled, onClick]);

      return (
        <button
          ref={ref}
          className={tabStyles}
          onClick={handleClick}
          disabled={isDisabled}
          role="tab"
          aria-selected={isActive}
          {...props}
        >
          {children}
        </button>
      );
    }
  )
);

Tab.displayName = "Tab";

// Memoized TabList component
const TabList = memo(
  forwardRef(
    ({ children, variant = "default", className = "", ...props }, ref) => {
      // Memoize tab list styles
      const tabListStyles = useMemo(() => {
        const variantStyle = TABS_VARIANTS[variant];

        return cn(BASE_TABS_STYLES, variantStyle, className);
      }, [variant, className]);

      return (
        <div ref={ref} className={tabListStyles} role="tablist" {...props}>
          {children}
        </div>
      );
    }
  )
);

TabList.displayName = "TabList";

// Memoized TabPanel component
const TabPanel = memo(
  forwardRef(
    ({ children, isActive = false, className = "", ...props }, ref) => {
      if (!isActive) return null;

      return (
        <div
          ref={ref}
          className={cn("p-4", className)}
          role="tabpanel"
          {...props}
        >
          {children}
        </div>
      );
    }
  )
);

TabPanel.displayName = "TabPanel";

// Memoized Tabs component
const Tabs = memo(
  forwardRef(
    ({ children, variant = "default", className = "", ...props }, ref) => {
      return (
        <div ref={ref} className={cn("w-full", className)} {...props}>
          {children}
        </div>
      );
    }
  )
);

Tabs.displayName = "Tabs";

// Memoized ControlledTabs component
const ControlledTabs = memo(
  forwardRef(
    (
      {
        tabs = [],
        activeTab,
        onTabChange,
        variant = "default",
        size = "md",
        className = "",
        ...props
      },
      ref
    ) => {
      // Memoize tab list styles
      const tabListStyles = useMemo(() => {
        const variantStyle = TABS_VARIANTS[variant];

        return cn(BASE_TABS_STYLES, variantStyle);
      }, [variant]);

      return (
        <Tabs ref={ref} className={className} {...props}>
          <TabList variant={variant}>
            {tabs.map((tab) => (
              <Tab
                key={tab.id}
                isActive={activeTab === tab.id}
                isDisabled={tab.disabled}
                variant={variant}
                size={size}
                onClick={() => onTabChange?.(tab.id)}
              >
                {tab.label}
              </Tab>
            ))}
          </TabList>

          {tabs.map((tab) => (
            <TabPanel key={tab.id} isActive={activeTab === tab.id}>
              {tab.content}
            </TabPanel>
          ))}
        </Tabs>
      );
    }
  )
);

ControlledTabs.displayName = "ControlledTabs";

// Memoized ProductTabs component
const ProductTabs = memo(
  forwardRef(({ product, className = "", ...props }, ref) => {
    const [activeTab, setActiveTab] = useState("description");

    // Memoize tabs data
    const tabs = useMemo(
      () => [
        {
          id: "description",
          label: "Description",
          content: (
            <div className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                {product.description || "No description available."}
              </p>
              {product.features && product.features.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Key Features:
                  </h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-600">
                    {product.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ),
        },
        {
          id: "reviews",
          label: `Reviews (${product.reviews?.length || 0})`,
          content: (
            <div className="space-y-4">
              {product.reviews && product.reviews.length > 0 ? (
                <div className="space-y-4">
                  {product.reviews.map((review, index) => (
                    <div
                      key={index}
                      className="border-b border-gray-200 pb-4 last:border-b-0"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium text-gray-900">
                            {review.name}
                          </span>
                          <div className="flex items-center">
                            {Array.from({ length: 5 }, (_, i) => (
                              <svg
                                key={i}
                                className={`w-4 h-4 ${
                                  i < review.rating
                                    ? "text-yellow-400"
                                    : "text-gray-300"
                                }`}
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                        </div>
                        <span className="text-sm text-gray-500">
                          {review.date}
                        </span>
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-8">
                  No reviews yet.
                </p>
              )}
            </div>
          ),
        },
        {
          id: "shipping",
          label: "Shipping & Returns",
          content: (
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  Shipping Information
                </h4>
                <ul className="space-y-2 text-gray-600">
                  <li>• Free shipping on orders over ₹999</li>
                  <li>• Standard delivery: 3-5 business days</li>
                  <li>• Express delivery: 1-2 business days</li>
                  <li>• International shipping available</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  Return Policy
                </h4>
                <ul className="space-y-2 text-gray-600">
                  <li>• 30-day return policy</li>
                  <li>• Items must be in original condition</li>
                  <li>• Free return shipping</li>
                  <li>• Refund processed within 5-7 business days</li>
                </ul>
              </div>
            </div>
          ),
        },
        {
          id: "size-guide",
          label: "Size Guide",
          content: (
            <div className="space-y-4">
              <p className="text-gray-700">
                Please refer to our size guide for accurate measurements. All
                measurements are in inches.
              </p>
              {product.sizeGuide && (
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-2 font-medium">Size</th>
                        <th className="text-left py-2 font-medium">Bust</th>
                        <th className="text-left py-2 font-medium">Waist</th>
                        <th className="text-left py-2 font-medium">Hip</th>
                        <th className="text-left py-2 font-medium">Length</th>
                      </tr>
                    </thead>
                    <tbody>
                      {product.sizeGuide.map((size, index) => (
                        <tr key={index} className="border-b border-gray-100">
                          <td className="py-2 font-medium">{size.size}</td>
                          <td className="py-2">{size.bust}</td>
                          <td className="py-2">{size.waist}</td>
                          <td className="py-2">{size.hip}</td>
                          <td className="py-2">{size.length}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ),
        },
      ],
      [product]
    );

    return (
      <ControlledTabs
        ref={ref}
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        className={className}
        {...props}
      />
    );
  })
);

ProductTabs.displayName = "ProductTabs";

// Export all tabs components
export { Tabs, Tab, TabList, TabPanel, ControlledTabs, ProductTabs };
export default Tabs;
