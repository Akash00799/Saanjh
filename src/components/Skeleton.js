import { forwardRef, memo, useMemo } from "react";
import { cn } from "@/lib/utils";

// Pre-computed styles for better performance
const SKELETON_VARIANTS = {
  default: "bg-gray-200",
  light: "bg-gray-100",
  dark: "bg-gray-300",
  shimmer: "bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200",
};

const SKELETON_ANIMATIONS = {
  none: "",
  pulse: "animate-pulse",
  shimmer: "animate-shimmer",
  bounce: "animate-bounce",
};

const SKELETON_SIZES = {
  xs: "h-2",
  sm: "h-3",
  md: "h-4",
  lg: "h-6",
  xl: "h-8",
  "2xl": "h-12",
};

const BASE_SKELETON_STYLES = "rounded-md";

// Memoized Skeleton component
const Skeleton = memo(
  forwardRef(
    (
      {
        variant = "default",
        animation = "pulse",
        size = "md",
        width,
        height,
        className = "",
        ...props
      },
      ref
    ) => {
      // Memoize skeleton styles
      const skeletonStyles = useMemo(() => {
        const variantStyle = SKELETON_VARIANTS[variant];
        const animationStyle = SKELETON_ANIMATIONS[animation];
        const sizeStyle = SKELETON_SIZES[size];

        return cn(
          BASE_SKELETON_STYLES,
          variantStyle,
          animationStyle,
          sizeStyle,
          className
        );
      }, [variant, animation, size, className]);

      // Memoize inline styles
      const inlineStyles = useMemo(() => {
        const styles = {};
        if (width)
          styles.width = typeof width === "number" ? `${width}px` : width;
        if (height)
          styles.height = typeof height === "number" ? `${height}px` : height;
        return styles;
      }, [width, height]);

      return (
        <div
          ref={ref}
          className={skeletonStyles}
          style={inlineStyles}
          {...props}
        />
      );
    }
  )
);

Skeleton.displayName = "Skeleton";

// Memoized TextSkeleton component
const TextSkeleton = memo(
  forwardRef(
    (
      {
        lines = 1,
        variant = "default",
        animation = "pulse",
        className = "",
        ...props
      },
      ref
    ) => {
      // Memoize text skeleton items
      const textItems = useMemo(() => {
        return Array.from({ length: lines }, (_, index) => (
          <Skeleton
            key={index}
            variant={variant}
            animation={animation}
            className={cn(
              "w-full",
              index === lines - 1 ? "w-3/4" : "w-full",
              className
            )}
            {...props}
          />
        ));
      }, [lines, variant, animation, className, props]);

      return (
        <div ref={ref} className="space-y-2">
          {textItems}
        </div>
      );
    }
  )
);

TextSkeleton.displayName = "TextSkeleton";

// Memoized CardSkeleton component
const CardSkeleton = memo(
  forwardRef(
    (
      { variant = "default", animation = "pulse", className = "", ...props },
      ref
    ) => {
      return (
        <div
          ref={ref}
          className={cn(
            "border border-gray-200 rounded-lg p-4 space-y-4",
            className
          )}
          {...props}
        >
          {/* Image skeleton */}
          <Skeleton
            variant={variant}
            animation={animation}
            height="200px"
            className="w-full rounded-md"
          />

          {/* Title skeleton */}
          <Skeleton
            variant={variant}
            animation={animation}
            height="20px"
            className="w-3/4"
          />

          {/* Description skeleton */}
          <TextSkeleton lines={2} variant={variant} animation={animation} />

          {/* Button skeleton */}
          <Skeleton
            variant={variant}
            animation={animation}
            height="40px"
            className="w-full"
          />
        </div>
      );
    }
  )
);

CardSkeleton.displayName = "CardSkeleton";

