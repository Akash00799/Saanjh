"use client";

import { useState, useEffect, memo, useCallback, useMemo } from "react";
import { useDispatch } from "react-redux";
import { setProducts } from "@/store/productsSlice";
import { addItem } from "@/store/cartSlice";
import { MOCK_PRODUCTS } from "@/data/products";
import Image from "next/image";
import Button from "@/components/Button";
import Link from "next/link";

// Constants - extracted for better performance
const HOME_PRODUCTS_COUNT = 5;
const DEFAULT_SIZE = "M";
const DEFAULT_QUANTITY = 1;
const PLACEHOLDER_IMAGE =
  "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=300&fit=crop&crop=face";
const DEFAULT_RATING = 4;

// Optimized product data extraction - memoized
const getHomePageProducts = () => MOCK_PRODUCTS.slice(0, HOME_PRODUCTS_COUNT);

// Memoized SVG components for better performance
const StarIcon = memo(({ filled, className }) => (
  <svg className={className} viewBox="0 0 24 24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
));
StarIcon.displayName = "StarIcon";

const CartIcon = memo(() => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M16 11V7a4 4 0 00-8 0v4M5 9h14l-1 12H6L5 9z"
    />
  </svg>
));
CartIcon.displayName = "CartIcon";

const HeartIcon = memo(({ filled = false }) => (
  <svg
    className="w-4 h-4"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
    />
  </svg>
));
HeartIcon.displayName = "HeartIcon";

const ShareIcon = memo(() => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"
    />
  </svg>
));
ShareIcon.displayName = "ShareIcon";

const EyeIcon = memo(() => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
    />
  </svg>
));
EyeIcon.displayName = "EyeIcon";

// Highly optimized star rating component
const StarRating = memo(({ rating = DEFAULT_RATING }) => {
  const stars = useMemo(
    () =>
      Array.from({ length: 5 }, (_, i) => (
        <StarIcon
          key={i}
          filled={i < Math.floor(rating)}
          className={`w-4 h-4 ${
            i < Math.floor(rating) ? "text-yellow-400" : "text-gray-300"
          } fill-current`}
        />
      )),
    [rating]
  );

  return (
    <div className="flex items-center gap-1">
      {stars}
      <span className="text-xs text-gray-500 ml-1">({rating})</span>
    </div>
  );
});

// Optimized product price component
const ProductPrice = memo(({ product }) => {
  const { price, originalPrice, discount } = product;

  const priceDisplay = useMemo(
    () => ({
      current: price?.toFixed(2) || "0.00",
      original: originalPrice?.toFixed(2),
      hasDiscount: originalPrice && originalPrice > price,
      showDiscount: discount && discount > 0,
    }),
    [price, originalPrice, discount]
  );

  return (
    <div className="flex items-center gap-2">
      <span className="text-base font-bold text-gray-800">
        ₹{priceDisplay.current}
      </span>
      {priceDisplay.hasDiscount && (
        <span className="text-sm text-gray-500 line-through">
          ₹{priceDisplay.original}
        </span>
      )}
      {priceDisplay.showDiscount && (
        <span className="text-xs text-green-600 font-medium">
          ({discount}% off)
        </span>
      )}
    </div>
  );
});

// Optimized share button component
const ShareButton = memo(({ product }) => {
  const handleShare = useCallback(
    (e) => {
      e.preventDefault();
      e.stopPropagation();

      const shareData = {
        title: product.title,
        text: "Check out this amazing product!",
        url: `${window.location.origin}/products/${product.id}`,
      };

      if (navigator.share) {
        navigator.share(shareData).catch(console.error);
      } else {
        navigator.clipboard
          ?.writeText(shareData.url)
          .then(() => {
            alert("Product link copied to clipboard!");
          })
          .catch(console.error);
      }
    },
    [product]
  );

  return (
    <button
      onClick={handleShare}
      className="p-1.5 bg-white/90 rounded-full text-gray-700 hover:bg-white hover:scale-110 transition-all duration-200"
      title="Share product"
      aria-label="Share product"
    >
      <ShareIcon />
    </button>
  );
});

// Optimized quick view button component

