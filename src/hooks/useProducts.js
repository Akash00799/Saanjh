import { useSelector, useDispatch } from "react-redux";
import { useEffect, useMemo } from "react";
import { setProducts } from "@/store/productsSlice";
import { MOCK_PRODUCTS } from "@/data/products";
import { selectProducts } from "@/store/selectors";

// Custom hook for product management
export const useProducts = () => {
  const dispatch = useDispatch();
  const products = useSelector(selectProducts);

  // Initialize products if not loaded
  useEffect(() => {
    if (!products.length) {
      dispatch(setProducts(MOCK_PRODUCTS));
    }
  }, [dispatch, products.length]);

  return {
    products,
    isLoading: !products.length,
    totalProducts: products.length,
  };
};

// Hook for single product
export const useProduct = (productId) => {
  const products = useSelector(selectProducts);

  const product = useMemo(() => {
    if (!productId || !products.length) return null;
    return products.find((p) => p.id === productId);
  }, [products, productId]);

  const isLoading = !products.length;
  const notFound = products.length > 0 && !product && productId;

  return {
    product,
    isLoading,
    notFound,
  };
};

// Hook for filtered products
export const useFilteredProducts = (filters = {}) => {
  const products = useSelector(selectProducts);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Category filter
    if (filters.category) {
      filtered = filtered.filter(
        (p) => p.category.toLowerCase() === filters.category.toLowerCase()
      );
    }

    // Price range filter
    if (filters.minPrice || filters.maxPrice) {
      filtered = filtered.filter((p) => {
        if (filters.minPrice && p.price < filters.minPrice) return false;
        if (filters.maxPrice && p.price > filters.maxPrice) return false;
        return true;
      });
    }

    // In stock filter
    if (filters.inStockOnly) {
      filtered = filtered.filter((p) => p.inStock && p.stockQuantity > 0);
    }

    // Sort
    if (filters.sortBy) {
      filtered.sort((a, b) => {
        const aValue = a[filters.sortBy];
        const bValue = b[filters.sortBy];

        if (filters.sortOrder === "desc") {
          return aValue < bValue ? 1 : -1;
        }
        return aValue > bValue ? 1 : -1;
      });
    }

    return filtered;
  }, [products, filters]);

  return {
    products: filteredProducts,
    totalCount: filteredProducts.length,
    isLoading: !products.length,
  };
};
