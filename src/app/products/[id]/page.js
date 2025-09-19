"use client";

import {
  useEffect,
  useState,
  useMemo,
  useCallback,
  memo,
  lazy,
  Suspense,
  use,
} from "react";
import { useCart, useWishlist } from "@/hooks/useRedux";
import { useProduct } from "@/hooks/useProducts";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import CustomerFeedback from "@/components/CustomerFeedback";
import ScrollArrow from "@/components/ScrollArrow";

// Import reusable components
import {
  ProductImageGallery,
  ProductInfo,
  StarRating,
  ProductTabs,
  ReviewSection,
  AccordionSection,
  LoadingSkeleton,
} from "@/components";
import ServiceBenefits from "@/components/sections/ServiceBenefits";
import InstagramFollow from "@/components/sections/InstagramFollow";

// Constants
const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=600&h=800&fit=crop&crop=center";
const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=300&h=300&fit=crop&crop=center";
const MAX_SIMILAR_PRODUCTS = 4;
const THUMBNAILS_PER_PAGE = 5;

// Memoized components for better performance
const MemoizedImage = memo(({ src, alt, className, ...props }) => (
  <Image src={src} alt={alt} className={className} {...props} />
));
MemoizedImage.displayName = "MemoizedImage";

const MemoizedButton = memo(({ children, className, onClick, ...props }) => (
  <button
    className={`${className} cursor-pointer`}
    onClick={onClick}
    {...props}
  >
    {children}
  </button>
));
MemoizedButton.displayName = "MemoizedButton";

// Error Boundary Component
const ErrorBoundary = memo(({ children, fallback }) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const handleError = (event) => {
      setHasError(true);
      console.error("Product page error:", event.error);
    };

    const handleUnhandledRejection = (event) => {
      setHasError(true);
      console.error("Product page unhandled rejection:", event.reason);
    };

    window.addEventListener("error", handleError);
    window.addEventListener("unhandledrejection", handleUnhandledRejection);

    return () => {
      window.removeEventListener("error", handleError);
      window.removeEventListener(
        "unhandledrejection",
        handleUnhandledRejection
      );
    };
  }, []);

  if (hasError) {
    return (
      fallback || (
        <div className="text-center py-8 text-red-500">
          Something went wrong
        </div>
      )
    );
  }

  return children;
});
ErrorBoundary.displayName = "ErrorBoundary";

