/**
 * Dynamic Product Variants System
 * Handles colors and sizes dynamically based on database/API data
 */

// Color configuration with proper CSS classes
export const COLOR_CONFIG = {
  // Basic colors
  Black: { class: "bg-black", hex: "#000000" },
  White: { class: "bg-white border border-gray-300", hex: "#FFFFFF" },
  Red: { class: "bg-red-500", hex: "#EF4444" },
  Blue: { class: "bg-blue-500", hex: "#3B82F6" },
  Green: { class: "bg-green-500", hex: "#10B981" },
  Yellow: { class: "bg-yellow-400", hex: "#FBBF24" },
  Pink: { class: "bg-pink-500", hex: "#EC4899" },
  Purple: { class: "bg-purple-500", hex: "#8B5CF6" },
  Orange: { class: "bg-orange-500", hex: "#F97316" },
  Gray: { class: "bg-gray-500", hex: "#6B7280" },
  Brown: { class: "bg-amber-700", hex: "#B45309" },
  Navy: { class: "bg-blue-900", hex: "#1E3A8A" },
  Maroon: { class: "bg-red-800", hex: "#991B1B" },
  Teal: { class: "bg-teal-500", hex: "#14B8A6" },
  Cyan: { class: "bg-cyan-500", hex: "#06B6D4" },
  Indigo: { class: "bg-indigo-500", hex: "#6366F1" },
  Lime: { class: "bg-lime-500", hex: "#84CC16" },
  Rose: { class: "bg-rose-500", hex: "#F43F5E" },
  Sky: { class: "bg-sky-500", hex: "#0EA5E9" },
  Emerald: { class: "bg-emerald-500", hex: "#10B981" },
  Violet: { class: "bg-violet-500", hex: "#8B5CF6" },
  Fuchsia: { class: "bg-fuchsia-500", hex: "#D946EF" },
  Slate: { class: "bg-slate-500", hex: "#64748B" },
  Zinc: { class: "bg-zinc-500", hex: "#71717A" },
  Neutral: { class: "bg-neutral-500", hex: "#737373" },
  Stone: { class: "bg-stone-500", hex: "#78716C" },
  Amber: { class: "bg-amber-500", hex: "#F59E0B" },
  Lime: { class: "bg-lime-500", hex: "#84CC16" },
  Green: { class: "bg-green-500", hex: "#22C55E" },
  Emerald: { class: "bg-emerald-500", hex: "#10B981" },
  Teal: { class: "bg-teal-500", hex: "#14B8A6" },
  Cyan: { class: "bg-cyan-500", hex: "#06B6D4" },
  Sky: { class: "bg-sky-500", hex: "#0EA5E9" },
  Blue: { class: "bg-blue-500", hex: "#3B82F6" },
  Indigo: { class: "bg-indigo-500", hex: "#6366F1" },
  Violet: { class: "bg-violet-500", hex: "#8B5CF6" },
  Purple: { class: "bg-purple-500", hex: "#A855F7" },
  Fuchsia: { class: "bg-fuchsia-500", hex: "#D946EF" },
  Pink: { class: "bg-pink-500", hex: "#EC4899" },
  Rose: { class: "bg-rose-500", hex: "#F43F5E" },

  // Special colors for Indian wear
  "Bright Blue": { class: "bg-blue-500", hex: "#3B82F6" },
  "Golden Yellow": { class: "bg-yellow-400", hex: "#FBBF24" },
  "Emerald Green": { class: "bg-green-500", hex: "#10B981" },
  "Crimson Red": { class: "bg-red-600", hex: "#DC2626" },
  "Royal Blue": { class: "bg-blue-700", hex: "#1D4ED8" },
  "Forest Green": { class: "bg-green-700", hex: "#15803D" },
  "Sunset Orange": { class: "bg-orange-500", hex: "#F97316" },
  "Deep Purple": { class: "bg-purple-700", hex: "#7C3AED" },
  "Coral Pink": { class: "bg-pink-400", hex: "#F472B6" },
  Turquoise: { class: "bg-cyan-400", hex: "#22D3EE" },
  Magenta: { class: "bg-fuchsia-600", hex: "#C026D3" },
  Burgundy: { class: "bg-red-800", hex: "#991B1B" },
  "Navy Blue": { class: "bg-blue-900", hex: "#1E3A8A" },
  "Olive Green": { class: "bg-green-600", hex: "#16A34A" },
  "Rust Orange": { class: "bg-orange-600", hex: "#EA580C" },
  "Wine Red": { class: "bg-red-700", hex: "#B91C1C" },
  "Midnight Blue": { class: "bg-blue-800", hex: "#1E40AF" },
  "Sage Green": { class: "bg-green-500", hex: "#22C55E" },
  Terracotta: { class: "bg-orange-700", hex: "#C2410C" },
  Plum: { class: "bg-purple-600", hex: "#9333EA" },
};

