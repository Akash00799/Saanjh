import { forwardRef, memo, useMemo, useCallback } from "react";
import { cn } from "@/lib/utils";

// Pre-computed styles for better performance
const ALERT_VARIANTS = {
  default: "bg-gray-50 border-gray-200 text-gray-800",
  success: "bg-green-50 border-green-200 text-green-800",
  warning: "bg-yellow-50 border-yellow-200 text-yellow-800",
  error: "bg-red-50 border-red-200 text-red-800",
  info: "bg-blue-50 border-blue-200 text-blue-800",
};

const ALERT_SIZES = {
  sm: "p-3 text-sm",
  md: "p-4 text-base",
  lg: "p-5 text-lg",
};

const ALERT_ICONS = {
  success: "M5 13l4 4L19 7",
  warning:
    "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.57.192 2.5 1.732 2.5z",
  error: "M6 18L18 6M6 6l12 12",
  info: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  default: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
};

const BASE_ALERT_STYLES = "border rounded-lg flex items-start space-x-3";

// Memoized AlertIcon component
const AlertIcon = memo(({ variant = "default", className = "" }) => {
  const iconPath = ALERT_ICONS[variant] || ALERT_ICONS.default;

  return (
    <svg
      className={cn("w-5 h-5 flex-shrink-0 mt-0.5", className)}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d={iconPath}
      />
    </svg>
  );
});

AlertIcon.displayName = "AlertIcon";

// Memoized Alert component
const Alert = memo(
  forwardRef(
    (
      {
        children,
        variant = "default",
        size = "md",
        showIcon = true,
        onClose,
        className = "",
        ...props
      },
      ref
    ) => {
      // Memoize alert styles
      const alertStyles = useMemo(() => {
        const variantStyle = ALERT_VARIANTS[variant];
        const sizeStyle = ALERT_SIZES[size];

        return cn(BASE_ALERT_STYLES, variantStyle, sizeStyle, className);
      }, [variant, size, className]);

      // Handle close
      const handleClose = useCallback(() => {
        onClose?.();
      }, [onClose]);

      return (
        <div ref={ref} className={alertStyles} role="alert" {...props}>
          {showIcon && <AlertIcon variant={variant} />}

          <div className="flex-1">{children}</div>

          {onClose && (
            <button
              onClick={handleClose}
              className="flex-shrink-0 text-gray-400 hover:text-gray-600 focus:outline-none focus:text-gray-600 transition-colors duration-200"
              aria-label="Close alert"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          )}
        </div>
      );
    }
  )
);

Alert.displayName = "Alert";

// Memoized AlertTitle component
const AlertTitle = memo(({ children, className = "", ...props }) => (
  <h3 className={cn("font-semibold mb-1", className)} {...props}>
    {children}
  </h3>
));

AlertTitle.displayName = "AlertTitle";

// Memoized AlertDescription component
const AlertDescription = memo(({ children, className = "", ...props }) => (
  <div className={cn("text-sm", className)} {...props}>
    {children}
  </div>
));

AlertDescription.displayName = "AlertDescription";

// Memoized SuccessAlert component
const SuccessAlert = memo(
  forwardRef(
    (
      { title, description, onClose, size = "md", className = "", ...props },
      ref
    ) => (
      <Alert
        ref={ref}
        variant="success"
        size={size}
        onClose={onClose}
        className={className}
        {...props}
      >
        {title && <AlertTitle>{title}</AlertTitle>}
        {description && <AlertDescription>{description}</AlertDescription>}
      </Alert>
    )
  )
);

SuccessAlert.displayName = "SuccessAlert";

// Memoized ErrorAlert component
const ErrorAlert = memo(
  forwardRef(
    (
      { title, description, onClose, size = "md", className = "", ...props },
      ref
    ) => (
      <Alert
        ref={ref}
        variant="error"
        size={size}
        onClose={onClose}
        className={className}
        {...props}
      >
        {title && <AlertTitle>{title}</AlertTitle>}
        {description && <AlertDescription>{description}</AlertDescription>}
      </Alert>
    )
  )
);

ErrorAlert.displayName = "ErrorAlert";

// Memoized WarningAlert component
const WarningAlert = memo(
  forwardRef(
    (
      { title, description, onClose, size = "md", className = "", ...props },
      ref
    ) => (
      <Alert
        ref={ref}
        variant="warning"
        size={size}
        onClose={onClose}
        className={className}
        {...props}
      >
        {title && <AlertTitle>{title}</AlertTitle>}
        {description && <AlertDescription>{description}</AlertDescription>}
      </Alert>
    )
  )
);

WarningAlert.displayName = "WarningAlert";

// Memoized InfoAlert component
const InfoAlert = memo(
  forwardRef(
    (
      { title, description, onClose, size = "md", className = "", ...props },
      ref
    ) => (
      <Alert
        ref={ref}
        variant="info"
        size={size}
        onClose={onClose}
        className={className}
        {...props}
      >
        {title && <AlertTitle>{title}</AlertTitle>}
        {description && <AlertDescription>{description}</AlertDescription>}
      </Alert>
    )
  )
);

InfoAlert.displayName = "InfoAlert";

// Memoized BannerAlert component
const BannerAlert = memo(
  forwardRef(
    (
      { children, variant = "default", onClose, className = "", ...props },
      ref
    ) => {
      // Memoize banner styles
      const bannerStyles = useMemo(() => {
        const variantStyle = ALERT_VARIANTS[variant];

        return cn(
          "w-full border-l-4 border-r-0 border-t-0 border-b-0 rounded-none",
          variantStyle,
          "p-4 flex items-center justify-between",
          className
        );
      }, [variant, className]);

      // Handle close
      const handleClose = useCallback(() => {
        onClose?.();
      }, [onClose]);

      return (
        <div ref={ref} className={bannerStyles} role="alert" {...props}>
          <div className="flex items-center space-x-3">
            <AlertIcon variant={variant} />
            <div className="flex-1">{children}</div>
          </div>

          {onClose && (
            <button
              onClick={handleClose}
              className="flex-shrink-0 text-gray-400 hover:text-gray-600 focus:outline-none focus:text-gray-600 transition-colors duration-200"
              aria-label="Close alert"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          )}
        </div>
      );
    }
  )
);

BannerAlert.displayName = "BannerAlert";

// Memoized InlineAlert component
const InlineAlert = memo(
  forwardRef(
    ({ children, variant = "default", className = "", ...props }, ref) => {
      // Memoize inline styles
      const inlineStyles = useMemo(() => {
        const variantStyle = ALERT_VARIANTS[variant];

        return cn(
          "inline-flex items-center space-x-2 px-3 py-1 rounded-md text-sm font-medium",
          variantStyle,
          className
        );
      }, [variant, className]);

      return (
        <div ref={ref} className={inlineStyles} role="alert" {...props}>
          <AlertIcon variant={variant} className="w-4 h-4" />
          <span>{children}</span>
        </div>
      );
    }
  )
);

InlineAlert.displayName = "InlineAlert";

// Export all alert components
export {
  Alert,
  AlertTitle,
  AlertDescription,
  SuccessAlert,
  ErrorAlert,
  WarningAlert,
  InfoAlert,
  BannerAlert,
  InlineAlert,
};
export default Alert;