// Memoized ProductSkeleton component
const ProductSkeleton = memo(
  forwardRef(
    (
      { variant = "default", animation = "pulse", className = "", ...props },
      ref
    ) => {
      return (
        <div
          ref={ref}
          className={cn(
            "border border-gray-200 rounded-lg overflow-hidden",
            className
          )}
          {...props}
        >
          {/* Product image skeleton */}
          <Skeleton
            variant={variant}
            animation={animation}
            height="250px"
            className="w-full"
          />

          <div className="p-4 space-y-3">
            {/* Category skeleton */}
            <Skeleton
              variant={variant}
              animation={animation}
              height="12px"
              className="w-1/4"
            />

            {/* Title skeleton */}
            <Skeleton
              variant={variant}
              animation={animation}
              height="18px"
              className="w-3/4"
            />

            {/* Rating skeleton */}
            <div className="flex items-center space-x-1">
              {Array.from({ length: 5 }, (_, i) => (
                <Skeleton
                  key={i}
                  variant={variant}
                  animation={animation}
                  height="12px"
                  width="12px"
                  className="rounded-full"
                />
              ))}
            </div>

            {/* Price skeleton */}
            <Skeleton
              variant={variant}
              animation={animation}
              height="20px"
              className="w-1/3"
            />

            {/* Button skeleton */}
            <Skeleton
              variant={variant}
              animation={animation}
              height="36px"
              className="w-full"
            />
          </div>
        </div>
      );
    }
  )
);

ProductSkeleton.displayName = "ProductSkeleton";

// Memoized ListSkeleton component
const ListSkeleton = memo(
  forwardRef(
    (
      {
        items = 3,
        variant = "default",
        animation = "pulse",
        className = "",
        ...props
      },
      ref
    ) => {
      // Memoize list items
      const listItems = useMemo(() => {
        return Array.from({ length: items }, (_, index) => (
          <div key={index} className="flex items-center space-x-3 py-3">
            {/* Avatar skeleton */}
            <Skeleton
              variant={variant}
              animation={animation}
              height="40px"
              width="40px"
              className="rounded-full"
            />

            {/* Content skeleton */}
            <div className="flex-1 space-y-2">
              <Skeleton
                variant={variant}
                animation={animation}
                height="16px"
                className="w-3/4"
              />
              <Skeleton
                variant={variant}
                animation={animation}
                height="14px"
                className="w-1/2"
              />
            </div>
          </div>
        ));
      }, [items, variant, animation]);

      return (
        <div ref={ref} className={cn("space-y-1", className)} {...props}>
          {listItems}
        </div>
      );
    }
  )
);

ListSkeleton.displayName = "ListSkeleton";

// Memoized TableSkeleton component
const TableSkeleton = memo(
  forwardRef(
    (
      {
        rows = 5,
        columns = 4,
        variant = "default",
        animation = "pulse",
        className = "",
        ...props
      },
      ref
    ) => {
      // Memoize table skeleton
      const tableSkeleton = useMemo(() => {
        return (
          <div className="space-y-3">
            {/* Header skeleton */}
            <div
              className="grid gap-4"
              style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
            >
              {Array.from({ length: columns }, (_, i) => (
                <Skeleton
                  key={`header-${i}`}
                  variant={variant}
                  animation={animation}
                  height="16px"
                  className="w-3/4"
                />
              ))}
            </div>

            {/* Rows skeleton */}
            {Array.from({ length: rows }, (_, rowIndex) => (
              <div
                key={`row-${rowIndex}`}
                className="grid gap-4"
                style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
              >
                {Array.from({ length: columns }, (_, colIndex) => (
                  <Skeleton
                    key={`cell-${rowIndex}-${colIndex}`}
                    variant={variant}
                    animation={animation}
                    height="14px"
                    className="w-full"
                  />
                ))}
              </div>
            ))}
          </div>
        );
      }, [rows, columns, variant, animation]);

      return (
        <div ref={ref} className={cn("w-full", className)} {...props}>
          {tableSkeleton}
        </div>
      );
    }
  )
);

