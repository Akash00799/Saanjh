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
const DROPDOWN_VARIANTS = {
  default: "bg-white border border-gray-300 shadow-lg",
  filled: "bg-gray-50 border border-gray-200 shadow-md",
  outlined: "bg-transparent border-2 border-gray-300 shadow-none",
  minimal: "bg-white border-0 shadow-lg",
};

const DROPDOWN_SIZES = {
  sm: "text-sm py-1",
  md: "text-sm py-2",
  lg: "text-base py-3",
};

const TRIGGER_SIZES = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-sm",
  lg: "px-5 py-3 text-base",
};

const BASE_DROPDOWN_STYLES =
  "absolute z-50 min-w-full rounded-md transition-all duration-200 ease-in-out";
const BASE_TRIGGER_STYLES =
  "flex items-center justify-between w-full font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2";
const BASE_OPTION_STYLES =
  "flex items-center px-4 py-2 text-sm cursor-pointer transition-colors duration-200 hover:bg-gray-100 focus:bg-gray-100 focus:outline-none";

// Memoized DropdownOption component
const DropdownOption = memo(
  ({
    children,
    value,
    isSelected = false,
    isDisabled = false,
    className = "",
    onClick,
    ...props
  }) => {
    // Memoize option styles
    const optionStyles = useMemo(() => {
      const selectedStyle = isSelected ? "bg-blue-50 text-blue-700" : "";
      const disabledStyle = isDisabled ? "opacity-50 cursor-not-allowed" : "";

      return cn(BASE_OPTION_STYLES, selectedStyle, disabledStyle, className);
    }, [isSelected, isDisabled, className]);

    const handleClick = useCallback(() => {
      if (!isDisabled) {
        onClick?.(value);
      }
    }, [isDisabled, onClick, value]);

    return (
      <div
        className={optionStyles}
        onClick={handleClick}
        role="option"
        aria-selected={isSelected}
        {...props}
      >
        {children}
      </div>
    );
  }
);

DropdownOption.displayName = "DropdownOption";

// Memoized Dropdown component
const Dropdown = memo(
  forwardRef(
    (
      {
        children,
        isOpen = false,
        onToggle,
        variant = "default",
        size = "md",
        className = "",
        ...props
      },
      ref
    ) => {
      // Memoize dropdown styles
      const dropdownStyles = useMemo(() => {
        const variantStyle = DROPDOWN_VARIANTS[variant];
        const sizeStyle = DROPDOWN_SIZES[size];

        return cn(BASE_DROPDOWN_STYLES, variantStyle, sizeStyle, className);
      }, [variant, size, className]);

      return (
        <div ref={ref} className={dropdownStyles} role="listbox" {...props}>
          {children}
        </div>
      );
    }
  )
);

Dropdown.displayName = "Dropdown";

// Memoized DropdownTrigger component
const DropdownTrigger = memo(
  forwardRef(
    (
      {
        children,
        isOpen = false,
        onToggle,
        variant = "default",
        size = "md",
        className = "",
        ...props
      },
      ref
    ) => {
      // Memoize trigger styles
      const triggerStyles = useMemo(() => {
        const variantStyle = DROPDOWN_VARIANTS[variant];
        const sizeStyle = TRIGGER_SIZES[size];

        return cn(
          BASE_TRIGGER_STYLES,
          variantStyle,
          sizeStyle,
          "rounded-md",
          className
        );
      }, [variant, size, className]);

      const handleClick = useCallback(() => {
        onToggle?.();
      }, [onToggle]);

      return (
        <button
          ref={ref}
          className={triggerStyles}
          onClick={handleClick}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          {...props}
        >
          {children}
          <svg
            className={cn(
              "w-4 h-4 ml-2 transition-transform duration-200",
              isOpen ? "rotate-180" : "rotate-0"
            )}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
      );
    }
  )
);

DropdownTrigger.displayName = "DropdownTrigger";

