import {
  forwardRef,
  memo,
  useMemo,
  useCallback,
  useState,
  useEffect,
  useRef,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

// Pre-computed styles for better performance
const TOOLTIP_VARIANTS = {
  default: "bg-gray-900 text-white",
  light: "bg-white text-gray-900 border border-gray-200 shadow-lg",
  dark: "bg-gray-800 text-white",
  success: "bg-green-600 text-white",
  warning: "bg-yellow-500 text-white",
  error: "bg-red-600 text-white",
  info: "bg-blue-600 text-white",
};

const TOOLTIP_SIZES = {
  sm: "text-xs px-2 py-1",
  md: "text-sm px-3 py-1.5",
  lg: "text-base px-4 py-2",
};

const TOOLTIP_POSITIONS = {
  top: "bottom-full left-1/2 transform -translate-x-1/2 mb-2",
  bottom: "top-full left-1/2 transform -translate-x-1/2 mt-2",
  left: "right-full top-1/2 transform -translate-y-1/2 mr-2",
  right: "left-full top-1/2 transform -translate-y-1/2 ml-2",
  "top-left": "bottom-full left-0 mb-2",
  "top-right": "bottom-full right-0 mb-2",
  "bottom-left": "top-full left-0 mt-2",
  "bottom-right": "top-full right-0 mt-2",
};

const ARROW_POSITIONS = {
  top: "top-full left-1/2 transform -translate-x-1/2 border-t-gray-900",
  bottom: "bottom-full left-1/2 transform -translate-x-1/2 border-b-gray-900",
  left: "left-full top-1/2 transform -translate-y-1/2 border-l-gray-900",
  right: "right-full top-1/2 transform -translate-y-1/2 border-r-gray-900",
  "top-left": "top-full left-3 border-t-gray-900",
  "top-right": "top-full right-3 border-t-gray-900",
  "bottom-left": "bottom-full left-3 border-b-gray-900",
  "bottom-right": "bottom-full right-3 border-b-gray-900",
};

const BASE_TOOLTIP_STYLES =
  "absolute z-50 max-w-xs rounded-md font-medium transition-all duration-200 ease-in-out";
const BASE_ARROW_STYLES = "absolute w-0 h-0 border-4 border-transparent";

// Memoized TooltipArrow component
const TooltipArrow = memo(
  ({ position = "top", variant = "default", className = "" }) => {
    // Memoize arrow styles
    const arrowStyles = useMemo(() => {
      const positionStyle = ARROW_POSITIONS[position];
      const variantStyle = variant === "light" ? "border-gray-200" : "";

      return cn(BASE_ARROW_STYLES, positionStyle, variantStyle, className);
    }, [position, variant, className]);

    return <div className={arrowStyles} />;
  }
);

TooltipArrow.displayName = "TooltipArrow";

// Memoized Tooltip component
const Tooltip = memo(
  forwardRef(
    (
      {
        children,
        content,
        position = "top",
        variant = "default",
        size = "md",
        isVisible = false,
        delay = 300,
        className = "",
        ...props
      },
      ref
    ) => {
      const [isOpen, setIsOpen] = useState(false);
      const [tooltipPosition, setTooltipPosition] = useState({
        top: 0,
        left: 0,
      });
      const triggerRef = useRef(null);
      const tooltipRef = useRef(null);
      const timeoutRef = useRef(null);

      // Memoize tooltip styles
      const tooltipStyles = useMemo(() => {
        const variantStyle = TOOLTIP_VARIANTS[variant];
        const sizeStyle = TOOLTIP_SIZES[size];
        const positionStyle = TOOLTIP_POSITIONS[position];

        return cn(
          BASE_TOOLTIP_STYLES,
          variantStyle,
          sizeStyle,
          positionStyle,
          className
        );
      }, [variant, size, position, className]);

      // Handle mouse enter
      const handleMouseEnter = useCallback(() => {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }
        timeoutRef.current = setTimeout(() => {
          setIsOpen(true);
        }, delay);
      }, [delay]);

      // Handle mouse leave
      const handleMouseLeave = useCallback(() => {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }
        setIsOpen(false);
      }, []);

      // Update tooltip position
      const updatePosition = useCallback(() => {
        if (triggerRef.current && tooltipRef.current) {
          const triggerRect = triggerRef.current.getBoundingClientRect();
          const tooltipRect = tooltipRef.current.getBoundingClientRect();

          let top = 0;
          let left = 0;

          switch (position) {
            case "top":
              top = triggerRect.top - tooltipRect.height - 8;
              left =
                triggerRect.left +
                triggerRect.width / 2 -
                tooltipRect.width / 2;
              break;
            case "bottom":
              top = triggerRect.bottom + 8;
              left =
                triggerRect.left +
                triggerRect.width / 2 -
                tooltipRect.width / 2;
              break;
            case "left":
              top =
                triggerRect.top +
                triggerRect.height / 2 -
                tooltipRect.height / 2;
              left = triggerRect.left - tooltipRect.width - 8;
              break;
            case "right":
              top =
                triggerRect.top +
                triggerRect.height / 2 -
                tooltipRect.height / 2;
              left = triggerRect.right + 8;
              break;
            case "top-left":
              top = triggerRect.top - tooltipRect.height - 8;
              left = triggerRect.left;
              break;
            case "top-right":
              top = triggerRect.top - tooltipRect.height - 8;
              left = triggerRect.right - tooltipRect.width;
              break;
            case "bottom-left":
              top = triggerRect.bottom + 8;
              left = triggerRect.left;
              break;
            case "bottom-right":
              top = triggerRect.bottom + 8;
              left = triggerRect.right - tooltipRect.width;
              break;
          }

          setTooltipPosition({
            top: top + window.scrollY,
            left: left + window.scrollX,
          });
        }
      }, [position]);

      // Update position when tooltip opens
      useEffect(() => {
        if (isOpen) {
          updatePosition();
        }
      }, [isOpen, updatePosition]);

      // Handle scroll and resize
      useEffect(() => {
        if (isOpen) {
          const handleUpdate = () => updatePosition();
          window.addEventListener("scroll", handleUpdate);
          window.addEventListener("resize", handleUpdate);

          return () => {
            window.removeEventListener("scroll", handleUpdate);
            window.removeEventListener("resize", handleUpdate);
          };
        }
      }, [isOpen, updatePosition]);

      // Cleanup timeout on unmount
      useEffect(() => {
        return () => {
          if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
          }
        };
      }, []);

      const tooltipContent = isOpen ? (
        <div
          ref={tooltipRef}
          className={tooltipStyles}
          style={{
            position: "absolute",
            top: tooltipPosition.top,
            left: tooltipPosition.left,
          }}
          role="tooltip"
          {...props}
        >
          {content}
          <TooltipArrow position={position} variant={variant} />
        </div>
      ) : null;

      return (
        <>
          <div
            ref={triggerRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="inline-block"
          >
            {children}
          </div>
          {createPortal(tooltipContent, document.body)}
        </>
      );
    }
  )
);

