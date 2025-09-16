import { forwardRef, memo, useMemo } from "react";
import { cn } from "@/lib/utils";

// Pre-computed styles for better performance
const BADGE_VARIANTS = {
  default: "bg-gray-100 text-gray-800",
  primary: "bg-blue-100 text-blue-800",
  secondary: "bg-gray-100 text-gray-800",
  success: "bg-green-100 text-green-800",
  danger: "bg-red-100 text-red-800",
  warning: "bg-yellow-100 text-yellow-800",
  info: "bg-blue-100 text-blue-800",
  discount: "bg-red-500 text-white font-bold",
  category: "bg-purple-100 text-purple-800",
  status: "bg-green-100 text-green-800",
  new: "bg-green-500 text-white font-bold",
  sale: "bg-orange-500 text-white font-bold",
  featured: "bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold",
  outOfStock: "bg-gray-500 text-white",
  inStock: "bg-green-500 text-white",
};

const BADGE_SIZES = {
  xs: "px-1.5 py-0.5 text-xs",
  sm: "px-2 py-1 text-xs",
  md: "px-2.5 py-1.5 text-sm",
  lg: "px-3 py-2 text-base",
};

const BADGE_RADIUS = {
  none: "rounded-none",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  full: "rounded-full",
};

const BASE_BADGE_STYLES =
  "inline-flex items-center font-medium transition-colors duration-200";

// Memoized Badge component
const Badge = memo(
  forwardRef(
    (
      {
        children,
        variant = "default",
        size = "sm",
        radius = "full",
        className = "",
        ...props
      },
      ref
    ) => {
      // Memoize badge styles
      const badgeStyles = useMemo(() => {
        const variantStyle = BADGE_VARIANTS[variant];
        const sizeStyle = BADGE_SIZES[size];
        const radiusStyle = BADGE_RADIUS[radius];

        return cn(
          BASE_BADGE_STYLES,
          variantStyle,
          sizeStyle,
          radiusStyle,
          className
        );
      }, [variant, size, radius, className]);

      return (
        <span ref={ref} className={badgeStyles} {...props}>
          {children}
        </span>
      );
    }
  )
);

Badge.displayName = "Badge";

// Memoized Tag component (alias for Badge)
const Tag = memo(forwardRef((props, ref) => <Badge ref={ref} {...props} />));

Tag.displayName = "Tag";

// Memoized DiscountBadge component
const DiscountBadge = memo(
  forwardRef(({ discount, className = "", ...props }, ref) => {
    // Memoize discount text
    const discountText = useMemo(() => {
      if (typeof discount === "number") {
        return `${discount}% OFF`;
      }
      return discount;
    }, [discount]);

    return (
      <Badge
        ref={ref}
        variant="discount"
        size="sm"
        className={cn("absolute top-2 left-2 z-10", className)}
        {...props}
      >
        {discountText}
      </Badge>
    );
  })
);

DiscountBadge.displayName = "DiscountBadge";

// Memoized CategoryBadge component
const CategoryBadge = memo(
  forwardRef(({ category, className = "", ...props }, ref) => (
    <Badge
      ref={ref}
      variant="category"
      size="xs"
      className={cn("uppercase tracking-wide", className)}
      {...props}
    >
      {category}
    </Badge>
  ))
);

CategoryBadge.displayName = "CategoryBadge";

// Memoized StatusBadge component
const StatusBadge = memo(
  forwardRef(({ status, className = "", ...props }, ref) => {
    // Memoize status variant mapping
    const statusVariant = useMemo(() => {
      const statusMap = {
        delivered: "success",
        shipped: "info",
        processing: "warning",
        cancelled: "danger",
        pending: "warning",
        completed: "success",
        active: "success",
        inactive: "danger",
        available: "success",
        unavailable: "danger",
      };
      return statusMap[status?.toLowerCase()] || "default";
    }, [status]);

    return (
      <Badge
        ref={ref}
        variant={statusVariant}
        size="sm"
        className={className}
        {...props}
      >
        {status}
      </Badge>
    );
  })
);

StatusBadge.displayName = "StatusBadge";

// Memoized StockBadge component
const StockBadge = memo(
  forwardRef(({ inStock = true, className = "", ...props }, ref) => {
    // Memoize stock variant and text
    const { variant, text } = useMemo(() => {
      if (inStock) {
        return { variant: "inStock", text: "In Stock" };
      }
      return { variant: "outOfStock", text: "Out of Stock" };
    }, [inStock]);

    return (
      <Badge
        ref={ref}
        variant={variant}
        size="xs"
        className={className}
        {...props}
      >
        {text}
      </Badge>
    );
  })
);

StockBadge.displayName = "StockBadge";

// Memoized PriceBadge component
const PriceBadge = memo(
  forwardRef(
    ({ originalPrice, currentPrice, className = "", ...props }, ref) => {
      // Memoize discount calculation
      const discount = useMemo(() => {
        if (!originalPrice || originalPrice <= currentPrice) return 0;
        return Math.round(
          ((originalPrice - currentPrice) / originalPrice) * 100
        );
      }, [originalPrice, currentPrice]);

      if (discount === 0) return null;

      return (
        <Badge
          ref={ref}
          variant="discount"
          size="sm"
          className={cn("absolute top-2 right-2 z-10", className)}
          {...props}
        >
          {discount}% OFF
        </Badge>
      );
    }
  )
);

PriceBadge.displayName = "PriceBadge";

// Memoized FeatureBadge component
const FeatureBadge = memo(
  forwardRef(({ feature, className = "", ...props }, ref) => {
    // Memoize feature variant mapping
    const featureVariant = useMemo(() => {
      const featureMap = {
        new: "new",
        sale: "sale",
        featured: "featured",
        bestseller: "primary",
        trending: "warning",
      };
      return featureMap[feature?.toLowerCase()] || "default";
    }, [feature]);

    return (
      <Badge
        ref={ref}
        variant={featureVariant}
        size="xs"
        className={cn("uppercase tracking-wide", className)}
        {...props}
      >
        {feature}
      </Badge>
    );
  })
);

FeatureBadge.displayName = "FeatureBadge";

// Export all badge components
export {
  Badge,
  Tag,
  DiscountBadge,
  CategoryBadge,
  StatusBadge,
  StockBadge,
  PriceBadge,
  FeatureBadge,
};
export default Badge;
