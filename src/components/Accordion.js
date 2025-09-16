import { forwardRef, memo, useMemo, useCallback, useState } from "react";
import { cn } from "@/lib/utils";

// Pre-computed styles for better performance
const ACCORDION_VARIANTS = {
  default: "border border-gray-200 rounded-lg",
  bordered: "border border-gray-300 rounded-md",
  flush: "border-0",
  filled: "bg-gray-50 border border-gray-200 rounded-lg",
};

const ACCORDION_SIZES = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
};

const BASE_ACCORDION_STYLES = "overflow-hidden";
const BASE_HEADER_STYLES =
  "flex items-center justify-between w-full p-4 text-left transition-colors duration-200 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2";
const BASE_CONTENT_STYLES =
  "overflow-hidden transition-all duration-300 ease-in-out";
const BASE_ICON_STYLES =
  "w-5 h-5 text-gray-500 transition-transform duration-200";

// Memoized AccordionItem component
const AccordionItem = memo(
  forwardRef(
    ({ children, isOpen = false, onToggle, className = "", ...props }, ref) => {
      return (
        <div
          ref={ref}
          className={cn("border-b border-gray-200 last:border-b-0", className)}
          {...props}
        >
          {children}
        </div>
      );
    }
  )
);

AccordionItem.displayName = "AccordionItem";

// Memoized AccordionHeader component
const AccordionHeader = memo(
  forwardRef(
    ({ children, isOpen = false, onToggle, className = "", ...props }, ref) => {
      const handleClick = useCallback(() => {
        onToggle?.();
      }, [onToggle]);

      return (
        <button
          ref={ref}
          className={cn(BASE_HEADER_STYLES, className)}
          onClick={handleClick}
          aria-expanded={isOpen}
          {...props}
        >
          <div className="flex-1">{children}</div>
          <svg
            className={cn(BASE_ICON_STYLES, isOpen ? "rotate-180" : "rotate-0")}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
      );
    }
  )
);

AccordionHeader.displayName = "AccordionHeader";

// Memoized AccordionContent component
const AccordionContent = memo(
  forwardRef(({ children, isOpen = false, className = "", ...props }, ref) => {
    // Memoize content styles
    const contentStyles = useMemo(() => {
      const heightStyle = isOpen ? "max-h-screen" : "max-h-0";
      const paddingStyle = isOpen ? "p-4" : "p-0";

      return cn(BASE_CONTENT_STYLES, heightStyle, paddingStyle, className);
    }, [isOpen, className]);

    return (
      <div ref={ref} className={contentStyles} {...props}>
        {isOpen && children}
      </div>
    );
  })
);

AccordionContent.displayName = "AccordionContent";

// Memoized Accordion component
const Accordion = memo(
  forwardRef(
    (
      {
        children,
        variant = "default",
        size = "md",
        allowMultiple = false,
        defaultOpenItems = [],
        className = "",
        ...props
      },
      ref
    ) => {
      // Memoize accordion styles
      const accordionStyles = useMemo(() => {
        const variantStyle = ACCORDION_VARIANTS[variant];
        const sizeStyle = ACCORDION_SIZES[size];

        return cn(BASE_ACCORDION_STYLES, variantStyle, sizeStyle, className);
      }, [variant, size, className]);

      return (
        <div ref={ref} className={accordionStyles} {...props}>
          {children}
        </div>
      );
    }
  )
);

Accordion.displayName = "Accordion";

// Memoized ControlledAccordion component
const ControlledAccordion = memo(
  forwardRef(
    (
      {
        items = [],
        variant = "default",
        size = "md",
        allowMultiple = false,
        className = "",
        ...props
      },
      ref
    ) => {
      const [openItems, setOpenItems] = useState(new Set());

      // Memoize toggle handler
      const handleToggle = useCallback(
        (itemId) => {
          setOpenItems((prev) => {
            const newOpenItems = new Set(prev);

            if (newOpenItems.has(itemId)) {
              newOpenItems.delete(itemId);
            } else {
              if (!allowMultiple) {
                newOpenItems.clear();
              }
              newOpenItems.add(itemId);
            }

            return newOpenItems;
          });
        },
        [allowMultiple]
      );

      // Memoize accordion styles
      const accordionStyles = useMemo(() => {
        const variantStyle = ACCORDION_VARIANTS[variant];
        const sizeStyle = ACCORDION_SIZES[size];

        return cn(BASE_ACCORDION_STYLES, variantStyle, sizeStyle, className);
      }, [variant, size, className]);

      return (
        <div ref={ref} className={accordionStyles} {...props}>
          {items.map((item) => {
            const isOpen = openItems.has(item.id);

            return (
              <AccordionItem key={item.id}>
                <AccordionHeader
                  isOpen={isOpen}
                  onToggle={() => handleToggle(item.id)}
                >
                  {item.title}
                </AccordionHeader>
                <AccordionContent isOpen={isOpen}>
                  {item.content}
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </div>
      );
    }
  )
);

ControlledAccordion.displayName = "ControlledAccordion";

// Memoized ProductAccordion component
const ProductAccordion = memo(
  forwardRef(({ product, className = "", ...props }, ref) => {
    // Memoize accordion items
    const accordionItems = useMemo(
      () => [
        {
          id: "description",
          title: "Description",
          content: (
            <div className="space-y-2">
              <p className="text-gray-700">{product.description}</p>
              {product.features && (
                <ul className="list-disc list-inside space-y-1 text-gray-600">
                  {product.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              )}
            </div>
          ),
        },
        {
          id: "specifications",
          title: "Specifications",
          content: (
            <div className="space-y-2">
              {product.specifications &&
                Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-1">
                    <span className="font-medium text-gray-700 capitalize">
                      {key.replace(/([A-Z])/g, " $1").trim()}:
                    </span>
                    <span className="text-gray-600">{value}</span>
                  </div>
                ))}
            </div>
          ),
        },
        {
          id: "sizing",
          title: "Size Guide",
          content: (
            <div className="space-y-2">
              <p className="text-gray-700">
                Please refer to our size guide for accurate measurements.
              </p>
              {product.sizeGuide && (
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-2">Size</th>
                        <th className="text-left py-2">Bust</th>
                        <th className="text-left py-2">Waist</th>
                        <th className="text-left py-2">Hip</th>
                      </tr>
                    </thead>
                    <tbody>
                      {product.sizeGuide.map((size, index) => (
                        <tr key={index} className="border-b">
                          <td className="py-2 font-medium">{size.size}</td>
                          <td className="py-2">{size.bust}</td>
                          <td className="py-2">{size.waist}</td>
                          <td className="py-2">{size.hip}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ),
        },
        {
          id: "care",
          title: "Care Instructions",
          content: (
            <div className="space-y-2">
              {product.careInstructions && (
                <ul className="list-disc list-inside space-y-1 text-gray-600">
                  {product.careInstructions.map((instruction, index) => (
                    <li key={index}>{instruction}</li>
                  ))}
                </ul>
              )}
            </div>
          ),
        },
      ],
      [product]
    );

    return (
      <ControlledAccordion
        ref={ref}
        items={accordionItems}
        className={className}
        {...props}
      />
    );
  })
);

ProductAccordion.displayName = "ProductAccordion";

// Export all accordion components
export {
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionContent,
  ControlledAccordion,
  ProductAccordion,
};
export default Accordion;