function ProductDetailPage({ params }) {
  const resolvedParams = use(params);
  const { id } = resolvedParams || {};
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { product, isLoading, notFound } = useProduct(id);

  // Client-side state management with hydration safety
  const [isClient, setIsClient] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [currentPage, setCurrentPage] = useState(0);
  const [expandedSections, setExpandedSections] = useState({
    productDescription: true,
    benefits: false,
    productDetails: false,
    moreDetails: false,
  });
  const [newReview, setNewReview] = useState({
    rating: 0,
    title: "",
    content: "",
  });

  // Ensure client-side rendering
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Reset state when product changes
  useEffect(() => {
    if (product) {
      setSelectedImage(0);
      setCurrentPage(0);
      setQuantity(1);
    }
  }, [product]);

  // Optimized data processing with memoization
  const productImages = useMemo(
    () => product?.images || [DEFAULT_IMAGE],
    [product?.images]
  );

  const totalPages = useMemo(
    () => Math.ceil(productImages.length / THUMBNAILS_PER_PAGE),
    [productImages.length]
  );

  // Optimized color and size data - use actual product data
  const productColors = useMemo(() => product?.colors || [], [product?.colors]);

  const productSizes = useMemo(
    () =>
      product?.sizes || [
        { id: 1, name: "S", available: true },
        { id: 2, name: "M", available: true },
        { id: 3, name: "L", available: true },
        { id: 4, name: "XL", available: false },
      ],
    [product?.sizes]
  );

  // Optimized event handlers
  const handleAddToCart = useCallback(() => {
    console.log("Product page - Adding to cart:", {
      productId: product?.id,
      selectedColor,
      selectedSize,
      colorName: product?.colors?.[selectedColor]?.name,
      quantity,
    });

    addToCart({
      ...product,
      quantity,
      selectedColor: product?.colors?.[selectedColor]?.name,
      selectedSize: selectedSize,
    });
  }, [addToCart, product, quantity, selectedColor, selectedSize]);

  const handleQuantityChange = useCallback((newQuantity) => {
    setQuantity(Math.max(1, Math.min(99, newQuantity)));
  }, []);

  const handleToggleWishlist = useCallback(() => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  }, [isInWishlist, removeFromWishlist, addToWishlist, product]);

  const handleTabChange = useCallback((tab) => {
    setActiveTab(tab);
  }, []);

  const toggleSection = useCallback((section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  }, []);

  // Set default size when product loads
  useEffect(() => {
    if (productSizes?.length && !selectedSize) {
      const firstAvailableSize = productSizes.find((size) => size.available);
      if (firstAvailableSize) {
        setSelectedSize(firstAvailableSize.name);
      }
    }
  }, [productSizes, selectedSize]);

  // Debug logging
  useEffect(() => {
    console.log("Product Detail Page Debug:", {
      isClient,
      isLoading,
      notFound,
      productId: id,
      hasProduct: !!product,
    });
  }, [isClient, isLoading, notFound, id, product]);

  // Show loading state if not client-side or still loading
  if (!isClient || isLoading) {
    return <LoadingSkeleton type="product" />;
  }

  if (notFound) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Product Not Found
        </h1>
        <p className="text-gray-600 mb-8">
          The product you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          href="/products"
          className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  // Safety check for product data
  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/2 mx-auto mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/3 mx-auto"></div>
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col">
        <div className="w-full px-4 py-8 flex-1 product-detail-container">
          <div className="max-w-7xl mx-auto">
            {/* Breadcrumb Navigation */}
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Products", href: "/products" },
                {
                  label: product?.category || "Category",
                  href: `/products?category=${product?.category || ""}`,
                },
                { label: product?.title || "Product" },
              ]}
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 product-detail-grid">
              {/* Left Side - Product Images */}
              <ProductImageGallery
                images={productImages}
                productTitle={product?.title || "Product"}
                product={product}
                onImageChange={(index, image) => setSelectedImage(index)}
                onAddToWishlist={addToWishlist}
                onRemoveFromWishlist={removeFromWishlist}
                isInWishlist={isInWishlist}
              />

              {/* Right Side - Product Details */}
              <ProductInfo
                product={product}
                onAddToCart={handleAddToCart}
                onAddToWishlist={addToWishlist}
                onRemoveFromWishlist={removeFromWishlist}
                isInWishlist={isInWishlist}
                productUrl={
                  typeof window !== "undefined" ? window.location.href : ""
                }
                selectedColor={selectedColor}
                selectedSize={selectedSize}
                quantity={quantity}
                onColorSelect={setSelectedColor}
                onSizeSelect={setSelectedSize}
                onQuantityChange={setQuantity}
              />
            </div>

            {/* Product Tabs */}
            <ProductTabs
              tabs={[
                {
                  id: "description",
                  label: "Description",
                  content: (
                    <div className="prose max-w-none w-full">
                      {/* Expandable Product Details Sections */}
                      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden product-accordion">
                        <AccordionSection
                          title="Product Description"
                          content={
                            product?.longDescription || product?.description
                          }
                          isExpanded={expandedSections.productDescription}
                          onToggle={() => toggleSection("productDescription")}
                        />

                        <AccordionSection
                          title="Benefits"
                          items={product?.benefits}
                          isExpanded={expandedSections.benefits}
                          onToggle={() => toggleSection("benefits")}
                        />

                        <AccordionSection
                          title="Product Details"
                          items={product?.productDetails}
                          isExpanded={expandedSections.productDetails}
                          onToggle={() => toggleSection("productDetails")}
                        />

                        <AccordionSection
                          title="More Details"
                          items={product?.moreDetails}
                          isExpanded={expandedSections.moreDetails}
                          onToggle={() => toggleSection("moreDetails")}
                        />
                      </div>
                    </div>
                  ),
                },
                {
                  id: "reviews",
                  label: "Reviews",
                  content: (
                    <div className="space-y-6">
                      {/* Customer Feedback Overview */}
                      <CustomerFeedback
                        averageRating={4.8}
                        totalReviews={100}
                        ratingBreakdown={{
                          5: 70,
                          4: 15,
                          3: 10,
                          2: 3,
                          1: 2,
                        }}
                      />

                      {/* Individual Reviews */}
                      <ReviewSection
                        reviews={[
                          {
                            id: 1,
                            name: "Manisha Gupta",
                            author: "Manisha Gupta",
                            rating: 5,
                            date: "2024-01-15",
                            title: "Great Product",
                            content:
                              "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour",
                            text: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour",
                          },
                          {
                            id: 2,
                            name: "Pooja Singh",
                            author: "Pooja Singh",
                            rating: 5,
                            date: "2024-01-15",
                            title: "The best product In Market",
                            content:
                              "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old.",
                            text: "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old.",
                          },
                        ]}
                        averageRating={4.8}
                        ratingBreakdown={{
                          5: 70,
                          4: 15,
                          3: 10,
                          2: 3,
                          1: 2,
                        }}
                        onLikeReview={(reviewId) => {
                          console.log("Liked review:", reviewId);
                          // You can add toast notification here
                          // toast.success("Review liked!");
                        }}
                        onReplyReview={(reviewId) => {
                          console.log("Reply to review:", reviewId);
                          // You can add toast notification here
                          // toast.info("Reply mode activated!");
                        }}
                        onViewAllReviews={() => {
                          console.log("View all reviews clicked");
                          // Scroll to reviews section or show all reviews
                          const reviewsElement =
                            document.getElementById("reviews");
                          if (reviewsElement) {
                            reviewsElement.scrollIntoView({
                              behavior: "smooth",
                            });
                          }
                        }}
                        onSubmitReview={(reviewData) => {
                          console.log("Review submitted:", reviewData);
                          // You can add toast notification here
                          // toast.success("Review submitted successfully!");
                          // You can also add the review to the reviews list here
                        }}
                      />
                    </div>
                  ),
                },
              ]}
              onTabChange={handleTabChange}
            />

            {/* Service Benefits Section */}
          </div>
        </div>

        <ServiceBenefits />
        <InstagramFollow />
        {/* Footer - Full width and bottom */}
        <Footer />

        {/* Scroll Arrow */}
        <ScrollArrow />
      </div>
    </ErrorBoundary>
  );
}

// Add display name for debugging
ProductDetailPage.displayName = "ProductDetailPage";

// Export memoized component for better performance
export default memo(ProductDetailPage);
