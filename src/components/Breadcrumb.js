import { forwardRef, memo, useMemo } from "react";
import { cn } from "@/lib/utils";

// Pre-computed styles for better performance
const BREADCRUMB_VARIANTS = {
  default: "text-gray-500",
  primary: "text-blue-600",
  secondary: "text-gray-600",
  success: "text-green-600",
  warning: "text-yellow-600",
  error: "text-red-600",
};

const BREADCRUMB_SIZES = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-base",
};

const BREADCRUMB_SEPARATORS = {
  slash: "/",
  chevron: ">",
  arrow: "→",
  dot: "•",
  pipe: "|",
};

const BASE_BREADCRUMB_STYLES = "flex items-center space-x-1";
const BASE_ITEM_STYLES = "flex items-center";
const BASE_LINK_STYLES = "hover:text-gray-700 transition-colors duration-200";
const BASE_SEPARATOR_STYLES = "text-gray-400 select-none";

// Memoized BreadcrumbSeparator component
const BreadcrumbSeparator = memo(
  ({ separator = "slash", className = "", ...props }) => {
    const separatorChar =
      BREADCRUMB_SEPARATORS[separator] || BREADCRUMB_SEPARATORS.slash;

    return (
      <span
        className={cn(BASE_SEPARATOR_STYLES, className)}
        aria-hidden="true"
        {...props}
      >
        {separatorChar}
      </span>
    );
  }
);

BreadcrumbSeparator.displayName = "BreadcrumbSeparator";

// Memoized BreadcrumbItem component
const BreadcrumbItem = memo(
  forwardRef(
    (
      {
        children,
        href,
        isActive = false,
        variant = "default",
        size = "md",
        className = "",
        ...props
      },
      ref
    ) => {
      // Memoize item styles
      const itemStyles = useMemo(() => {
        const variantStyle = isActive
          ? "text-gray-900 font-medium"
          : BREADCRUMB_VARIANTS[variant];
        const sizeStyle = BREADCRUMB_SIZES[size];

        return cn(BASE_ITEM_STYLES, sizeStyle, variantStyle, className);
      }, [isActive, variant, size, className]);

      // Memoize link styles
      const linkStyles = useMemo(() => {
        if (isActive) return "";
        return BASE_LINK_STYLES;
      }, [isActive]);

      if (href && !isActive) {
        return (
          <a
            ref={ref}
            href={href}
            className={cn(itemStyles, linkStyles)}
            {...props}
          >
            {children}
          </a>
        );
      }

      return (
        <span
          ref={ref}
          className={itemStyles}
          aria-current={isActive ? "page" : undefined}
          {...props}
        >
          {children}
        </span>
      );
    }
  )
);

BreadcrumbItem.displayName = "BreadcrumbItem";

// Memoized Breadcrumb component
const Breadcrumb = memo(
  forwardRef(
    (
      { children, separator = "slash", size = "md", className = "", ...props },
      ref
    ) => {
      // Memoize breadcrumb styles
      const breadcrumbStyles = useMemo(() => {
        const sizeStyle = BREADCRUMB_SIZES[size];

        return cn(BASE_BREADCRUMB_STYLES, sizeStyle, className);
      }, [size, className]);

      return (
        <nav
          ref={ref}
          className={breadcrumbStyles}
          aria-label="Breadcrumb"
          {...props}
        >
          {children}
        </nav>
      );
    }
  )
);

Breadcrumb.displayName = "Breadcrumb";

// Memoized SimpleBreadcrumb component
const SimpleBreadcrumb = memo(
  forwardRef(
    (
      {
        items = [],
        separator = "slash",
        variant = "default",
        size = "md",
        className = "",
        ...props
      },
      ref
    ) => {
      // Memoize breadcrumb styles
      const breadcrumbStyles = useMemo(() => {
        const sizeStyle = BREADCRUMB_SIZES[size];

        return cn(BASE_BREADCRUMB_STYLES, sizeStyle, className);
      }, [size, className]);

      return (
        <nav
          ref={ref}
          className={breadcrumbStyles}
          aria-label="Breadcrumb"
          {...props}
        >
          {items.map((item, index) => (
            <div key={item.id || index} className="flex items-center">
              <BreadcrumbItem
                href={item.href}
                isActive={item.isActive || index === items.length - 1}
                variant={variant}
                size={size}
              >
                {item.label}
              </BreadcrumbItem>
              {index < items.length - 1 && (
                <BreadcrumbSeparator separator={separator} />
              )}
            </div>
          ))}
        </nav>
      );
    }
  )
);

