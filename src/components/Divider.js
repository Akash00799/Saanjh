import { forwardRef, memo, useMemo } from "react";
import { cn } from "@/lib/utils";

// Pre-computed styles for better performance
const DIVIDER_VARIANTS = {
  solid: "border-solid",
  dashed: "border-dashed",
  dotted: "border-dotted",
  double: "border-double",
};

const DIVIDER_ORIENTATIONS = {
  horizontal: "w-full border-t",
  vertical: "h-full border-l",
};

const DIVIDER_SIZES = {
  sm: "border-1",
  md: "border-2",
  lg: "border-4",
  xl: "border-8",
};

const DIVIDER_COLORS = {
  default: "border-gray-200",
  light: "border-gray-100",
  dark: "border-gray-300",
  primary: "border-blue-200",
  secondary: "border-gray-300",
  success: "border-green-200",
  warning: "border-yellow-200",
  error: "border-red-200",
  info: "border-blue-200",
};

const BASE_DIVIDER_STYLES = "border-0";

// Memoized Divider component
const Divider = memo(
  forwardRef(
    (
      {
        orientation = "horizontal",
        variant = "solid",
        size = "md",
        color = "default",
        className = "",
        ...props
      },
      ref
    ) => {
      // Memoize divider styles
      const dividerStyles = useMemo(() => {
        const orientationStyle = DIVIDER_ORIENTATIONS[orientation];
        const variantStyle = DIVIDER_VARIANTS[variant];
        const sizeStyle = DIVIDER_SIZES[size];
        const colorStyle = DIVIDER_COLORS[color];

        return cn(
          BASE_DIVIDER_STYLES,
          orientationStyle,
          variantStyle,
          sizeStyle,
          colorStyle,
          className
        );
      }, [orientation, variant, size, color, className]);

      return <hr ref={ref} className={dividerStyles} {...props} />;
    }
  )
);

Divider.displayName = "Divider";

// Memoized TextDivider component
const TextDivider = memo(
  forwardRef(
    (
      {
        children,
        orientation = "horizontal",
        variant = "solid",
        size = "md",
        color = "default",
        textPosition = "center",
        className = "",
        ...props
      },
      ref
    ) => {
      // Memoize text divider styles
      const textDividerStyles = useMemo(() => {
        const positionStyles = {
          left: "justify-start",
          center: "justify-center",
          right: "justify-end",
        };

        return cn("flex items-center", positionStyles[textPosition], className);
      }, [textPosition, className]);

      // Memoize line styles
      const lineStyles = useMemo(() => {
        const orientationStyle = DIVIDER_ORIENTATIONS[orientation];
        const variantStyle = DIVIDER_VARIANTS[variant];
        const sizeStyle = DIVIDER_SIZES[size];
        const colorStyle = DIVIDER_COLORS[color];

        return cn(
          BASE_DIVIDER_STYLES,
          orientationStyle,
          variantStyle,
          sizeStyle,
          colorStyle,
          "flex-1"
        );
      }, [orientation, variant, size, color]);

      // Memoize text styles
      const textStyles = useMemo(() => {
        const colorStyles = {
          default: "text-gray-500",
          light: "text-gray-400",
          dark: "text-gray-600",
          primary: "text-blue-600",
          secondary: "text-gray-600",
          success: "text-green-600",
          warning: "text-yellow-600",
          error: "text-red-600",
          info: "text-blue-600",
        };

        return cn("px-4 text-sm font-medium bg-white", colorStyles[color]);
      }, [color]);

      return (
        <div ref={ref} className={textDividerStyles} {...props}>
          <hr className={lineStyles} />
          <span className={textStyles}>{children}</span>
          <hr className={lineStyles} />
        </div>
      );
    }
  )
);

TextDivider.displayName = "TextDivider";

// Memoized IconDivider component
const IconDivider = memo(
  forwardRef(
    (
      {
        icon,
        orientation = "horizontal",
        variant = "solid",
        size = "md",
        color = "default",
        className = "",
        ...props
      },
      ref
    ) => {
      // Memoize icon divider styles
      const iconDividerStyles = useMemo(() => {
        return cn("flex items-center justify-center", className);
      }, [className]);

      // Memoize line styles
      const lineStyles = useMemo(() => {
        const orientationStyle = DIVIDER_ORIENTATIONS[orientation];
        const variantStyle = DIVIDER_VARIANTS[variant];
        const sizeStyle = DIVIDER_SIZES[size];
        const colorStyle = DIVIDER_COLORS[color];

        return cn(
          BASE_DIVIDER_STYLES,
          orientationStyle,
          variantStyle,
          sizeStyle,
          colorStyle,
          "flex-1"
        );
      }, [orientation, variant, size, color]);

      // Memoize icon styles
      const iconStyles = useMemo(() => {
        const colorStyles = {
          default: "text-gray-500",
          light: "text-gray-400",
          dark: "text-gray-600",
          primary: "text-blue-600",
          secondary: "text-gray-600",
          success: "text-green-600",
          warning: "text-yellow-600",
          error: "text-red-600",
          info: "text-blue-600",
        };

        return cn("px-4 bg-white", colorStyles[color]);
      }, [color]);

      return (
        <div ref={ref} className={iconDividerStyles} {...props}>
          <hr className={lineStyles} />
          <div className={iconStyles}>{icon}</div>
          <hr className={lineStyles} />
        </div>
      );
    }
  )
);

