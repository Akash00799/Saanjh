import { forwardRef, memo, useMemo, useCallback } from "react";
import { cn } from "@/lib/utils";

// Pre-computed styles for better performance
const INPUT_VARIANTS = {
  default: "border-gray-300 focus:border-blue-500 focus:ring-blue-500",
  error: "border-red-300 focus:border-red-500 focus:ring-red-500",
  success: "border-green-300 focus:border-green-500 focus:ring-green-500",
  warning: "border-yellow-300 focus:border-yellow-500 focus:ring-yellow-500",
};

const INPUT_SIZES = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-3 py-2 text-sm",
  lg: "px-4 py-3 text-base",
};

const LABEL_SIZES = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-base",
};

const BASE_INPUT_STYLES =
  "w-full border rounded-md bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-offset-0 disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed";

// Memoized FormField component
const FormField = memo(
  forwardRef(
    (
      {
        label,
        error,
        success,
        warning,
        required = false,
        size = "md",
        className = "",
        labelClassName = "",
        inputClassName = "",
        ...props
      },
      ref
    ) => {
      // Determine input variant based on state
      const variant = useMemo(() => {
        if (error) return "error";
        if (success) return "success";
        if (warning) return "warning";
        return "default";
      }, [error, success, warning]);

      // Memoize input styles
      const inputStyles = useMemo(() => {
        const variantStyle = INPUT_VARIANTS[variant];
        const sizeStyle = INPUT_SIZES[size];

        return cn(BASE_INPUT_STYLES, variantStyle, sizeStyle, inputClassName);
      }, [variant, size, inputClassName]);

      // Memoize label styles
      const labelStyles = useMemo(() => {
        const sizeStyle = LABEL_SIZES[size];
        const stateStyle = error
          ? "text-red-700"
          : success
          ? "text-green-700"
          : warning
          ? "text-yellow-700"
          : "text-gray-700";

        return cn(
          "block font-medium mb-1",
          sizeStyle,
          stateStyle,
          labelClassName
        );
      }, [size, error, success, warning, labelClassName]);

      return (
        <div className={cn("space-y-1", className)}>
          {label && (
            <label className={labelStyles}>
              {label}
              {required && <span className="text-red-500 ml-1">*</span>}
            </label>
          )}

          <input ref={ref} className={inputStyles} {...props} />

          {/* Error message */}
          {error && <p className="text-xs text-red-600 mt-1">{error}</p>}

          {/* Success message */}
          {success && <p className="text-xs text-green-600 mt-1">{success}</p>}

          {/* Warning message */}
          {warning && <p className="text-xs text-yellow-600 mt-1">{warning}</p>}
        </div>
      );
    }
  )
);

FormField.displayName = "FormField";

// Memoized FormSelect component
const FormSelect = memo(
  forwardRef(
    (
      {
        label,
        options = [],
        placeholder = "Select an option",
        error,
        success,
        warning,
        required = false,
        size = "md",
        className = "",
        labelClassName = "",
        selectClassName = "",
        ...props
      },
      ref
    ) => {
      // Determine select variant based on state
      const variant = useMemo(() => {
        if (error) return "error";
        if (success) return "success";
        if (warning) return "warning";
        return "default";
      }, [error, success, warning]);

      // Memoize select styles
      const selectStyles = useMemo(() => {
        const variantStyle = INPUT_VARIANTS[variant];
        const sizeStyle = INPUT_SIZES[size];

        return cn(BASE_INPUT_STYLES, variantStyle, sizeStyle, selectClassName);
      }, [variant, size, selectClassName]);

      // Memoize label styles
      const labelStyles = useMemo(() => {
        const sizeStyle = LABEL_SIZES[size];
        const stateStyle = error
          ? "text-red-700"
          : success
          ? "text-green-700"
          : warning
          ? "text-yellow-700"
          : "text-gray-700";

        return cn(
          "block font-medium mb-1",
          sizeStyle,
          stateStyle,
          labelClassName
        );
      }, [size, error, success, warning, labelClassName]);

      return (
        <div className={cn("space-y-1", className)}>
          {label && (
            <label className={labelStyles}>
              {label}
              {required && <span className="text-red-500 ml-1">*</span>}
            </label>
          )}

          <select ref={ref} className={selectStyles} {...props}>
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          {/* Error message */}
          {error && <p className="text-xs text-red-600 mt-1">{error}</p>}

          {/* Success message */}
          {success && <p className="text-xs text-green-600 mt-1">{success}</p>}

          {/* Warning message */}
          {warning && <p className="text-xs text-yellow-600 mt-1">{warning}</p>}
        </div>
      );
    }
  )
);

FormSelect.displayName = "FormSelect";

// Memoized FormTextarea component
const FormTextarea = memo(
  forwardRef(
    (
      {
        label,
        error,
        success,
        warning,
        required = false,
        size = "md",
        rows = 3,
        className = "",
        labelClassName = "",
        textareaClassName = "",
        ...props
      },
      ref
    ) => {
      // Determine textarea variant based on state
      const variant = useMemo(() => {
        if (error) return "error";
        if (success) return "success";
        if (warning) return "warning";
        return "default";
      }, [error, success, warning]);

      // Memoize textarea styles
      const textareaStyles = useMemo(() => {
        const variantStyle = INPUT_VARIANTS[variant];
        const sizeStyle = INPUT_SIZES[size];

        return cn(
          BASE_INPUT_STYLES,
          "resize-vertical min-h-[80px]",
          variantStyle,
          sizeStyle,
          textareaClassName
        );
      }, [variant, size, textareaClassName]);

      // Memoize label styles
      const labelStyles = useMemo(() => {
        const sizeStyle = LABEL_SIZES[size];
        const stateStyle = error
          ? "text-red-700"
          : success
          ? "text-green-700"
          : warning
          ? "text-yellow-700"
          : "text-gray-700";

        return cn(
          "block font-medium mb-1",
          sizeStyle,
          stateStyle,
          labelClassName
        );
      }, [size, error, success, warning, labelClassName]);

      return (
        <div className={cn("space-y-1", className)}>
          {label && (
            <label className={labelStyles}>
              {label}
              {required && <span className="text-red-500 ml-1">*</span>}
            </label>
          )}

          <textarea
            ref={ref}
            rows={rows}
            className={textareaStyles}
            {...props}
          />

          {/* Error message */}
          {error && <p className="text-xs text-red-600 mt-1">{error}</p>}

          {/* Success message */}
          {success && <p className="text-xs text-green-600 mt-1">{success}</p>}

          {/* Warning message */}
          {warning && <p className="text-xs text-yellow-600 mt-1">{warning}</p>}
        </div>
      );
    }
  )
);

FormTextarea.displayName = "FormTextarea";

// Memoized FormGroup component
const FormGroup = memo(({ children, className = "", ...props }) => (
  <div className={cn("space-y-4", className)} {...props}>
    {children}
  </div>
));

FormGroup.displayName = "FormGroup";

// Export all form components
export { FormField, FormSelect, FormTextarea, FormGroup };

const FormComponents = { FormField, FormSelect, FormTextarea, FormGroup };
export default FormComponents;
