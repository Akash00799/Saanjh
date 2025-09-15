// Product data type definitions and validation functions

/**
 * Product Color Type
 * @typedef {Object} ProductColor
 * @property {string} id - Unique color identifier
 * @property {string} name - Color name (e.g., "Bright Blue")
 * @property {string} hex - Hex color code (e.g., "#3B82F6")
 * @property {string} class - Tailwind CSS class (e.g., "bg-blue-500")
 */

/**
 * Product Size Type
 * @typedef {Object} ProductSize
 * @property {string} id - Unique size identifier
 * @property {string} name - Size name (e.g., "Medium", "L", "42")
 * @property {boolean} available - Whether size is in stock
 */

/**
 * Product Specifications Type
 * @typedef {Object} ProductSpecifications
 * @property {string} fabric - Fabric type
 * @property {string} pattern - Pattern type
 * @property {string} care - Care instructions
 * @property {string} origin - Manufacturing origin
 * @property {string} [length] - Product length (for sarees, etc.)
 * @property {string} [width] - Product width
 * @property {string} [weight] - Product weight
 * @property {string} [gsm] - GSM for fabrics
 * @property {string} [fit] - Fit type (Regular, Slim, etc.)
 * @property {string} [material] - Material type
 * @property {string} [dimensions] - Product dimensions
 * @property {string} [features] - Special features
 */

/**
 * Shipping Information Type
 * @typedef {Object} ShippingInfo
 * @property {boolean} freeShipping - Whether shipping is free
 * @property {number} [freeShippingThreshold] - Minimum amount for free shipping
 * @property {string} estimatedDays - Delivery time estimate
 * @property {string} returnPolicy - Return policy description
 * @property {string} exchangePolicy - Exchange policy description
 */

/**
 * SEO Information Type
 * @typedef {Object} SEOInfo
 * @property {string} metaTitle - Meta title for SEO
 * @property {string} metaDescription - Meta description for SEO
 * @property {string[]} keywords - SEO keywords
 */

/**
 * Complete Product Type
 * @typedef {Object} Product
 * @property {string} id - Unique product identifier
 * @property {string} title - Full product title
 * @property {string} shortTitle - Short title for cards/lists
 * @property {string} description - Product description
 * @property {string} longDescription - Detailed product description
 * @property {number} price - Current price
 * @property {number} [originalPrice] - Original price (if discounted)
 * @property {number} [discount] - Discount percentage
 * @property {string} currency - Currency code (e.g., "INR", "USD")
 * @property {string} sku - Stock Keeping Unit
 * @property {string} category - Main category
 * @property {string} subcategory - Subcategory
 * @property {string} brand - Brand name
 * @property {number} rating - Average rating (0-5)
 * @property {number} reviewCount - Number of reviews
 * @property {boolean} inStock - Whether product is in stock
 * @property {number} stockQuantity - Available stock quantity
 * @property {string[]} images - Array of image URLs
 * @property {string[]} thumbnails - Array of thumbnail URLs
 * @property {ProductColor[]} colors - Available colors
 * @property {ProductSize[]} sizes - Available sizes
 * @property {ProductSpecifications} specifications - Product specifications
 * @property {string[]} tags - Product tags for search/filtering
 * @property {ShippingInfo} shipping - Shipping information
 * @property {SEOInfo} seo - SEO information
 * @property {string} createdAt - Creation timestamp (ISO 8601)
 * @property {string} updatedAt - Last update timestamp (ISO 8601)
 */