IconDivider.displayName = "IconDivider";

// Memoized SectionDivider component
const SectionDivider = memo(
  forwardRef(
    (
      {
        title,
        description,
        orientation = "horizontal",
        variant = "solid",
        size = "md",
        color = "default",
        className = "",
        ...props
      },
      ref
    ) => {
      // Memoize section divider styles
      const sectionDividerStyles = useMemo(() => {
        return cn("space-y-4", className);
      }, [className]);

      // Memoize header styles
      const headerStyles = useMemo(() => {
        return cn("text-center space-y-2");
      }, []);

      // Memoize title styles
      const titleStyles = useMemo(() => {
        const colorStyles = {
          default: "text-gray-900",
          light: "text-gray-700",
          dark: "text-gray-900",
          primary: "text-blue-900",
          secondary: "text-gray-900",
          success: "text-green-900",
          warning: "text-yellow-900",
          error: "text-red-900",
          info: "text-blue-900",
        };

        return cn("text-lg font-semibold", colorStyles[color]);
      }, [color]);

      // Memoize description styles
      const descriptionStyles = useMemo(() => {
        const colorStyles = {
          default: "text-gray-600",
          light: "text-gray-500",
          dark: "text-gray-700",
          primary: "text-blue-700",
          secondary: "text-gray-700",
          success: "text-green-700",
          warning: "text-yellow-700",
          error: "text-red-700",
          info: "text-blue-700",
        };

        return cn("text-sm", colorStyles[color]);
      }, [color]);

      return (
        <div ref={ref} className={sectionDividerStyles} {...props}>
          {(title || description) && (
            <div className={headerStyles}>
              {title && <h3 className={titleStyles}>{title}</h3>}
              {description && (
                <p className={descriptionStyles}>{description}</p>
              )}
            </div>
          )}

          <Divider
            orientation={orientation}
            variant={variant}
            size={size}
            color={color}
          />
        </div>
      );
    }
  )
);

SectionDivider.displayName = "SectionDivider";

// Memoized Spacer component
const Spacer = memo(
  forwardRef(
    (
      { size = "md", orientation = "horizontal", className = "", ...props },
      ref
    ) => {
      // Memoize spacer styles
      const spacerStyles = useMemo(() => {
        const sizeStyles = {
          xs: orientation === "horizontal" ? "h-1" : "w-1",
          sm: orientation === "horizontal" ? "h-2" : "w-2",
          md: orientation === "horizontal" ? "h-4" : "w-4",
          lg: orientation === "horizontal" ? "h-8" : "w-8",
          xl: orientation === "horizontal" ? "h-12" : "w-12",
          "2xl": orientation === "horizontal" ? "h-16" : "w-16",
        };

        return cn("block", sizeStyles[size], className);
      }, [size, orientation, className]);

      return <div ref={ref} className={spacerStyles} {...props} />;
    }
  )
);

Spacer.displayName = "Spacer";

// Memoized GradientDivider component
const GradientDivider = memo(
  forwardRef(
    (
      {
        gradient = "from-gray-200 to-gray-300",
        orientation = "horizontal",
        size = "md",
        className = "",
        ...props
      },
      ref
    ) => {
      // Memoize gradient divider styles
      const gradientDividerStyles = useMemo(() => {
        const orientationStyles = {
          horizontal: "w-full h-1",
          vertical: "h-full w-1",
        };

        const sizeStyles = {
          sm: orientation === "horizontal" ? "h-0.5" : "w-0.5",
          md: orientation === "horizontal" ? "h-1" : "w-1",
          lg: orientation === "horizontal" ? "h-2" : "w-2",
          xl: orientation === "horizontal" ? "h-4" : "w-4",
        };

        return cn(
          "bg-gradient-to-r rounded-full",
          orientationStyles[orientation],
          sizeStyles[size],
          gradient,
          className
        );
      }, [gradient, orientation, size, className]);

      return <div ref={ref} className={gradientDividerStyles} {...props} />;
    }
  )
);

GradientDivider.displayName = "GradientDivider";

// Export all divider components
export {
  Divider,
  TextDivider,
  IconDivider,
  SectionDivider,
  Spacer,
  GradientDivider,
};
export default Divider;
