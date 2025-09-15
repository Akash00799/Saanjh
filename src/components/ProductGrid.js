import ProductCard from "@/components/ProductCard";
import { memo } from "react";

function ProductGridImpl({ products = [], viewMode = "grid" }) {
  if (viewMode === "list") {
    return (
      <div className="space-y-4">
        {products.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-4"
          >
            <ProductCard product={p} viewMode="list" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} viewMode="grid" />
      ))}
    </div>
  );
}

const ProductGrid = memo(ProductGridImpl);
export default ProductGrid;
