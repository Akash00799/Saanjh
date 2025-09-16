import ProductCard from "@/components/ProductCard";
import { memo, useMemo, useCallback } from "react";

// Pre-computed styles for maximum performance
const GRID_STYLES = {
  list: "space-y-4",
  grid: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4",
};

// Pre-computed default props for maximum performance
const DEFAULT_PROPS = {
  showShare: true,
  showDiscount: true,
  viewMode: "grid",
};

function ProductGridImpl({
  products = [],
  viewMode = DEFAULT_PROPS.viewMode,
  onAddToCart,
  onToggleWishlist,
  isInWishlist,
  showShare = DEFAULT_PROPS.showShare,
  showDiscount = DEFAULT_PROPS.showDiscount,
}) {
  // Pre-computed product cards for maximum performance
  const productCards = useMemo(() => {
    return products.map((product) => (
      <ProductCard
        key={product.id}
        product={product}
        viewMode={viewMode}
        onAddToCart={onAddToCart}
        onToggleWishlist={onToggleWishlist}
        isInWishlist={isInWishlist?.(product.id)}
        showShare={showShare}
        showDiscount={showDiscount}
      />
    ));
  }, [
    products,
    viewMode,
    onAddToCart,
    onToggleWishlist,
    isInWishlist,
    showShare,
    showDiscount,
  ]);

  // Pre-computed container class for maximum performance
  const containerClass = useMemo(() => GRID_STYLES[viewMode], [viewMode]);

  // Optimized render function
  const renderGrid = useCallback(() => {
    return <div className={containerClass}>{productCards}</div>;
  }, [containerClass, productCards]);

  return renderGrid();
}

const ProductGrid = memo(ProductGridImpl);
export default ProductGrid;
