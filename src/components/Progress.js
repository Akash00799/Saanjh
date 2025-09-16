import { forwardRef, memo, useMemo } from "react";
import { cn } from "@/lib/utils";

// Pre-computed styles for better performance
const PROGRESS_VARIANTS = {
  default: "bg-gray-200",
  primary: "bg-blue-200",
  success: "bg-green-200",
  warning: "bg-yellow-200",
  error: "bg-red-200",
  info: "bg-blue-200",
};

const PROGRESS_FILL_VARIANTS = {
  default: "bg-blue-600",
  primary: "bg-blue-600",
  success: "bg-green-600",
  warning: "bg-yellow-500",
  error: "bg-red-600",
  info: "bg-blue-500",
};

const PROGRESS_SIZES = {
  sm: "h-1",
  md: "h-2",
  lg: "h-3",
  xl: "h-4",
};

const PROGRESS_ANIMATIONS = {
  none: "",
  pulse: "animate-pulse",
  bounce: "animate-bounce",
  spin: "animate-spin",
};

const BASE_PROGRESS_STYLES = "w-full overflow-hidden rounded-full";
const BASE_FILL_STYLES = "h-full transition-all duration-300 ease-in-out";

// Memoized Progress component
const Progress = memo(
  forwardRef(
    (
      {
        value = 0,
        max = 100,
        variant = "default",
        size = "md",
        showValue = false,
        label,
        className = "",
        fillClassName = "",
        ...props
      },
      ref
    ) => {
      // Memoize progress percentage
      const percentage = useMemo(() => {
        return Math.min(Math.max((value / max) * 100, 0), 100);
      }, [value, max]);

      // Memoize progress styles
      const progressStyles = useMemo(() => {
        const variantStyle = PROGRESS_VARIANTS[variant];
        const sizeStyle = PROGRESS_SIZES[size];

        return cn(BASE_PROGRESS_STYLES, variantStyle, sizeStyle, className);
      }, [variant, size, className]);

      // Memoize fill styles
      const fillStyles = useMemo(() => {
        const fillVariantStyle = PROGRESS_FILL_VARIANTS[variant];

        return cn(BASE_FILL_STYLES, fillVariantStyle, fillClassName);
      }, [variant, fillClassName]);

      return (
        <div className="w-full" {...props}>
          {(label || showValue) && (
            <div className="flex justify-between items-center mb-1">
              {label && (
                <span className="text-sm font-medium text-gray-700">
                  {label}
                </span>
              )}
              {showValue && (
                <span className="text-sm text-gray-500">
                  {Math.round(percentage)}%
                </span>
              )}
            </div>
          )}
          <div
            ref={ref}
            className={progressStyles}
            role="progressbar"
            aria-valuenow={value}
            aria-valuemin={0}
            aria-valuemax={max}
            aria-label={label}
          >
            <div className={fillStyles} style={{ width: `${percentage}%` }} />
          </div>
        </div>
      );
    }
  )
);

Progress.displayName = "Progress";

// Memoized CircularProgress component
const CircularProgress = memo(
  forwardRef(
    (
      {
        value = 0,
        max = 100,
        size = 120,
        strokeWidth = 8,
        variant = "default",
        showValue = true,
        label,
        className = "",
        ...props
      },
      ref
    ) => {
      // Memoize progress percentage
      const percentage = useMemo(() => {
        return Math.min(Math.max((value / max) * 100, 0), 100);
      }, [value, max]);

      // Memoize circle calculations
      const circleProps = useMemo(() => {
        const radius = (size - strokeWidth) / 2;
        const circumference = radius * 2 * Math.PI;
        const strokeDasharray = circumference;
        const strokeDashoffset =
          circumference - (percentage / 100) * circumference;

        return {
          radius,
          circumference,
          strokeDasharray,
          strokeDashoffset,
        };
      }, [size, strokeWidth, percentage]);

      // Memoize fill color
      const fillColor = useMemo(() => {
        const colors = {
          default: "#2563eb",
          primary: "#2563eb",
          success: "#059669",
          warning: "#d97706",
          error: "#dc2626",
          info: "#0284c7",
        };
        return colors[variant] || colors.default;
      }, [variant]);

      return (
        <div className="flex flex-col items-center" {...props}>
          <div className="relative" ref={ref}>
            <svg
              width={size}
              height={size}
              className={cn("transform -rotate-90", className)}
            >
              {/* Background circle */}
              <circle
                cx={size / 2}
                cy={size / 2}
                r={circleProps.radius}
                stroke="currentColor"
                strokeWidth={strokeWidth}
                fill="transparent"
                className="text-gray-200"
              />
              {/* Progress circle */}
              <circle
                cx={size / 2}
                cy={size / 2}
                r={circleProps.radius}
                stroke={fillColor}
                strokeWidth={strokeWidth}
                fill="transparent"
                strokeDasharray={circleProps.strokeDasharray}
                strokeDashoffset={circleProps.strokeDashoffset}
                strokeLinecap="round"
                className="transition-all duration-300 ease-in-out"
              />
            </svg>
            {showValue && (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-lg font-semibold text-gray-700">
                  {Math.round(percentage)}%
                </span>
              </div>
            )}
          </div>
          {label && (
            <span className="mt-2 text-sm font-medium text-gray-700">
              {label}
            </span>
          )}
        </div>
      );
    }
  )
);

