import { forwardRef, memo, useMemo, useCallback, useEffect } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

// Pre-computed styles for better performance
const MODAL_VARIANTS = {
  default: "bg-white rounded-lg shadow-xl",
  centered: "bg-white rounded-lg shadow-xl max-w-md mx-auto",
  fullscreen: "bg-white h-full w-full",
  bottom: "bg-white rounded-t-lg shadow-xl fixed bottom-0 left-0 right-0",
};

const MODAL_SIZES = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  "3xl": "max-w-3xl",
  full: "max-w-full",
};

const BACKDROP_STYLES =
  "fixed inset-0 bg-black bg-opacity-50 transition-opacity duration-300";
const MODAL_STYLES = "relative transform transition-all duration-300";

// Memoized backdrop component
const ModalBackdrop = memo(({ onClick, className }) => (
  <div
    className={cn(BACKDROP_STYLES, className)}
    onClick={onClick}
    aria-hidden="true"
  />
));

ModalBackdrop.displayName = "ModalBackdrop";

// Memoized close button
const CloseButton = memo(({ onClick, className }) => (
  <button
    onClick={onClick}
    className={cn(
      "absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 transition-colors",
      "focus:outline-none focus:ring-2 focus:ring-gray-300 rounded-full",
      className
    )}
    aria-label="Close modal"
  >
    <svg
      className="w-5 h-5"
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
));

CloseButton.displayName = "CloseButton";

const Modal = forwardRef(
  (
    {
      children,
      isOpen = false,
      onClose,
      title,
      description,
      variant = "default",
      size = "md",
      showCloseButton = true,
      closeOnBackdropClick = true,
      closeOnEscape = true,
      className = "",
      backdropClassName = "",
      contentClassName = "",
      ...props
    },
    ref
  ) => {
    // Memoize modal styles
    const modalStyles = useMemo(() => {
      const baseStyles = MODAL_STYLES;
      const variantStyles = MODAL_VARIANTS[variant];
      const sizeStyles = MODAL_SIZES[size];

      return cn(baseStyles, variantStyles, sizeStyles, className);
    }, [variant, size, className]);

    // Handle escape key
    const handleEscape = useCallback(
      (e) => {
        if (e.key === "Escape" && closeOnEscape) {
          onClose?.();
        }
      },
      [onClose, closeOnEscape]
    );

    // Handle backdrop click
    const handleBackdropClick = useCallback(
      (e) => {
        if (e.target === e.currentTarget && closeOnBackdropClick) {
          onClose?.();
        }
      },
      [onClose, closeOnBackdropClick]
    );

    // Add/remove escape key listener
    useEffect(() => {
      if (isOpen) {
        document.addEventListener("keydown", handleEscape);
        document.body.style.overflow = "hidden";

        return () => {
          document.removeEventListener("keydown", handleEscape);
          document.body.style.overflow = "unset";
        };
      }
    }, [isOpen, handleEscape]);

    // Focus management
    useEffect(() => {
      if (isOpen && ref?.current) {
        ref.current.focus();
      }
    }, [isOpen, ref]);

    if (!isOpen) return null;

    const modalContent = (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <ModalBackdrop
          onClick={handleBackdropClick}
          className={backdropClassName}
        />

        <div
          ref={ref}
          className={modalStyles}
          role="dialog"
          aria-modal="true"
          aria-labelledby={title ? "modal-title" : undefined}
          aria-describedby={description ? "modal-description" : undefined}
          tabIndex={-1}
          {...props}
        >
          {/* Header */}
          {(title || showCloseButton) && (
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                {title && (
                  <h2
                    id="modal-title"
                    className="text-lg font-semibold text-gray-900"
                  >
                    {title}
                  </h2>
                )}
                {description && (
                  <p
                    id="modal-description"
                    className="mt-1 text-sm text-gray-600"
                  >
                    {description}
                  </p>
                )}
              </div>
              {showCloseButton && <CloseButton onClick={onClose} />}
            </div>
          )}

          {/* Content */}
          <div className={cn("p-6", contentClassName)}>{children}</div>
        </div>
      </div>
    );

    // Use portal for proper rendering
    return createPortal(modalContent, document.body);
  }
);

Modal.displayName = "Modal";

export default memo(Modal);
