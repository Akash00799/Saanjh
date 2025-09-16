import { forwardRef, memo, useMemo } from "react";
import { cn } from "@/lib/utils";

// Pre-computed style maps for better performance
const VARIANT_STYLES = {
  default: "bg-[#143B4A] hover:bg-[#0F2A35] active:bg-[#0A1F2A] text-white",
  primary: "bg-[#04465E] hover:bg-[#03384B] active:bg-[#022A3A] text-white",
  secondary: "bg-gray-500 hover:bg-gray-600 active:bg-gray-700 text-white",
  outline:
    "border border-gray-300 bg-white hover:bg-gray-50 active:bg-gray-100 text-gray-700",
  ghost: "bg-transparent hover:bg-gray-100 active:bg-gray-200 text-gray-700",
  danger: "bg-red-600 hover:bg-red-700 active:bg-red-800 text-white",
  success: "bg-green-600 hover:bg-green-700 active:bg-green-800 text-white",
  warning: "bg-yellow-500 hover:bg-yellow-600 active:bg-yellow-700 text-white",
  oauth:
    "bg-white border border-gray-300 hover:bg-gray-50 active:bg-gray-100 text-gray-700 shadow-sm hover:shadow-md active:shadow-lg",
  link: "bg-transparent text-blue-600 hover:text-blue-800 active:text-blue-900 underline-offset-4 hover:underline p-0 h-auto",
};

const SIZE_STYLES = {
  sm: "px-3 py-1.5 text-xs min-h-[32px]",
  default: "px-4 py-2 text-sm min-h-[40px]",
  lg: "px-6 py-3 text-base min-h-[48px]",
  xl: "px-8 py-4 text-lg min-h-[56px]",
  icon: "p-2 min-h-[40px] min-w-[40px]",
};

const BASE_STYLES =
  "inline-flex items-center justify-center rounded-md font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer select-none";

// Memoized loading spinner component
const LoadingSpinner = memo(() => (
  <svg
    className="animate-spin -ml-1 mr-2 h-4 w-4"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    aria-hidden="true"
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
));

LoadingSpinner.displayName = "LoadingSpinner";

// Memoized icon wrapper
const IconWrapper = memo(({ children, position }) => (
  <span className={position === "left" ? "mr-2" : "ml-2"}>{children}</span>
));

IconWrapper.displayName = "IconWrapper";

const Button = forwardRef(
  (
    {
      children,
      className = "",
      variant = "default",
      size = "default",
      isLoading = false,
      disabled = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      ...props
    },
    ref
  ) => {
    // Memoize computed styles to prevent recalculation on every render
    const buttonStyles = useMemo(() => {
      const variantStyle = VARIANT_STYLES[variant];
      const sizeStyle = SIZE_STYLES[size];
      const fullWidthStyle = fullWidth ? "w-full" : "";
      const loadingStyle = isLoading ? "cursor-wait" : "";

      return cn(
        BASE_STYLES,
        variantStyle,
        sizeStyle,
        fullWidthStyle,
        loadingStyle,
        className
      );
    }, [variant, size, fullWidth, isLoading, className]);

    // Memoize disabled state
    const isDisabled = useMemo(
      () => disabled || isLoading,
      [disabled, isLoading]
    );

    return (
      <button
        ref={ref}
        className={buttonStyles}
        disabled={isDisabled}
        aria-disabled={isDisabled}
        {...props}
      >
        {isLoading && <LoadingSpinner />}

        {leftIcon && !isLoading && (
          <IconWrapper position="left">{leftIcon}</IconWrapper>
        )}

        {children}

        {rightIcon && !isLoading && (
          <IconWrapper position="right">{rightIcon}</IconWrapper>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";

export default memo(Button);