// Validation functions
export const validateProduct = (product) => {
  const errors = [];

  // Required fields validation
  if (!product.id) errors.push("Product ID is required");
  if (!product.title) errors.push("Product title is required");
  if (!product.price || product.price <= 0)
    errors.push("Valid price is required");
  if (!product.category) errors.push("Category is required");
  if (!product.images || !product.images.length)
    errors.push("At least one image is required");

  // Optional but recommended fields
  if (!product.description) errors.push("Description is recommended");
  if (!product.brand) errors.push("Brand is recommended");
  if (product.rating < 0 || product.rating > 5)
    errors.push("Rating must be between 0 and 5");

  // Color validation
  if (product.colors) {
    product.colors.forEach((color, index) => {
      if (!color.id) errors.push(`Color ${index + 1} must have an ID`);
      if (!color.name) errors.push(`Color ${index + 1} must have a name`);
      if (!color.class) errors.push(`Color ${index + 1} must have a CSS class`);
    });
  }

  // Size validation
  if (product.sizes) {
    product.sizes.forEach((size, index) => {
      if (!size.id) errors.push(`Size ${index + 1} must have an ID`);
      if (!size.name) errors.push(`Size ${index + 1} must have a name`);
      if (typeof size.available !== "boolean")
        errors.push(`Size ${index + 1} must have availability status`);
    });
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

// Helper functions for product data
export const getDiscountedPrice = (product) => {
  if (!product.originalPrice || !product.discount) return product.price;
  return product.originalPrice * (1 - product.discount / 100);
};

export const getAvailableColors = (product) => {
  return product.colors || [];
};

export const getAvailableSizes = (product) => {
  return product.sizes?.filter((size) => size.available) || [];
};

export const isProductInStock = (product) => {
  return product.inStock && product.stockQuantity > 0;
};

export const getProductTags = (product) => {
  return product.tags || [];
};

export const formatPrice = (price, currency = "INR") => {
  const formatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });

  return formatter.format(price);
};

export const calculateSavings = (product) => {
  if (!product.originalPrice || !product.discount) return 0;
  return product.originalPrice - product.price;
};

export const getProductImageUrl = (product, index = 0) => {
  if (!product.images || !product.images.length)
    return "/placeholder-product.jpg";
  return product.images[index] || product.images[0];
};

export const getProductThumbnailUrl = (product, index = 0) => {
  if (!product.thumbnails || !product.thumbnails.length) {
    return getProductImageUrl(product, index);
  }
  return product.thumbnails[index] || product.thumbnails[0];
};

// Product search and filter helpers
export const filterProductsByCategory = (
  products,
  category,
  subcategory = null
) => {
  return products.filter((product) => {
    const matchesCategory =
      product.category.toLowerCase() === category.toLowerCase();
    if (!subcategory) return matchesCategory;
    return (
      matchesCategory &&
      product.subcategory.toLowerCase() === subcategory.toLowerCase()
    );
  });
};

export const filterProductsByPrice = (products, minPrice, maxPrice) => {
  return products.filter((product) => {
    return product.price >= minPrice && product.price <= maxPrice;
  });
};

export const filterProductsByRating = (products, minRating) => {
  return products.filter((product) => product.rating >= minRating);
};

export const filterProductsByBrand = (products, brands) => {
  if (!brands || brands.length === 0) return products;
  return products.filter((product) =>
    brands.includes(product.brand.toLowerCase())
  );
};

export const filterProductsByTags = (products, tags) => {
  if (!tags || tags.length === 0) return products;
  return products.filter((product) =>
    tags.some((tag) => product.tags?.includes(tag.toLowerCase()))
  );
};

export const sortProducts = (products, sortBy = "name", sortOrder = "asc") => {
  return [...products].sort((a, b) => {
    let aValue, bValue;

    switch (sortBy) {
      case "price":
        aValue = a.price;
        bValue = b.price;
        break;
      case "rating":
        aValue = a.rating;
        bValue = b.rating;
        break;
      case "name":
        aValue = a.title.toLowerCase();
        bValue = b.title.toLowerCase();
        break;
      case "created":
        aValue = new Date(a.createdAt);
        bValue = new Date(b.createdAt);
        break;
      default:
        aValue = a.title.toLowerCase();
        bValue = b.title.toLowerCase();
    }

    if (sortOrder === "desc") {
      return aValue < bValue ? 1 : aValue > bValue ? -1 : 0;
    }
    return aValue > bValue ? 1 : aValue < bValue ? -1 : 0;
  });
};

export const searchProducts = (products, query) => {
  if (!query || query.trim() === "") return products;

  const searchTerm = query.toLowerCase().trim();

  return products.filter((product) => {
    return (
      product.title.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm) ||
      product.brand.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm) ||
      product.subcategory.toLowerCase().includes(searchTerm) ||
      product.tags?.some((tag) => tag.toLowerCase().includes(searchTerm))
    );
  });
};