TableSkeleton.displayName = "TableSkeleton";

// Memoized ProfileSkeleton component
const ProfileSkeleton = memo(
  forwardRef(
    (
      { variant = "default", animation = "pulse", className = "", ...props },
      ref
    ) => {
      return (
        <div ref={ref} className={cn("space-y-4", className)} {...props}>
          {/* Avatar and name skeleton */}
          <div className="flex items-center space-x-4">
            <Skeleton
              variant={variant}
              animation={animation}
              height="60px"
              width="60px"
              className="rounded-full"
            />
            <div className="space-y-2">
              <Skeleton
                variant={variant}
                animation={animation}
                height="20px"
                className="w-32"
              />
              <Skeleton
                variant={variant}
                animation={animation}
                height="14px"
                className="w-24"
              />
            </div>
          </div>

          {/* Bio skeleton */}
          <TextSkeleton lines={3} variant={variant} animation={animation} />

          {/* Stats skeleton */}
          <div className="flex space-x-6">
            {Array.from({ length: 3 }, (_, i) => (
              <div key={i} className="text-center">
                <Skeleton
                  variant={variant}
                  animation={animation}
                  height="20px"
                  className="w-8 mx-auto mb-1"
                />
                <Skeleton
                  variant={variant}
                  animation={animation}
                  height="12px"
                  className="w-16"
                />
              </div>
            ))}
          </div>
        </div>
      );
    }
  )
);

ProfileSkeleton.displayName = "ProfileSkeleton";

// Memoized FormSkeleton component
const FormSkeleton = memo(
  forwardRef(
    (
      {
        fields = 4,
        variant = "default",
        animation = "pulse",
        className = "",
        ...props
      },
      ref
    ) => {
      // Memoize form fields
      const formFields = useMemo(() => {
        return Array.from({ length: fields }, (_, index) => (
          <div key={index} className="space-y-2">
            {/* Label skeleton */}
            <Skeleton
              variant={variant}
              animation={animation}
              height="14px"
              className="w-1/4"
            />
            {/* Input skeleton */}
            <Skeleton
              variant={variant}
              animation={animation}
              height="40px"
              className="w-full"
            />
          </div>
        ));
      }, [fields, variant, animation]);

      return (
        <div ref={ref} className={cn("space-y-4", className)} {...props}>
          {formFields}

          {/* Button skeleton */}
          <Skeleton
            variant={variant}
            animation={animation}
            height="44px"
            className="w-full"
          />
        </div>
      );
    }
  )
);

FormSkeleton.displayName = "FormSkeleton";

// Memoized GridSkeleton component
const GridSkeleton = memo(
  forwardRef(
    (
      {
        items = 6,
        columns = 3,
        variant = "default",
        animation = "pulse",
        className = "",
        ...props
      },
      ref
    ) => {
      // Memoize grid items
      const gridItems = useMemo(() => {
        return Array.from({ length: items }, (_, index) => (
          <CardSkeleton key={index} variant={variant} animation={animation} />
        ));
      }, [items, variant, animation]);

      // Memoize grid styles
      const gridStyles = useMemo(() => {
        const gridCols = {
          1: "grid-cols-1",
          2: "grid-cols-2",
          3: "grid-cols-3",
          4: "grid-cols-4",
          5: "grid-cols-5",
          6: "grid-cols-6",
        };

        return cn("grid gap-4", gridCols[columns] || gridCols[3], className);
      }, [columns, className]);

      return (
        <div ref={ref} className={gridStyles} {...props}>
          {gridItems}
        </div>
      );
    }
  )
);

GridSkeleton.displayName = "GridSkeleton";

// Export all skeleton components
export {
  Skeleton,
  TextSkeleton,
  CardSkeleton,
  ProductSkeleton,
  ListSkeleton,
  TableSkeleton,
  ProfileSkeleton,
  FormSkeleton,
  GridSkeleton,
};
export default Skeleton;
