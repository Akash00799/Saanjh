import { memo, useMemo } from "react";
import { cn } from "@/lib/utils";

// Pre-computed styles for better performance
const SPINNER_SIZES = {
  xs: "w-3 h-3",
  sm: "w-4 h-4",
  md: "w-6 h-6",
  lg: "w-8 h-8",
  xl: "w-12 h-12",
};

const SPINNER_COLORS = {
  default: "text-gray-600",
  primary: "text-blue-600",
  white: "text-white",
  success: "text-green-600",
  danger: "text-red-600",
  warning: "text-yellow-600",
};

const SKELETON_VARIANTS = {
  text: "h-4 bg-gray-200 rounded",
  title: "h-6 bg-gray-200 rounded",
  paragraph: "h-3 bg-gray-200 rounded",
  button: "h-10 bg-gray-200 rounded-md",
  avatar: "w-10 h-10 bg-gray-200 rounded-full",
  image: "w-full h-48 bg-gray-200 rounded",
  card: "w-full h-64 bg-gray-200 rounded-lg",
};

const BASE_SPINNER_STYLES = "animate-spin";

// Memoized LoadingSpinner component
const LoadingSpinner = memo(
  ({ size = "md", color = "default", className = "", ...props }) => {
    // Memoize spinner styles
    const spinnerStyles = useMemo(() => {
      const sizeStyle = SPINNER_SIZES[size];
      const colorStyle = SPINNER_COLORS[color];

      return cn(BASE_SPINNER_STYLES, sizeStyle, colorStyle, className);
    }, [size, color, className]);

    return (
      <svg
        className={spinnerStyles}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        {...props}
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
    );
  }
);

LoadingSpinner.displayName = "LoadingSpinner";

// Memoized LoadingDots component
const LoadingDots = memo(
  ({ size = "md", color = "default", className = "", ...props }) => {
    // Memoize dot styles
    const dotStyles = useMemo(() => {
      const sizeStyle = SPINNER_SIZES[size];
      const colorStyle = SPINNER_COLORS[color];

      return cn("animate-pulse", sizeStyle, colorStyle, className);
    }, [size, color, className]);

    return (
      <div className="flex space-x-1" {...props}>
        {[0, 1, 2].map((index) => (
          <div
            key={index}
            className={cn(dotStyles, "rounded-full")}
            style={{
              animationDelay: `${index * 0.2}s`,
            }}
          />
        ))}
      </div>
    );
  }
);

LoadingDots.displayName = "LoadingDots";

// Memoized LoadingSkeleton component
const LoadingSkeleton = memo(
  ({ variant = "text", className = "", ...props }) => {
    // Memoize skeleton styles
    const skeletonStyles = useMemo(() => {
      const variantStyle = SKELETON_VARIANTS[variant];

      return cn("animate-pulse", variantStyle, className);
    }, [variant, className]);

    return <div className={skeletonStyles} {...props} />;
  }
);

LoadingSkeleton.displayName = "LoadingSkeleton";

// Memoized ProductSkeleton component
const ProductSkeleton = memo(({ className = "", ...props }) => (
  <div className={cn("space-y-3", className)} {...props}>
    {/* Image skeleton */}
    <LoadingSkeleton variant="image" className="w-full h-48" />

    {/* Content skeleton */}
    <div className="space-y-2">
      <LoadingSkeleton variant="text" className="w-3/4" />
      <LoadingSkeleton variant="title" className="w-full" />
      <LoadingSkeleton variant="text" className="w-1/2" />
      <LoadingSkeleton variant="button" className="w-full" />
    </div>
  </div>
));

ProductSkeleton.displayName = "ProductSkeleton";

// Memoized CardSkeleton component
const CardSkeleton = memo(({ className = "", ...props }) => (
  <div className={cn("p-4 space-y-4", className)} {...props}>
    {/* Header skeleton */}
    <div className="flex items-center space-x-3">
      <LoadingSkeleton variant="avatar" />
      <div className="space-y-2 flex-1">
        <LoadingSkeleton variant="text" className="w-3/4" />
        <LoadingSkeleton variant="text" className="w-1/2" />
      </div>
    </div>

    {/* Content skeleton */}
    <div className="space-y-2">
      <LoadingSkeleton variant="paragraph" className="w-full" />
      <LoadingSkeleton variant="paragraph" className="w-5/6" />
      <LoadingSkeleton variant="paragraph" className="w-4/6" />
    </div>

    {/* Footer skeleton */}
    <div className="flex space-x-2">
      <LoadingSkeleton variant="button" className="w-20" />
      <LoadingSkeleton variant="button" className="w-20" />
    </div>
  </div>
));

CardSkeleton.displayName = "CardSkeleton";

// Memoized ListSkeleton component
const ListSkeleton = memo(({ items = 5, className = "", ...props }) => (
  <div className={cn("space-y-3", className)} {...props}>
    {Array.from({ length: items }, (_, index) => (
      <div key={index} className="flex items-center space-x-3">
        <LoadingSkeleton variant="avatar" />
        <div className="space-y-2 flex-1">
          <LoadingSkeleton variant="text" className="w-3/4" />
          <LoadingSkeleton variant="text" className="w-1/2" />
        </div>
      </div>
    ))}
  </div>
));

ListSkeleton.displayName = "ListSkeleton";

// Memoized LoadingOverlay component
const LoadingOverlay = memo(
  ({
    isLoading = false,
    children,
    spinnerSize = "lg",
    spinnerColor = "white",
    className = "",
    ...props
  }) => {
    if (!isLoading) return children;

    return (
      <div className={cn("relative", className)} {...props}>
        {children}
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10">
          <LoadingSpinner size={spinnerSize} color={spinnerColor} />
        </div>
      </div>
    );
  }
);

LoadingOverlay.displayName = "LoadingOverlay";

// Memoized LoadingButton component
const LoadingButton = memo(
  ({
    isLoading = false,
    loadingText = "Loading...",
    children,
    className = "",
    ...props
  }) => {
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center",
          "px-4 py-2 rounded-md font-medium",
          "bg-blue-600 text-white hover:bg-blue-700",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          "transition-colors duration-200",
          className
        )}
        disabled={isLoading}
        {...props}
      >
        {isLoading && (
          <LoadingSpinner size="sm" color="white" className="mr-2" />
        )}
        {isLoading ? loadingText : children}
      </button>
    );
  }
);

LoadingButton.displayName = "LoadingButton";

// Memoized LoadingPage component
const LoadingPage = memo(
  ({
    title = "Loading...",
    description = "Please wait while we load the content",
    className = "",
    ...props
  }) => (
    <div
      className={cn(
        "flex flex-col items-center justify-center min-h-screen p-8",
        className
      )}
      {...props}
    >
      <LoadingSpinner size="xl" color="primary" />
      <h2 className="mt-4 text-xl font-semibold text-gray-900">{title}</h2>
      <p className="mt-2 text-gray-600 text-center max-w-md">{description}</p>
    </div>
  )
);

LoadingPage.displayName = "LoadingPage";

// Export all loading components
export {
  LoadingSpinner,
  LoadingDots,
  LoadingSkeleton,
  ProductSkeleton,
  CardSkeleton,
  ListSkeleton,
  LoadingOverlay,
  LoadingButton,
  LoadingPage,
};
export default LoadingSpinner;