// Memoized ControlledDropdown component
const ControlledDropdown = memo(
  forwardRef(
    (
      {
        options = [],
        value,
        onChange,
        placeholder = "Select an option",
        variant = "default",
        size = "md",
        isDisabled = false,
        className = "",
        ...props
      },
      ref
    ) => {
      const [isOpen, setIsOpen] = useState(false);
      const [position, setPosition] = useState({ top: 0, left: 0, width: 0 });
      const triggerRef = useRef(null);
      const dropdownRef = useRef(null);

      // Memoize selected option
      const selectedOption = useMemo(() => {
        return options.find((option) => option.value === value);
      }, [options, value]);

      // Memoize trigger styles
      const triggerStyles = useMemo(() => {
        const variantStyle = DROPDOWN_VARIANTS[variant];
        const sizeStyle = TRIGGER_SIZES[size];
        const disabledStyle = isDisabled ? "opacity-50 cursor-not-allowed" : "";

        return cn(
          BASE_TRIGGER_STYLES,
          variantStyle,
          sizeStyle,
          "rounded-md",
          disabledStyle,
          className
        );
      }, [variant, size, isDisabled, className]);

      // Handle option selection
      const handleOptionSelect = useCallback(
        (optionValue) => {
          onChange?.(optionValue);
          setIsOpen(false);
        },
        [onChange]
      );

      // Handle toggle
      const handleToggle = useCallback(() => {
        if (!isDisabled) {
          setIsOpen((prev) => !prev);
        }
      }, [isDisabled]);

      // Handle outside click
      useEffect(() => {
        const handleClickOutside = (event) => {
          if (
            dropdownRef.current &&
            !dropdownRef.current.contains(event.target) &&
            triggerRef.current &&
            !triggerRef.current.contains(event.target)
          ) {
            setIsOpen(false);
          }
        };

        if (isOpen) {
          document.addEventListener("mousedown", handleClickOutside);
          return () =>
            document.removeEventListener("mousedown", handleClickOutside);
        }
      }, [isOpen]);

      // Handle escape key
      useEffect(() => {
        const handleEscape = (event) => {
          if (event.key === "Escape") {
            setIsOpen(false);
          }
        };

        if (isOpen) {
          document.addEventListener("keydown", handleEscape);
          return () => document.removeEventListener("keydown", handleEscape);
        }
      }, [isOpen]);

      // Update position
      useEffect(() => {
        if (isOpen && triggerRef.current) {
          const rect = triggerRef.current.getBoundingClientRect();
          setPosition({
            top: rect.bottom + window.scrollY,
            left: rect.left + window.scrollX,
            width: rect.width,
          });
        }
      }, [isOpen]);

      const dropdownContent = isOpen ? (
        <Dropdown
          ref={dropdownRef}
          variant={variant}
          size={size}
          style={{
            position: "absolute",
            top: position.top,
            left: position.left,
            width: position.width,
          }}
        >
          {options.map((option) => (
            <DropdownOption
              key={option.value}
              value={option.value}
              isSelected={option.value === value}
              isDisabled={option.disabled}
              onClick={handleOptionSelect}
            >
              {option.label}
            </DropdownOption>
          ))}
        </Dropdown>
      ) : null;

      return (
        <div className="relative" ref={ref} {...props}>
          <button
            ref={triggerRef}
            className={triggerStyles}
            onClick={handleToggle}
            disabled={isDisabled}
            aria-expanded={isOpen}
            aria-haspopup="listbox"
          >
            <span className="truncate">
              {selectedOption ? selectedOption.label : placeholder}
            </span>
            <svg
              className={cn(
                "w-4 h-4 ml-2 transition-transform duration-200",
                isOpen ? "rotate-180" : "rotate-0"
              )}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          {createPortal(dropdownContent, document.body)}
        </div>
      );
    }
  )
);

ControlledDropdown.displayName = "ControlledDropdown";

