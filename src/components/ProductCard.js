"use client";

import Image from "next/image";
import Link from "next/link";
import Button from "@/components/Button";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "@/store/cartSlice";
import { toggleWishlist, selectIsInWishlist } from "@/store/wishlistSlice";

import { memo, useState } from "react";

function ProductCardImpl({ product }) {
  const dispatch = useDispatch();
  const isInWishlist = useSelector(selectIsInWishlist(product.id));

  // Calculate discount
  const originalPrice = product.originalPrice || product.price * 1.5;
  const discount = Math.round(
    ((originalPrice - product.price) / originalPrice) * 100
  );

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleWishlist(product));
  };

  const handleShare = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    const shareData = {
      title: product.title,
      text: `Check out this ${product.title} - ₹${product.price}`,
      url: window.location.origin + `/products/${product.id}`,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        // Fallback for browsers that don't support Web Share API
        await navigator.clipboard.writeText(shareData.url);
        alert("Product link copied to clipboard!");
      }
    } catch (error) {
      console.error("Error sharing:", error);
    }
  };

  return (
    <div className="group relative bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-blue-200 product-card">
      <Link href={`/products/${product.id}`} className="block">
        {/* Product Image */}
        <div className="relative aspect-square overflow-hidden rounded-t-lg bg-gray-100 product-image">
          <Image
            src={
              product.images?.[0] ||
              product.image ||
              "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=300&h=300&fit=crop&crop=center"
            }
            alt={product.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />

          {/* Discount Badge */}
          {discount > 0 && (
            <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              {discount}% OFF
            </div>
          )}

          {/* Share and View Icons - Top Right */}
          <div className="absolute top-2 right-2 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={handleShare}
              className="p-1.5 bg-white/90 rounded-full text-gray-700 hover:bg-white hover:scale-110 transition-all duration-200"
              title="Share"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-4 space-y-3 product-info">
          {/* Category */}
          <div className="text-xs text-gray-500 uppercase tracking-wide">
            {product.category || "Clothing"}{" "}
            {product.colors?.[0]?.name || "Pink"}{" "}
            {product.specifications?.fabric || "Cotton"}{" "}
            {product.specifications?.pattern || "Floral print"}
          </div>

          {/* Product Title */}
          <h3 className="text-sm font-medium text-gray-800 line-clamp-2 leading-tight product-title">
            {product.title ||
              product.shortTitle ||
              "Anarkali & Sharara Set ...."}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <svg
                key={star}
                className={`w-3 h-3 ${
                  star <= (product.rating || 3)
                    ? "text-orange-400 fill-current"
                    : "text-gray-300"
                }`}
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>

          {/* Price */}
          <div className="product-price">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-gray-900">
                ₹{product.price}
              </span>
              {discount > 0 && (
                <>
                  <span className="text-sm text-gray-500 line-through">
                    ₹{originalPrice}
                  </span>
                  <span className="text-sm text-red-600 font-medium">
                    ({discount}% off)
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="product-actions">
            <div className="flex items-center gap-2">
              <Button
                onClick={() => dispatch(addItem(product))}
                className="flex-1 text-white text-sm py-2 px-3 rounded-lg transition-all duration-300 flex items-center justify-center gap-1 hover:scale-105 hover:shadow-lg transform product-button"
                style={{ backgroundColor: "#04465E" }}
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l-1 12H6L5 9z"
                  />
                </svg>
                <span>Add to Bag</span>
              </Button>
              <button
                onClick={handleWishlistToggle}
                className={`p-2 bg-white border rounded-lg transition-all duration-300 hover:scale-105 transform ${
                  isInWishlist
                    ? "border-red-300 text-red-500 bg-red-50"
                    : "border-gray-300 text-gray-600 hover:bg-red-50 hover:border-red-300 hover:text-red-500"
                }`}
                title={
                  isInWishlist ? "Remove from wishlist" : "Add to wishlist"
                }
              >
                <svg
                  className="w-5 h-5"
                  fill={isInWishlist ? "currentColor" : "none"}
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}

const ProductCard = memo(ProductCardImpl);
export default ProductCard;