// Optimized product action buttons component
const ProductActions = memo(
  ({ product, onAddToCart, onToggleWishlist, isInWishlist }) => {
    const handleAddToCart = useCallback(
      (e) => {
        e.preventDefault();
        e.stopPropagation();
        onAddToCart(product);
      },
      [product, onAddToCart]
    );

    const handleToggleWishlist = useCallback(
      (e) => {
        e.preventDefault();
        e.stopPropagation();
        onToggleWishlist(product.id);
      },
      [product.id, onToggleWishlist]
    );

    const wishlistClasses = useMemo(
      () =>
        `p-2 bg-white border rounded-lg transition-all duration-300 hover:scale-105 transform ${
          isInWishlist
            ? "border-red-300 text-red-500 bg-red-50"
            : "border-gray-300 text-gray-600 hover:bg-red-50 hover:border-red-300 hover:text-red-500"
        }`,
      [isInWishlist]
    );

    return (
      <div className="flex items-center gap-2">
        <Button
          onClick={handleAddToCart}
          className="flex-1 text-white text-sm py-2 px-3 rounded-lg transition-all duration-300 flex items-center justify-center gap-1 hover:scale-105 hover:shadow-lg transform"
          style={{ backgroundColor: "#04465E" }}
        >
          <CartIcon />
          <span>Add to Bag</span>
        </Button>
        <button
          onClick={handleToggleWishlist}
          className={wishlistClasses}
          title={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
          aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
        >
          <HeartIcon filled={isInWishlist} />
        </button>
      </div>
    );
  }
);

// Main optimized component
function OurLatestProducts() {
  const dispatch = useDispatch();
  const [wishlistItems, setWishlistItems] = useState([]);

  // Memoized products data - only recalculates when MOCK_PRODUCTS changes
  const products = useMemo(() => getHomePageProducts(), []);

  // Initialize Redux store with products data - runs only once
  useEffect(() => {
    dispatch(setProducts(MOCK_PRODUCTS));
  }, [dispatch]);

  // Load wishlist from localStorage - runs only once
  useEffect(() => {
    const savedWishlist = localStorage.getItem("wishlist");
    if (savedWishlist) {
      try {
        setWishlistItems(JSON.parse(savedWishlist));
      } catch (error) {
        console.error("Error parsing wishlist:", error);
        setWishlistItems([]);
      }
    }
  }, []);

  // Optimized wishlist functions with useCallback
  const toggleWishlist = useCallback((productId) => {
    setWishlistItems((prev) => {
      const updatedWishlist = prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];

      try {
        localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
        window.dispatchEvent(new CustomEvent("wishlistUpdated"));
      } catch (error) {
        console.error("Error saving wishlist:", error);
      }

      return updatedWishlist;
    });
  }, []);

  const isInWishlist = useCallback(
    (productId) => wishlistItems.includes(productId),
    [wishlistItems]
  );

  // Optimized add to cart function with useCallback
  const handleAddToCart = useCallback(
    (product) => {
      const cartItem = {
        ...product,
        selectedSize: DEFAULT_SIZE,
        quantity: DEFAULT_QUANTITY,
        cartItemId: `${product.id}-${DEFAULT_SIZE}`,
      };
      dispatch(addItem(cartItem));
    },
    [dispatch]
  );

  // Memoized section background style
  const sectionStyle = useMemo(() => ({ backgroundColor: "#F3EFECC2" }), []);

  return (
    <section className="py-16" style={sectionStyle}>
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            Our Latest Products
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our newest arrivals and trending pieces that are perfect
            for your wardrobe.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
              onToggleWishlist={toggleWishlist}
              isInWishlist={isInWishlist(product.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// Optimized product card component
const ProductCard = memo(
  ({ product, onAddToCart, onToggleWishlist, isInWishlist }) => {
    const productImage = useMemo(
      () => product.images?.[0] || product.image || PLACEHOLDER_IMAGE,
      [product]
    );

    const productTitle = useMemo(
      () => product.shortTitle || product.title,
      [product]
    );

    return (
      <Link
        href={`/products/${product.id}`}
        className="group relative bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 block cursor-pointer"
      >
        {/* Product Image */}
        <div className="relative aspect-square overflow-hidden rounded-t-lg bg-gray-100">
          <Image
            src={productImage}
            alt={productTitle}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            priority={false}
          />

          {/* Discount Badge */}
          {product.discount && (
            <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              {product.discount}% OFF
            </div>
          )}

          {/* Share and View Icons - Top Right */}
          <div className="absolute top-2 right-2 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <ShareButton product={product} />
          </div>
        </div>

        {/* Product Info */}
        <div className="p-4 space-y-3">
          <h3 className="text-sm font-medium text-gray-800 line-clamp-2 leading-tight">
            {productTitle}
          </h3>

          {/* Rating */}
          <StarRating rating={product.rating} />

          {/* Price */}
          <ProductPrice product={product} />

          {/* Action Buttons */}
          <ProductActions
            product={product}
            onAddToCart={onAddToCart}
            onToggleWishlist={onToggleWishlist}
            isInWishlist={isInWishlist}
          />
        </div>
      </Link>
    );
  }
);

// Add display names for debugging
StarRating.displayName = "StarRating";
ProductPrice.displayName = "ProductPrice";
ShareButton.displayName = "ShareButton";
ProductActions.displayName = "ProductActions";
ProductCard.displayName = "ProductCard";

export default memo(OurLatestProducts);