// Memoized MultiSelectDropdown component
const MultiSelectDropdown = memo(
  forwardRef(
    (
      {
        options = [],
        value = [],
        onChange,
        placeholder = "Select options",
        variant = "default",
        size = "md",
        isDisabled = false,
        className = "",
        ...props
      },
      ref
    ) => {
      const [isOpen, setIsOpen] = useState(false);
      const [position, setPosition] = useState({ top: 0, left: 0, width: 0 });
      const triggerRef = useRef(null);
      const dropdownRef = useRef(null);

      // Memoize selected options
      const selectedOptions = useMemo(() => {
        return options.filter((option) => value.includes(option.value));
      }, [options, value]);

      // Memoize trigger styles
      const triggerStyles = useMemo(() => {
        const variantStyle = DROPDOWN_VARIANTS[variant];
        const sizeStyle = TRIGGER_SIZES[size];
        const disabledStyle = isDisabled ? "opacity-50 cursor-not-allowed" : "";

        return cn(
          BASE_TRIGGER_STYLES,
          variantStyle,
          sizeStyle,
          "rounded-md",
          disabledStyle,
          className
        );
      }, [variant, size, isDisabled, className]);

      // Handle option toggle
      const handleOptionToggle = useCallback(
        (optionValue) => {
          const newValue = value.includes(optionValue)
            ? value.filter((v) => v !== optionValue)
            : [...value, optionValue];
          onChange?.(newValue);
        },
        [value, onChange]
      );

      // Handle toggle
      const handleToggle = useCallback(() => {
        if (!isDisabled) {
          setIsOpen((prev) => !prev);
        }
      }, [isDisabled]);

      // Handle outside click
      useEffect(() => {
        const handleClickOutside = (event) => {
          if (
            dropdownRef.current &&
            !dropdownRef.current.contains(event.target) &&
            triggerRef.current &&
            !triggerRef.current.contains(event.target)
          ) {
            setIsOpen(false);
          }
        };

        if (isOpen) {
          document.addEventListener("mousedown", handleClickOutside);
          return () =>
            document.removeEventListener("mousedown", handleClickOutside);
        }
      }, [isOpen]);

      // Update position
      useEffect(() => {
        if (isOpen && triggerRef.current) {
          const rect = triggerRef.current.getBoundingClientRect();
          setPosition({
            top: rect.bottom + window.scrollY,
            left: rect.left + window.scrollX,
            width: rect.width,
          });
        }
      }, [isOpen]);

      const dropdownContent = isOpen ? (
        <Dropdown
          ref={dropdownRef}
          variant={variant}
          size={size}
          style={{
            position: "absolute",
            top: position.top,
            left: position.left,
            width: position.width,
          }}
        >
          {options.map((option) => (
            <DropdownOption
              key={option.value}
              value={option.value}
              isSelected={value.includes(option.value)}
              isDisabled={option.disabled}
              onClick={handleOptionToggle}
            >
              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={value.includes(option.value)}
                  onChange={() => {}}
                  className="mr-3 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                {option.label}
              </div>
            </DropdownOption>
          ))}
        </Dropdown>
      ) : null;

      return (
        <div className="relative" ref={ref} {...props}>
          <button
            ref={triggerRef}
            className={triggerStyles}
            onClick={handleToggle}
            disabled={isDisabled}
            aria-expanded={isOpen}
            aria-haspopup="listbox"
          >
            <span className="truncate">
              {selectedOptions.length > 0
                ? `${selectedOptions.length} selected`
                : placeholder}
            </span>
            <svg
              className={cn(
                "w-4 h-4 ml-2 transition-transform duration-200",
                isOpen ? "rotate-180" : "rotate-0"
              )}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          {createPortal(dropdownContent, document.body)}
        </div>
      );
    }
  )
);

MultiSelectDropdown.displayName = "MultiSelectDropdown";

// Export all dropdown components
export {
  Dropdown,
  DropdownTrigger,
  DropdownOption,
  ControlledDropdown,
  MultiSelectDropdown,
};
export default ControlledDropdown;
