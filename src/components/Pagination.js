import { forwardRef, memo, useMemo, useCallback } from "react";
import { cn } from "@/lib/utils";

// Pre-computed styles for better performance
const PAGINATION_VARIANTS = {
  default: "bg-white border border-gray-300",
  outlined: "bg-transparent border border-gray-300",
  filled: "bg-gray-100 border border-gray-200",
  minimal: "bg-transparent border-0",
};

const PAGINATION_SIZES = {
  sm: "px-2 py-1 text-xs",
  md: "px-3 py-2 text-sm",
  lg: "px-4 py-3 text-base",
};

const BASE_PAGINATION_STYLES =
  "inline-flex items-center justify-center font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2";
const ACTIVE_STYLES = "bg-blue-600 text-white border-blue-600";
const DISABLED_STYLES = "opacity-50 cursor-not-allowed";
const HOVER_STYLES = "hover:bg-gray-50 hover:text-gray-700";

// Memoized PaginationButton component
const PaginationButton = memo(
  ({
    children,
    isActive = false,
    isDisabled = false,
    variant = "default",
    size = "md",
    className = "",
    ...props
  }) => {
    // Memoize button styles
    const buttonStyles = useMemo(() => {
      const variantStyle = PAGINATION_VARIANTS[variant];
      const sizeStyle = PAGINATION_SIZES[size];
      const activeStyle = isActive ? ACTIVE_STYLES : "";
      const disabledStyle = isDisabled ? DISABLED_STYLES : "";
      const hoverStyle = !isActive && !isDisabled ? HOVER_STYLES : "";

      return cn(
        BASE_PAGINATION_STYLES,
        variantStyle,
        sizeStyle,
        activeStyle,
        disabledStyle,
        hoverStyle,
        "rounded-md",
        className
      );
    }, [variant, size, isActive, isDisabled, className]);

    return (
      <button className={buttonStyles} disabled={isDisabled} {...props}>
        {children}
      </button>
    );
  }
);

PaginationButton.displayName = "PaginationButton";

// Memoized Pagination component
const Pagination = memo(
  forwardRef(
    (
      {
        currentPage = 1,
        totalPages = 1,
        onPageChange,
        variant = "default",
        size = "md",
        showFirstLast = true,
        showPrevNext = true,
        maxVisiblePages = 5,
        className = "",
        ...props
      },
      ref
    ) => {
      // Memoize page numbers
      const pageNumbers = useMemo(() => {
        const pages = [];
        const startPage = Math.max(
          1,
          currentPage - Math.floor(maxVisiblePages / 2)
        );
        const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

        for (let i = startPage; i <= endPage; i++) {
          pages.push(i);
        }

        return pages;
      }, [currentPage, totalPages, maxVisiblePages]);

      // Memoize navigation handlers
      const handlePageChange = useCallback(
        (page) => {
          if (page >= 1 && page <= totalPages && page !== currentPage) {
            onPageChange?.(page);
          }
        },
        [currentPage, totalPages, onPageChange]
      );

      const handleFirstPage = useCallback(() => {
        handlePageChange(1);
      }, [handlePageChange]);

      const handleLastPage = useCallback(() => {
        handlePageChange(totalPages);
      }, [handlePageChange, totalPages]);

      const handlePrevPage = useCallback(() => {
        handlePageChange(currentPage - 1);
      }, [handlePageChange, currentPage]);

      const handleNextPage = useCallback(() => {
        handlePageChange(currentPage + 1);
      }, [handlePageChange, currentPage]);

      // Memoize pagination styles
      const paginationStyles = useMemo(() => {
        return cn("flex items-center space-x-1", className);
      }, [className]);

      // Don't render if only one page
      if (totalPages <= 1) return null;

      return (
        <nav
          ref={ref}
          className={paginationStyles}
          role="navigation"
          aria-label="Pagination Navigation"
          {...props}
        >
          {/* First page button */}
          {showFirstLast && (
            <PaginationButton
              variant={variant}
              size={size}
              isDisabled={currentPage === 1}
              onClick={handleFirstPage}
              aria-label="Go to first page"
            >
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
                  d="M11 19l-7-7 7-7m8 14l-7-7 7-7"
                />
              </svg>
            </PaginationButton>
          )}

          {/* Previous page button */}
          {showPrevNext && (
            <PaginationButton
              variant={variant}
              size={size}
              isDisabled={currentPage === 1}
              onClick={handlePrevPage}
              aria-label="Go to previous page"
            >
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
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </PaginationButton>
          )}

          {/* Page numbers */}
          {pageNumbers.map((page) => (
            <PaginationButton
              key={page}
              variant={variant}
              size={size}
              isActive={page === currentPage}
              onClick={() => handlePageChange(page)}
              aria-label={`Go to page ${page}`}
              aria-current={page === currentPage ? "page" : undefined}
            >
              {page}
            </PaginationButton>
          ))}

          {/* Next page button */}
          {showPrevNext && (
            <PaginationButton
              variant={variant}
              size={size}
              isDisabled={currentPage === totalPages}
              onClick={handleNextPage}
              aria-label="Go to next page"
            >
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
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </PaginationButton>
          )}

          {/* Last page button */}
          {showFirstLast && (
            <PaginationButton
              variant={variant}
              size={size}
              isDisabled={currentPage === totalPages}
              onClick={handleLastPage}
              aria-label="Go to last page"
            >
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
                  d="M13 5l7 7-7 7M5 5l7 7-7 7"
                />
              </svg>
            </PaginationButton>
          )}
        </nav>
      );
    }
  )
);