Tooltip.displayName = "Tooltip";

// Memoized SimpleTooltip component
const SimpleTooltip = memo(
  forwardRef(
    (
      {
        children,
        title,
        position = "top",
        variant = "default",
        size = "md",
        delay = 300,
        className = "",
        ...props
      },
      ref
    ) => {
      return (
        <Tooltip
          ref={ref}
          content={title}
          position={position}
          variant={variant}
          size={size}
          delay={delay}
          className={className}
          {...props}
        >
          {children}
        </Tooltip>
      );
    }
  )
);

SimpleTooltip.displayName = "SimpleTooltip";

// Memoized InfoTooltip component
const InfoTooltip = memo(
  forwardRef(
    (
      {
        children,
        info,
        position = "top",
        size = "md",
        className = "",
        ...props
      },
      ref
    ) => {
      return (
        <Tooltip
          ref={ref}
          content={
            <div className="space-y-1">
              <div className="font-semibold">Info</div>
              <div className="text-sm">{info}</div>
            </div>
          }
          position={position}
          variant="info"
          size={size}
          className={className}
          {...props}
        >
          {children}
        </Tooltip>
      );
    }
  )
);

InfoTooltip.displayName = "InfoTooltip";

// Memoized HelpTooltip component
const HelpTooltip = memo(
  forwardRef(
    (
      {
        children,
        help,
        position = "top",
        size = "md",
        className = "",
        ...props
      },
      ref
    ) => {
      return (
        <Tooltip
          ref={ref}
          content={
            <div className="space-y-1">
              <div className="font-semibold">Help</div>
              <div className="text-sm">{help}</div>
            </div>
          }
          position={position}
          variant="light"
          size={size}
          className={className}
          {...props}
        >
          {children}
        </Tooltip>
      );
    }
  )
);

HelpTooltip.displayName = "HelpTooltip";

// Memoized ErrorTooltip component
const ErrorTooltip = memo(
  forwardRef(
    (
      {
        children,
        error,
        position = "top",
        size = "md",
        className = "",
        ...props
      },
      ref
    ) => {
      return (
        <Tooltip
          ref={ref}
          content={
            <div className="space-y-1">
              <div className="font-semibold">Error</div>
              <div className="text-sm">{error}</div>
            </div>
          }
          position={position}
          variant="error"
          size={size}
          className={className}
          {...props}
        >
          {children}
        </Tooltip>
      );
    }
  )
);

ErrorTooltip.displayName = "ErrorTooltip";

// Export all tooltip components
export { Tooltip, SimpleTooltip, InfoTooltip, HelpTooltip, ErrorTooltip };
export default Tooltip;