// Size configuration
export const SIZE_CONFIG = {
  // Standard sizes
  XS: { available: true, label: "XS" },
  S: { available: true, label: "S" },
  M: { available: true, label: "M" },
  L: { available: true, label: "L" },
  XL: { available: true, label: "XL" },
  XXL: { available: true, label: "XXL" },
  XXXL: { available: true, label: "XXXL" },

  // Special sizes
  "One Size": { available: true, label: "One Size" },
  "Free Size": { available: true, label: "Free Size" },
  Universal: { available: true, label: "Universal" },

  // Numeric sizes
  28: { available: true, label: "28" },
  30: { available: true, label: "30" },
  32: { available: true, label: "32" },
  34: { available: true, label: "34" },
  36: { available: true, label: "36" },
  38: { available: true, label: "38" },
  40: { available: true, label: "40" },
  42: { available: true, label: "42" },
  44: { available: true, label: "44" },
  46: { available: true, label: "46" },
  48: { available: true, label: "48" },
  50: { available: true, label: "50" },
};

/**
 * Process product colors from database/API
 * @param {Array} colors - Array of color objects from database
 * @returns {Array} Processed color objects with proper styling
 */
export function processProductColors(colors = []) {
  if (!Array.isArray(colors) || colors.length === 0) {
    return [];
  }

  return colors.map((color, index) => {
    const colorName =
      color.name || color.color || color.title || `Color ${index + 1}`;
    const colorConfig = COLOR_CONFIG[colorName] || {
      class: `bg-gray-${400 + index * 100}`,
      hex: color.hex || "#6B7280",
    };

    return {
      id: color.id || `color-${index}`,
      name: colorName,
      hex: color.hex || colorConfig.hex,
      class: color.class || colorConfig.class, // Use existing class if available
      original: color, // Keep original data for reference
    };
  });
}

/**
 * Process product sizes from database/API
 * @param {Array} sizes - Array of size objects from database
 * @returns {Array} Processed size objects with availability
 */
export function processProductSizes(sizes = []) {
  if (!Array.isArray(sizes) || sizes.length === 0) {
    return [];
  }

  return sizes.map((size, index) => {
    const sizeName =
      size.name || size.size || size.title || `Size ${index + 1}`;
    const sizeConfig = SIZE_CONFIG[sizeName] || {
      available: true,
      label: sizeName,
    };

    return {
      id: size.id || `size-${index}`,
      name: sizeName,
      available:
        size.available !== undefined ? size.available : sizeConfig.available,
      label: size.label || sizeConfig.label,
      original: size, // Keep original data for reference
    };
  });
}

/**
 * Get color configuration for a specific color name
 * @param {string} colorName - Name of the color
 * @returns {Object} Color configuration
 */
export function getColorConfig(colorName) {
  return (
    COLOR_CONFIG[colorName] || {
      class: "bg-gray-400",
      hex: "#9CA3AF",
    }
  );
}

/**
 * Get size configuration for a specific size name
 * @param {string} sizeName - Name of the size
 * @returns {Object} Size configuration
 */
export function getSizeConfig(sizeName) {
  return (
    SIZE_CONFIG[sizeName] || {
      available: true,
      label: sizeName,
    }
  );
}

/**
 * Validate if a color exists in the configuration
 * @param {string} colorName - Name of the color
 * @returns {boolean} Whether the color exists
 */
export function isValidColor(colorName) {
  return COLOR_CONFIG.hasOwnProperty(colorName);
}

/**
 * Validate if a size exists in the configuration
 * @param {string} sizeName - Name of the size
 * @returns {boolean} Whether the size exists
 */
export function isValidSize(sizeName) {
  return SIZE_CONFIG.hasOwnProperty(sizeName);
}

/**
 * Get all available colors
 * @returns {Array} Array of all available color names
 */
export function getAllColors() {
  return Object.keys(COLOR_CONFIG);
}

/**
 * Get all available sizes
 * @returns {Array} Array of all available size names
 */
export function getAllSizes() {
  return Object.keys(SIZE_CONFIG);
}

/**
 * Create a fallback color if none exists
 * @param {string} productName - Name of the product
 * @returns {Object} Fallback color object
 */
export function createFallbackColor(productName = "Product") {
  return {
    id: "fallback-color",
    name: "Default",
    hex: "#6B7280",
    class: "bg-gray-400",
    isFallback: true,
  };
}

/**
 * Create a fallback size if none exists
 * @param {string} productName - Name of the product
 * @returns {Object} Fallback size object
 */
export function createFallbackSize(productName = "Product") {
  return {
    id: "fallback-size",
    name: "One Size",
    available: true,
    label: "One Size",
    isFallback: true,
  };
}
