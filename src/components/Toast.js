import {
  forwardRef,
  memo,
  useMemo,
  useCallback,
  useEffect,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

// Pre-computed styles for better performance
const TOAST_VARIANTS = {
  success: "bg-green-50 border-green-200 text-green-800",
  error: "bg-red-50 border-red-200 text-red-800",
  warning: "bg-yellow-50 border-yellow-200 text-yellow-800",
  info: "bg-blue-50 border-blue-200 text-blue-800",
  default: "bg-gray-50 border-gray-200 text-gray-800",
};

const TOAST_SIZES = {
  sm: "p-3 text-sm",
  md: "p-4 text-base",
  lg: "p-5 text-lg",
};

const TOAST_POSITIONS = {
  "top-left": "top-4 left-4",
  "top-center": "top-4 left-1/2 transform -translate-x-1/2",
  "top-right": "top-4 right-4",
  "bottom-left": "bottom-4 left-4",
  "bottom-center": "bottom-4 left-1/2 transform -translate-x-1/2",
  "bottom-right": "bottom-4 right-4",
};

const BASE_TOAST_STYLES =
  "fixed z-50 max-w-sm w-full border rounded-lg shadow-lg transition-all duration-300 ease-in-out";

// Pre-computed icon paths
const TOAST_ICONS = {
  success: "M5 13l4 4L19 7",
  error: "M6 18L18 6M6 6l12 12",
  warning:
    "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.57.192 2.5 1.732 2.5z",
  info: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  default: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
};

// Memoized ToastIcon component
const ToastIcon = memo(({ variant = "default", className = "" }) => {
  const iconPath = TOAST_ICONS[variant] || TOAST_ICONS.default;

  return (
    <svg
      className={cn("w-5 h-5 flex-shrink-0", className)}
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

ToastIcon.displayName = "ToastIcon";

// Memoized Toast component
const Toast = memo(
  forwardRef(
    (
      {
        children,
        variant = "default",
        size = "md",
        position = "top-right",
        isVisible = true,
        onClose,
        autoClose = true,
        autoCloseDelay = 5000,
        showCloseButton = true,
        className = "",
        ...props
      },
      ref
    ) => {
      const [isOpen, setIsOpen] = useState(isVisible);

      // Memoize toast styles
      const toastStyles = useMemo(() => {
        const variantStyle = TOAST_VARIANTS[variant];
        const sizeStyle = TOAST_SIZES[size];
        const positionStyle = TOAST_POSITIONS[position];

        return cn(
          BASE_TOAST_STYLES,
          variantStyle,
          sizeStyle,
          positionStyle,
          className
        );
      }, [variant, size, position, className]);

      // Handle close
      const handleClose = useCallback(() => {
        setIsOpen(false);
        onClose?.();
      }, [onClose]);

      // Auto close effect
      useEffect(() => {
        if (autoClose && isOpen) {
          const timer = setTimeout(handleClose, autoCloseDelay);
          return () => clearTimeout(timer);
        }
      }, [autoClose, isOpen, autoCloseDelay, handleClose]);

      // Handle escape key
      useEffect(() => {
        const handleEscape = (e) => {
          if (e.key === "Escape") {
            handleClose();
          }
        };

        if (isOpen) {
          document.addEventListener("keydown", handleEscape);
          return () => document.removeEventListener("keydown", handleEscape);
        }
      }, [isOpen, handleClose]);

      if (!isOpen) return null;

      const toastContent = (
        <div
          ref={ref}
          className={toastStyles}
          role="alert"
          aria-live="polite"
          {...props}
        >
          <div className="flex items-start">
            <ToastIcon variant={variant} className="mr-3 mt-0.5" />
            <div className="flex-1">{children}</div>
            {showCloseButton && (
              <button
                onClick={handleClose}
                className="ml-3 text-gray-400 hover:text-gray-600 focus:outline-none focus:text-gray-600 transition-colors duration-200"
                aria-label="Close notification"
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
        </div>
      );

      return createPortal(toastContent, document.body);
    }
  )
);

Toast.displayName = "Toast";

// Memoized ToastContainer component
const ToastContainer = memo(
  ({ children, position = "top-right", className = "" }) => {
    const positionStyle = TOAST_POSITIONS[position];

    return (
      <div className={cn("fixed z-50 space-y-2", positionStyle, className)}>
        {children}
      </div>
    );
  }
);

ToastContainer.displayName = "ToastContainer";

// Memoized ToastManager component
const ToastManager = memo(() => {
  const [toasts, setToasts] = useState([]);

  // Add toast
  const addToast = useCallback((toast) => {
    const id = Date.now().toString();
    const newToast = { id, ...toast };
    setToasts((prev) => [...prev, newToast]);
    return id;
  }, []);

  // Remove toast
  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  // Clear all toasts
  const clearAll = useCallback(() => {
    setToasts([]);
  }, []);

  // Expose methods globally
  useEffect(() => {
    window.toast = {
      success: (message, options = {}) =>
        addToast({ variant: "success", children: message, ...options }),
      error: (message, options = {}) =>
        addToast({ variant: "error", children: message, ...options }),
      warning: (message, options = {}) =>
        addToast({ variant: "warning", children: message, ...options }),
      info: (message, options = {}) =>
        addToast({ variant: "info", children: message, ...options }),
      default: (message, options = {}) =>
        addToast({ variant: "default", children: message, ...options }),
      clear: clearAll,
    };
  }, [addToast, clearAll]);

  return (
    <ToastContainer>
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          {...toast}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </ToastContainer>
  );
});

ToastManager.displayName = "ToastManager";

// Memoized SuccessToast component
const SuccessToast = memo(
  forwardRef(({ message, ...props }, ref) => (
    <Toast ref={ref} variant="success" {...props}>
      <p className="font-medium">Success!</p>
      <p className="text-sm mt-1">{message}</p>
    </Toast>
  ))
);

SuccessToast.displayName = "SuccessToast";

// Memoized ErrorToast component
const ErrorToast = memo(
  forwardRef(({ message, ...props }, ref) => (
    <Toast ref={ref} variant="error" {...props}>
      <p className="font-medium">Error!</p>
      <p className="text-sm mt-1">{message}</p>
    </Toast>
  ))
);

ErrorToast.displayName = "ErrorToast";

// Memoized WarningToast component
const WarningToast = memo(
  forwardRef(({ message, ...props }, ref) => (
    <Toast ref={ref} variant="warning" {...props}>
      <p className="font-medium">Warning!</p>
      <p className="text-sm mt-1">{message}</p>
    </Toast>
  ))
);

WarningToast.displayName = "WarningToast";

// Memoized InfoToast component
const InfoToast = memo(
  forwardRef(({ message, ...props }, ref) => (
    <Toast ref={ref} variant="info" {...props}>
      <p className="font-medium">Info</p>
      <p className="text-sm mt-1">{message}</p>
    </Toast>
  ))
);

InfoToast.displayName = "InfoToast";

// Export all toast components
export {
  Toast,
  ToastContainer,
  ToastManager,
  SuccessToast,
  ErrorToast,
  WarningToast,
  InfoToast,
};
export default Toast;