CircularProgress.displayName = "CircularProgress";

// Memoized StepProgress component
const StepProgress = memo(
  forwardRef(
    (
      {
        steps = [],
        currentStep = 0,
        variant = "default",
        size = "md",
        className = "",
        ...props
      },
      ref
    ) => {
      // Memoize step styles
      const stepStyles = useMemo(() => {
        const sizeStyles = {
          sm: "w-6 h-6 text-xs",
          md: "w-8 h-8 text-sm",
          lg: "w-10 h-10 text-base",
        };

        return sizeStyles[size] || sizeStyles.md;
      }, [size]);

      return (
        <div
          ref={ref}
          className={cn("flex items-center justify-between", className)}
          {...props}
        >
          {steps.map((step, index) => {
            const isCompleted = index < currentStep;
            const isCurrent = index === currentStep;
            const isUpcoming = index > currentStep;

            return (
              <div key={step.id || index} className="flex items-center">
                {/* Step circle */}
                <div
                  className={cn(
                    "rounded-full flex items-center justify-center font-medium transition-all duration-300",
                    stepStyles,
                    isCompleted
                      ? "bg-green-600 text-white"
                      : isCurrent
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 text-gray-600"
                  )}
                >
                  {isCompleted ? (
                    <svg
                      className="w-4 h-4"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ) : (
                    index + 1
                  )}
                </div>

                {/* Step label */}
                {step.label && (
                  <div className="ml-2">
                    <div
                      className={cn(
                        "text-sm font-medium",
                        isCompleted || isCurrent
                          ? "text-gray-900"
                          : "text-gray-500"
                      )}
                    >
                      {step.label}
                    </div>
                    {step.description && (
                      <div className="text-xs text-gray-500">
                        {step.description}
                      </div>
                    )}
                  </div>
                )}

                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div
                    className={cn(
                      "flex-1 h-0.5 mx-4 transition-colors duration-300",
                      isCompleted ? "bg-green-600" : "bg-gray-200"
                    )}
                  />
                )}
              </div>
            );
          })}
        </div>
      );
    }
  )
);

StepProgress.displayName = "StepProgress";

// Memoized LoadingProgress component
const LoadingProgress = memo(
  forwardRef(
    (
      {
        isLoading = false,
        progress = 0,
        label = "Loading...",
        variant = "default",
        size = "md",
        className = "",
        ...props
      },
      ref
    ) => {
      if (!isLoading) return null;

      return (
        <div
          ref={ref}
          className={cn("flex flex-col items-center space-y-2", className)}
          {...props}
        >
          <Progress
            value={progress}
            variant={variant}
            size={size}
            showValue={true}
            label={label}
          />
        </div>
      );
    }
  )
);

LoadingProgress.displayName = "LoadingProgress";

// Memoized UploadProgress component
const UploadProgress = memo(
  forwardRef(
    (
      {
        file,
        progress = 0,
        onCancel,
        variant = "default",
        size = "md",
        className = "",
        ...props
      },
      ref
    ) => {
      // Memoize file size
      const fileSize = useMemo(() => {
        if (!file) return "0 B";
        const bytes = file.size;
        const sizes = ["B", "KB", "MB", "GB"];
        const i = Math.floor(Math.log(bytes) / Math.log(1024));
        return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`;
      }, [file]);

      return (
        <div
          ref={ref}
          className={cn(
            "w-full p-4 border border-gray-200 rounded-lg",
            className
          )}
          {...props}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>
              </div>
              <div>
                <div className="text-sm font-medium text-gray-900 truncate">
                  {file?.name || "Uploading file..."}
                </div>
                <div className="text-xs text-gray-500">{fileSize}</div>
              </div>
            </div>
            {onCancel && (
              <button
                onClick={onCancel}
                className="text-gray-400 hover:text-gray-600 transition-colors"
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
          <Progress
            value={progress}
            variant={variant}
            size={size}
            showValue={true}
          />
        </div>
      );
    }
  )
);

UploadProgress.displayName = "UploadProgress";

// Export all progress components
export {
  Progress,
  CircularProgress,
  StepProgress,
  LoadingProgress,
  UploadProgress,
};
export default Progress;
