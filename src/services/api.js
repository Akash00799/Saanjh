// API configuration and service functions
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000/api";

// Generic API request function
async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;

  const config = {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("API request failed:", error);
    throw error;
  }
}

// Product API functions
export const productAPI = {
  // Get all products with optional filters
  getProducts: async (filters = {}) => {
    const queryParams = new URLSearchParams();

    if (filters.category) queryParams.append("category", filters.category);
    if (filters.subcategory)
      queryParams.append("subcategory", filters.subcategory);
    if (filters.minPrice) queryParams.append("minPrice", filters.minPrice);
    if (filters.maxPrice) queryParams.append("maxPrice", filters.maxPrice);
    if (filters.brand) queryParams.append("brand", filters.brand);
    if (filters.inStock) queryParams.append("inStock", filters.inStock);
    if (filters.rating) queryParams.append("rating", filters.rating);
    if (filters.tags) queryParams.append("tags", filters.tags.join(","));
    if (filters.sortBy) queryParams.append("sortBy", filters.sortBy);
    if (filters.sortOrder) queryParams.append("sortOrder", filters.sortOrder);
    if (filters.page) queryParams.append("page", filters.page);
    if (filters.limit) queryParams.append("limit", filters.limit);

    const queryString = queryParams.toString();
    const endpoint = `/products${queryString ? `?${queryString}` : ""}`;

    return apiRequest(endpoint);
  },

  // Get single product by ID
  getProduct: async (id) => {
    return apiRequest(`/products/${id}`);
  },

  // Search products
  searchProducts: async (query, filters = {}) => {
    const queryParams = new URLSearchParams({ q: query });

    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        queryParams.append(key, value);
      }
    });

    return apiRequest(`/products/search?${queryParams.toString()}`);
  },

  // Get products by category
  getProductsByCategory: async (category, subcategory = null) => {
    let endpoint = `/products/category/${category}`;
    if (subcategory) {
      endpoint += `/${subcategory}`;
    }
    return apiRequest(endpoint);
  },

  // Get related products
  getRelatedProducts: async (productId, limit = 4) => {
    return apiRequest(`/products/${productId}/related?limit=${limit}`);
  },

  // Get product reviews
  getProductReviews: async (productId, page = 1, limit = 10) => {
    return apiRequest(
      `/products/${productId}/reviews?page=${page}&limit=${limit}`
    );
  },
};

// Category API functions
export const categoryAPI = {
  // Get all categories
  getCategories: async () => {
    return apiRequest("/categories");
  },

  // Get category with subcategories
  getCategory: async (categoryId) => {
    return apiRequest(`/categories/${categoryId}`);
  },
};

// Cart API functions (for logged-in users)
export const cartAPI = {
  // Get user's cart
  getCart: async (userId) => {
    return apiRequest(`/cart/${userId}`);
  },

  // Add item to cart
  addToCart: async (userId, item) => {
    return apiRequest(`/cart/${userId}/add`, {
      method: "POST",
      body: JSON.stringify(item),
    });
  },

  // Update cart item
  updateCartItem: async (userId, itemId, updates) => {
    return apiRequest(`/cart/${userId}/items/${itemId}`, {
      method: "PUT",
      body: JSON.stringify(updates),
    });
  },

  // Remove item from cart
  removeFromCart: async (userId, itemId) => {
    return apiRequest(`/cart/${userId}/items/${itemId}`, {
      method: "DELETE",
    });
  },

  // Clear cart
  clearCart: async (userId) => {
    return apiRequest(`/cart/${userId}/clear`, {
      method: "DELETE",
    });
  },
};

// User API functions
export const userAPI = {
  // User authentication
  login: async (credentials) => {
    return apiRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    });
  },

  // User registration
  register: async (userData) => {
    return apiRequest("/auth/register", {
      method: "POST",
      body: JSON.stringify(userData),
    });
  },

  // Get user profile
  getProfile: async (userId) => {
    return apiRequest(`/users/${userId}`);
  },

  // Update user profile
  updateProfile: async (userId, updates) => {
    return apiRequest(`/users/${userId}`, {
      method: "PUT",
      body: JSON.stringify(updates),
    });
  },
};

// Order API functions
export const orderAPI = {
  // Create order
  createOrder: async (orderData) => {
    return apiRequest("/orders", {
      method: "POST",
      body: JSON.stringify(orderData),
    });
  },

  // Get user's orders
  getUserOrders: async (userId, page = 1, limit = 10) => {
    return apiRequest(`/orders/user/${userId}?page=${page}&limit=${limit}`);
  },

  // Get single order
  getOrder: async (orderId) => {
    return apiRequest(`/orders/${orderId}`);
  },

  // Update order status
  updateOrderStatus: async (orderId, status) => {
    return apiRequest(`/orders/${orderId}/status`, {
      method: "PUT",
      body: JSON.stringify({ status }),
    });
  },
};

// Wishlist API functions
export const wishlistAPI = {
  // Get user's wishlist
  getWishlist: async (userId) => {
    return apiRequest(`/wishlist/${userId}`);
  },

  // Add to wishlist
  addToWishlist: async (userId, productId) => {
    return apiRequest(`/wishlist/${userId}/add`, {
      method: "POST",
      body: JSON.stringify({ productId }),
    });
  },

  // Remove from wishlist
  removeFromWishlist: async (userId, productId) => {
    return apiRequest(`/wishlist/${userId}/remove`, {
      method: "DELETE",
      body: JSON.stringify({ productId }),
    });
  },
};

// Review API functions
export const reviewAPI = {
  // Add product review
  addReview: async (productId, reviewData) => {
    return apiRequest(`/products/${productId}/reviews`, {
      method: "POST",
      body: JSON.stringify(reviewData),
    });
  },

  // Update review
  updateReview: async (reviewId, updates) => {
    return apiRequest(`/reviews/${reviewId}`, {
      method: "PUT",
      body: JSON.stringify(updates),
    });
  },

  // Delete review
  deleteReview: async (reviewId) => {
    return apiRequest(`/reviews/${reviewId}`, {
      method: "DELETE",
    });
  },
};

// Export all APIs
const apiServices = {
  productAPI,
  categoryAPI,
  cartAPI,
  userAPI,
  orderAPI,
  wishlistAPI,
  reviewAPI,
};

export default apiServices;
