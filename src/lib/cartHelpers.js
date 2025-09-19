/**
 * Unified cart item creation helper
 * Ensures consistent cart item structure across all components
 */

/**
 * Creates a standardized cart item from a product
 * @param {Object} product - The product object
 * @param {string} selectedSize - The selected size (optional, will use first available if not provided)
 * @param {string} selectedColor - The selected color (optional, will use first available if not provided)
 * @param {number} quantity - The quantity (defaults to 1)
 * @returns {Object} Standardized cart item
 */
export function createCartItem(
  product,
  selectedSize = null,
  selectedColor = null,
  quantity = 1
) {
  // Smart defaults for products without color/size options
  let finalSelectedSize = selectedSize;
  let finalSelectedColor = selectedColor;

  // If no size provided but product has sizes, use first available
  if (!selectedSize && product.sizes && product.sizes.length > 0) {
    finalSelectedSize = product.sizes[0].name || product.sizes[0];
  }

  // If no color provided but product has colors, use first available
  if (!selectedColor && product.colors && product.colors.length > 0) {
    finalSelectedColor = product.colors[0].name || product.colors[0];
  }

  console.log("CartHelper - Creating cart item:");
  console.log("Product ID:", product.id);
  console.log("Product sizes:", product.sizes);
  console.log("Product colors:", product.colors);
  console.log("Provided size:", selectedSize, "Final size:", finalSelectedSize);
  console.log(
    "Provided color:",
    selectedColor,
    "Final color:",
    finalSelectedColor
  );
  console.log(
    "Size is provided:",
    selectedSize !== null && selectedSize !== undefined
  );
  console.log(
    "Color is provided:",
    selectedColor !== null && selectedColor !== undefined
  );
  console.log("Product has colors:", product.colors?.length > 0);
  console.log("Product has sizes:", product.sizes?.length > 0);

  return {
    ...product,
    selectedSize: finalSelectedSize,
    selectedColor: finalSelectedColor,
    quantity: quantity,
  };
}

/**
 * Constants for cart operations
 */
export const CART_CONSTANTS = {
  DEFAULT_QUANTITY: 1,
  DEFAULT_SIZE: "One Size",
  DEFAULT_COLOR: "Default",
};