SimpleBreadcrumb.displayName = "SimpleBreadcrumb";

// Memoized ProductBreadcrumb component
const ProductBreadcrumb = memo(
  forwardRef(
    ({ product, category, subcategory, className = "", ...props }, ref) => {
      // Memoize breadcrumb items
      const breadcrumbItems = useMemo(
        () => [
          {
            id: "home",
            label: "Home",
            href: "/",
          },
          {
            id: "category",
            label: category || "Products",
            href: category
              ? `/products?category=${category.toLowerCase()}`
              : "/products",
          },
          ...(subcategory
            ? [
                {
                  id: "subcategory",
                  label: subcategory,
                  href: `/products?category=${category?.toLowerCase()}&subcategory=${subcategory.toLowerCase()}`,
                },
              ]
            : []),
          {
            id: "product",
            label: product?.title || "Product",
            isActive: true,
          },
        ],
        [product, category, subcategory]
      );

      return (
        <SimpleBreadcrumb
          ref={ref}
          items={breadcrumbItems}
          className={className}
          {...props}
        />
      );
    }
  )
);

ProductBreadcrumb.displayName = "ProductBreadcrumb";

// Memoized CategoryBreadcrumb component
const CategoryBreadcrumb = memo(
  forwardRef(({ category, subcategory, className = "", ...props }, ref) => {
    // Memoize breadcrumb items
    const breadcrumbItems = useMemo(
      () => [
        {
          id: "home",
          label: "Home",
          href: "/",
        },
        {
          id: "category",
          label: category || "Products",
          href: category
            ? `/products?category=${category.toLowerCase()}`
            : "/products",
        },
        ...(subcategory
          ? [
              {
                id: "subcategory",
                label: subcategory,
                isActive: true,
              },
            ]
          : []),
      ],
      [category, subcategory]
    );

    return (
      <SimpleBreadcrumb
        ref={ref}
        items={breadcrumbItems}
        className={className}
        {...props}
      />
    );
  })
);

CategoryBreadcrumb.displayName = "CategoryBreadcrumb";

// Memoized PageBreadcrumb component
const PageBreadcrumb = memo(
  forwardRef(({ path = [], className = "", ...props }, ref) => {
    // Memoize breadcrumb items
    const breadcrumbItems = useMemo(
      () => [
        {
          id: "home",
          label: "Home",
          href: "/",
        },
        ...path.map((item, index) => ({
          id: `path-${index}`,
          label: item.label,
          href: item.href,
          isActive: index === path.length - 1,
        })),
      ],
      [path]
    );

    return (
      <SimpleBreadcrumb
        ref={ref}
        items={breadcrumbItems}
        className={className}
        {...props}
      />
    );
  })
);

PageBreadcrumb.displayName = "PageBreadcrumb";

// Memoized BreadcrumbWithIcon component
const BreadcrumbWithIcon = memo(
  forwardRef(
    (
      {
        items = [],
        separator = "chevron",
        variant = "default",
        size = "md",
        className = "",
        ...props
      },
      ref
    ) => {
      // Memoize breadcrumb styles
      const breadcrumbStyles = useMemo(() => {
        const sizeStyle = BREADCRUMB_SIZES[size];

        return cn(BASE_BREADCRUMB_STYLES, sizeStyle, className);
      }, [size, className]);

      return (
        <nav
          ref={ref}
          className={breadcrumbStyles}
          aria-label="Breadcrumb"
          {...props}
        >
          {items.map((item, index) => (
            <div key={item.id || index} className="flex items-center">
              {item.icon && (
                <span className="mr-1 text-gray-400">{item.icon}</span>
              )}
              <BreadcrumbItem
                href={item.href}
                isActive={item.isActive || index === items.length - 1}
                variant={variant}
                size={size}
              >
                {item.label}
              </BreadcrumbItem>
              {index < items.length - 1 && (
                <BreadcrumbSeparator separator={separator} />
              )}
            </div>
          ))}
        </nav>
      );
    }
  )
);

BreadcrumbWithIcon.displayName = "BreadcrumbWithIcon";

// Export all breadcrumb components
export {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbSeparator,
  SimpleBreadcrumb,
  ProductBreadcrumb,
  CategoryBreadcrumb,
  PageBreadcrumb,
  BreadcrumbWithIcon,
};
export default Breadcrumb;