Pagination.displayName = "Pagination";

// Memoized PaginationInfo component
const PaginationInfo = memo(
  ({
    currentPage = 1,
    totalPages = 1,
    totalItems = 0,
    itemsPerPage = 10,
    className = "",
    ...props
  }) => {
    // Memoize pagination info
    const paginationInfo = useMemo(() => {
      const startItem = (currentPage - 1) * itemsPerPage + 1;
      const endItem = Math.min(currentPage * itemsPerPage, totalItems);

      return {
        startItem,
        endItem,
        totalItems,
      };
    }, [currentPage, itemsPerPage, totalItems]);

    return (
      <div className={cn("text-sm text-gray-700", className)} {...props}>
        Showing {paginationInfo.startItem} to {paginationInfo.endItem} of{" "}
        {paginationInfo.totalItems} results
      </div>
    );
  }
);

PaginationInfo.displayName = "PaginationInfo";

// Memoized PaginationWithInfo component
const PaginationWithInfo = memo(
  forwardRef(
    (
      {
        currentPage = 1,
        totalPages = 1,
        totalItems = 0,
        itemsPerPage = 10,
        onPageChange,
        variant = "default",
        size = "md",
        showFirstLast = true,
        showPrevNext = true,
        maxVisiblePages = 5,
        className = "",
        ...props
      },
      ref
    ) => {
      return (
        <div
          ref={ref}
          className={cn(
            "flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0",
            className
          )}
          {...props}
        >
          <PaginationInfo
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            itemsPerPage={itemsPerPage}
          />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={onPageChange}
            variant={variant}
            size={size}
            showFirstLast={showFirstLast}
            showPrevNext={showPrevNext}
            maxVisiblePages={maxVisiblePages}
          />
        </div>
      );
    }
  )
);

PaginationWithInfo.displayName = "PaginationWithInfo";

// Memoized SimplePagination component
const SimplePagination = memo(
  forwardRef(
    (
      {
        currentPage = 1,
        totalPages = 1,
        onPageChange,
        variant = "default",
        size = "md",
        className = "",
        ...props
      },
      ref
    ) => {
      return (
        <Pagination
          ref={ref}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
          variant={variant}
          size={size}
          showFirstLast={false}
          showPrevNext={true}
          maxVisiblePages={3}
          className={className}
          {...props}
        />
      );
    }
  )
);

SimplePagination.displayName = "SimplePagination";

// Export all pagination components
export {
  Pagination,
  PaginationButton,
  PaginationInfo,
  PaginationWithInfo,
  SimplePagination,
};
export default Pagination;
