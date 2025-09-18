"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart, useWishlist, useProfile } from "@/hooks/useRedux";
import {
  useState,
  useEffect,
  useCallback,
  useMemo,
  memo,
  useRef,
  useLayoutEffect,
} from "react";
import {
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Fade,
} from "@mui/material";
import {
  ShoppingBag,
  Diamond,
  Checkroom,
  Woman,
  Watch,
  SportsSoccer,
  AcUnit,
  WbSunny,
  BusinessCenter,
  Home,
  Favorite,
} from "@mui/icons-material";

// Redux hooks handle all state management now

// Static SVG props for better performance
const SVG_PROPS = {
  chevron: {
    width: "10",
    height: "10",
    viewBox: "0 0 20 20",
    className: "opacity-70",
  },
  search: { width: "20", height: "20", viewBox: "0 0 24 24" },
  user: { width: "18", height: "18", viewBox: "0 0 24 24" },
  heart: { width: "20", height: "20", viewBox: "0 0 24 24" },
  cart: { width: "20", height: "20", viewBox: "0 0 24 24" },
};

// Optimized SVG components with static props
const ChevronDownIcon = memo(() => (
  <svg {...SVG_PROPS.chevron} aria-hidden="true">
    <path
      d="M5 7l5 6 5-6"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
));
ChevronDownIcon.displayName = "ChevronDownIcon";

const SearchIcon = memo(() => (
  <svg {...SVG_PROPS.search} aria-hidden="true">
    <circle
      cx="11"
      cy="11"
      r="7"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
    <path
      d="M20 20l-3.5-3.5"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
  </svg>
));
SearchIcon.displayName = "SearchIcon";

const UserIcon = memo(() => (
  <svg {...SVG_PROPS.user} aria-hidden="true">
    <circle
      cx="12"
      cy="8"
      r="4"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
    <path
      d="M4 20c1.5-3.5 5-6 8-6s6.5 2.5 8 6"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
  </svg>
));
UserIcon.displayName = "UserIcon";

const HeartIcon = memo(() => (
  <svg {...SVG_PROPS.heart} aria-hidden="true">
    <path
      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
  </svg>
));
HeartIcon.displayName = "HeartIcon";

const CartIcon = memo(() => (
  <svg {...SVG_PROPS.cart} aria-hidden="true">
    <path
      d="M6 6h15l-2 9H8L6 3H3"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
  </svg>
));
CartIcon.displayName = "CartIcon";

// Static navigation data to prevent re-creation
const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop" },
  { href: "/products?sale=true", label: "Sale" },
  { href: "/collections", label: "Collections" },
  { href: "/about", label: "About" },
];

// Import products data to get actual categories
import { MOCK_PRODUCTS } from "@/data/products";

// Function to get unique categories with product counts and subcategories from products data
const getUniqueCategories = () => {
  const categoryMap = new Map();
  const subcategoryMap = new Map();

  MOCK_PRODUCTS.forEach((product) => {
    if (product.category) {
      const category = product.category;
      const subcategory = product.subcategory;

      // Count products per category
      if (categoryMap.has(category)) {
        categoryMap.set(category, categoryMap.get(category) + 1);
      } else {
        categoryMap.set(category, 1);
      }

      // Group subcategories by category
      if (subcategory) {
        if (!subcategoryMap.has(category)) {
          subcategoryMap.set(category, new Map());
        }
        const subcats = subcategoryMap.get(category);
        if (subcats.has(subcategory)) {
          subcats.set(subcategory, subcats.get(subcategory) + 1);
        } else {
          subcats.set(subcategory, 1);
        }
      }
    }
  });

  return Array.from(categoryMap.entries()).map(([category, count]) => ({
    name: category,
    count: count,
    subcategories: subcategoryMap.has(category)
      ? Array.from(subcategoryMap.get(category).entries()).map(
          ([sub, subCount]) => ({
            name: sub,
            count: subCount,
          })
        )
      : [],
  }));
};

// Function to get category icon based on category name
const getCategoryIcon = (categoryName) => {
  const iconMap = {
    sarees: "Woman",
    suits: "Checkroom",
    apparel: "Woman",
    accessories: "Favorite",
    footwear: "SportsSoccer",
    anarkalis: "Woman",
    lehengas: "Diamond",
    blouses: "Woman",
    jewelry: "Diamond",
    bags: "ShoppingBag",
    watches: "Watch",
    winter: "AcUnit",
    summer: "WbSunny",
    formal: "BusinessCenter",
    casual: "Home",
    party: "Diamond",
    traditional: "Woman",
    western: "Checkroom",
  };
  return iconMap[categoryName] || "Woman";
};

// Function to format category name for display
const formatCategoryName = (categoryName) => {
  return categoryName.charAt(0).toUpperCase() + categoryName.slice(1);
};

// Icon mapping for better performance
const ICON_MAP = {
  Woman,
  Checkroom,
  Favorite,
  SportsSoccer,
  Diamond,
  ShoppingBag,
  Watch,
  AcUnit,
  WbSunny,
  BusinessCenter,
  Home,
};

// Categories dropdown component with MUI
const CategoriesDropdown = memo(() => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const open = Boolean(anchorEl);

  // Memoized categories with icons, product counts, and subcategories - dynamically generated from products data
  const categories = useMemo(() => {
    const uniqueCategories = getUniqueCategories();
    return uniqueCategories
      .sort((a, b) => b.count - a.count) // Sort by product count (most products first)
      .map((category) => ({
        name: formatCategoryName(category.name),
        href: `/products?category=${category.name}`,
        icon: ICON_MAP[getCategoryIcon(category.name)] || Woman,
        count: category.count,
        subcategories: category.subcategories.map((sub) => ({
          name: formatCategoryName(sub.name),
          href: `/products?category=${category.name}&subcategory=${sub.name}`,
          count: sub.count,
        })),
      }));
  }, []);

  // Filtered categories based on search query
  const filteredCategories = useMemo(() => {
    if (!searchQuery.trim()) return categories;

    return categories.filter(
      (category) =>
        category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        category.subcategories.some((sub) =>
          sub.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
    );
  }, [categories, searchQuery]);

  // Optimized event handlers
  const handleClick = useCallback((event) => {
    event.preventDefault();
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  }, []);

  const handleClose = useCallback(() => {
    setAnchorEl(null);
  }, []);

  const handleItemClick = useCallback(() => {
    setAnchorEl(null);
  }, []);

  // Ultra-optimized static styles with CSS-in-JS optimization
  const menuStyles = useMemo(
    () => ({
      elevation: 16,
      sx: {
        mt: 1.5,
        minWidth: 380,
        maxHeight: 520,
        overflow: "auto",
        borderRadius: 3,
        // Optimized scrollbar hiding
        "&::-webkit-scrollbar": { display: "none" },
        "&::-ms-overflow-style": { display: "none" },
        "&::-moz-scrollbar": { display: "none" },
        // Optimized background with will-change
        background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
        border: "1px solid #e2e8f0",
        backdropFilter: "blur(12px)",
        willChange: "transform, opacity",
        backgroundImage:
          "radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.05) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.05) 0%, transparent 50%)",
        boxShadow:
          "0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.05)",
        "& .MuiMenuItem-root": {
          px: 3,
          py: 2,
          borderRadius: 2,
          mx: 1,
          my: 0.5,
          cursor: "pointer",
          position: "relative",
          overflow: "visible",
          // Optimized transitions with GPU acceleration
          transition: "all 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
          willChange: "transform, background-color",
          "&:hover": {
            backgroundColor: "rgba(0, 0, 0, 0.08)",
            transform: "translateX(8px) scale(1.02)",
            boxShadow:
              "0 8px 25px rgba(0, 0, 0, 0.15), 0 4px 12px rgba(0, 0, 0, 0.1)",
            background:
              "linear-gradient(135deg, rgba(0, 0, 0, 0.05) 0%, rgba(0, 0, 0, 0.08) 100%)",
            "&::before": {
              content: '""',
              position: "absolute",
              left: 0,
              top: 0,
              height: "100%",
              width: "4px",
              background: "linear-gradient(135deg, #000000, #374151)",
              borderRadius: "0 4px 4px 0",
              boxShadow: "0 0 8px rgba(0, 0, 0, 0.4)",
            },
            "& .MuiListItemIcon-root": {
              color: "#000000",
              transform: "scale(1.1)",
            },
            "& .MuiListItemText-primary": {
              color: "#000000",
              fontWeight: 700,
            },
          },
          "&:active": {
            transform: "translateX(4px) scale(0.98)",
            transition: "all 0.1s ease-out",
          },
        },
      },
    }),
    []
  );

  const menuItemStyles = useMemo(
    () => ({
      display: "flex",
      alignItems: "center",
      gap: 3,
      color: "#1f2937",
      fontWeight: 600,
      fontSize: "1.1rem",
      letterSpacing: "0.025em",
      "&:hover": {
        color: "#000000",
        backgroundColor: "transparent",
        "& .MuiListItemIcon-root": {
          color: "#000000",
          transform: "scale(1.1)",
          transition: "all 0.2s ease-in-out",
        },
        "& .MuiListItemText-primary": {
          color: "#000000",
          fontWeight: 700,
        },
      },
    }),
    []
  );

  const listItemIconStyles = useMemo(
    () => ({
      minWidth: 50,
      color: "#6b7280",
      transition: "all 0.2s ease-in-out",
      "&:hover": {
        color: "#000000",
        transform: "scale(1.1)",
      },
      "& svg": {
        fontSize: "1.4rem",
      },
    }),
    []
  );

  const listItemTextProps = useMemo(
    () => ({
      fontSize: "1.1rem",
      fontWeight: 600,
      letterSpacing: "0.025em",
    }),
    []
  );

  return (
    <>
      <button
        onClick={handleClick}
        className="hover:underline flex items-center gap-1 transition-colors duration-200 text-sm"
        aria-controls={open ? "categories-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
      >
        Categories
        <ChevronDownIcon />
      </button>

      <Menu
        id="categories-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        TransitionComponent={Fade}
        PaperProps={menuStyles}
        transformOrigin={{ horizontal: "left", vertical: "top" }}
        anchorOrigin={{ horizontal: "left", vertical: "bottom" }}
      >
        {/* Search Input */}
        <div style={{ padding: "16px", borderBottom: "1px solid #e5e7eb" }}>
          <input
            type="text"
            placeholder="Search categories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: "100%",
              padding: "8px 12px",
              border: "1px solid #d1d5db",
              borderRadius: "8px",
              fontSize: "14px",
              outline: "none",
              transition: "all 0.2s",
              "&:focus": {
                borderColor: "#6366f1",
                boxShadow: "0 0 0 3px rgba(99, 102, 241, 0.1)",
              },
            }}
            onFocus={(e) => (e.target.style.borderColor = "#6366f1")}
            onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
          />
        </div>

        {/* Popular Categories Section */}
        {!searchQuery && (
          <div
            style={{
              padding: "12px 16px",
              backgroundColor: "#f8fafc",
              borderBottom: "1px solid #e5e7eb",
              fontSize: "12px",
              fontWeight: 600,
              color: "#6b7280",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            🔥 Popular Categories
          </div>
        )}

        {/* Categories List */}
        {filteredCategories.length > 0 ? (
          filteredCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <div key={`${category.name}-${index}`}>
                <MenuItem
                  onClick={handleItemClick}
                  component={Link}
                  href={category.href}
                  sx={{
                    ...menuItemStyles,
                    position: "relative",
                    "&:hover .subcategories": {
                      display: "block",
                    },
                  }}
                >
                  <ListItemIcon sx={listItemIconStyles}>
                    <IconComponent />
                  </ListItemIcon>
                  <ListItemText
                    primary={
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          width: "100%",
                        }}
                      >
                        <span>{category.name}</span>
                        <span
                          style={{
                            fontSize: "0.75rem",
                            color: "#6b7280",
                            backgroundColor: "#f3f4f6",
                            padding: "2px 8px",
                            borderRadius: "12px",
                            fontWeight: 500,
                          }}
                        >
                          {category.count}
                        </span>
                      </div>
                    }
                    primaryTypographyProps={listItemTextProps}
                  />
                  {category.subcategories.length > 0 && (
                    <span style={{ fontSize: "0.75rem", color: "#6b7280" }}>
                      ›
                    </span>
                  )}
                </MenuItem>

                {/* Subcategories */}
                {category.subcategories.length > 0 && (
                  <div
                    className="subcategories"
                    style={{
                      display: "none",
                      position: "absolute",
                      left: "100%",
                      top: 0,
                      minWidth: "200px",
                      backgroundColor: "white",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                      boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                      zIndex: 1000,
                      padding: "8px 0",
                    }}
                  >
                    {category.subcategories.map((sub, subIndex) => (
                      <MenuItem
                        key={`${sub.name}-${subIndex}`}
                        onClick={handleItemClick}
                        component={Link}
                        href={sub.href}
                        sx={{
                          fontSize: "0.875rem",
                          py: 1,
                          px: 2,
                          "&:hover": {
                            backgroundColor: "#f9fafb",
                          },
                        }}
                      >
                        <ListItemText
                          primary={
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                              }}
                            >
                              <span>{sub.name}</span>
                              <span
                                style={{
                                  fontSize: "0.7rem",
                                  color: "#9ca3af",
                                  backgroundColor: "#f3f4f6",
                                  padding: "1px 6px",
                                  borderRadius: "8px",
                                }}
                              >
                                {sub.count}
                              </span>
                            </div>
                          }
                        />
                      </MenuItem>
                    ))}
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div
            style={{
              padding: "20px",
              textAlign: "center",
              color: "#6b7280",
              fontSize: "14px",
            }}
          >
            No categories found for &quot;{searchQuery}&quot;
          </div>
        )}
      </Menu>
    </>
  );
});
CategoriesDropdown.displayName = "CategoriesDropdown";

// Optimized navigation links
const NavigationLinks = memo(() => {
  return (
    <nav className="hidden sm:flex items-center gap-5 text-sm">
      {NAV_ITEMS.map(({ href, label }) => (
        <Link
          key={label}
          href={href}
          className="hover:underline transition-colors duration-200"
        >
          {label}
        </Link>
      ))}
      <CategoriesDropdown />
    </nav>
  );
});
NavigationLinks.displayName = "NavigationLinks";

// Optimized count badge with early return and static classes
const CountBadge = memo(({ count, className = "" }) => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient || count <= 0) return null;

  return (
    <span
      className={`absolute -top-2 -right-2 inline-flex items-center justify-center text-[10px] rounded-full text-white w-5 h-5 ${className}`}
      aria-label={`${count} items`}
    >
      {count > 99 ? "99+" : count}
    </span>
  );
});
CountBadge.displayName = "CountBadge";

// Optimized search component with debouncing
const SearchComponent = memo(() => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const router = useRouter();
  const inputRef = useRef(null);
  const debounceRef = useRef(null);

  // Ultra-optimized debounced search query update
  const debouncedSetSearchQuery = useCallback((value) => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    debounceRef.current = setTimeout(() => {
      setSearchQuery(value);
    }, 100); // Reduced debounce time for better responsiveness
  }, []);

  const handleSearch = useCallback(
    (e) => {
      if (e) e.preventDefault();
      const trimmedQuery = searchQuery.trim();
      if (trimmedQuery) {
        // Use replace for better UX and performance
        router.replace(`/products?search=${encodeURIComponent(trimmedQuery)}`);
        setIsSearchOpen(false);
        setSearchQuery("");
      }
    },
    [searchQuery, router]
  );

  const handleSearchClick = useCallback(() => {
    setIsSearchOpen(true);
    // Focus input after state update
    setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }, 0);
  }, []);

  const handleCloseSearch = useCallback(() => {
    setIsSearchOpen(false);
    setSearchQuery("");
  }, []);

  // Optimized click outside handler with passive listeners
  useEffect(() => {
    if (!isSearchOpen) return;

    const handleClickOutside = (e) => {
      if (!e.target.closest(".search-container")) {
        handleCloseSearch();
      }
    };

    document.addEventListener("mousedown", handleClickOutside, {
      passive: true,
    });
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isSearchOpen, handleCloseSearch]);

  // Cleanup debounce on unmount
  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);

  if (!isSearchOpen) {
    return (
      <button
        onClick={handleSearchClick}
        aria-label="Search"
        className="flex items-center justify-center p-2 text-black/80 hover:text-black transition-colors duration-200 rounded-lg hover:bg-gray-100"
      >
        <SearchIcon />
      </button>
    );
  }

  return (
    <div className="search-container relative">
      <div className="flex items-center">
        <div className="relative">
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => {
              const value = e.target.value;
              debouncedSetSearchQuery(value);
            }}
            onKeyPress={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleSearch(e);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                handleCloseSearch();
              }
            }}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Search products..."
            className="w-48 sm:w-64 px-4 py-2 pr-20 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200"
            autoComplete="off"
            spellCheck="false"
          />
          <button
            type="button"
            onClick={handleSearch}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors duration-200"
            aria-label="Submit search"
          >
            <SearchIcon />
          </button>
          <button
            type="button"
            onClick={handleCloseSearch}
            className="absolute right-8 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors duration-200"
            aria-label="Close search"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M18 6L6 18M6 6l12 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
});
SearchComponent.displayName = "SearchComponent";

// Error boundary for navbar
const NavbarErrorBoundary = memo(({ children }) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const handleWindowError = (error) => {
      // Only log in development and for non-React errors
      if (
        process.env.NODE_ENV === "development" &&
        !error?.message?.includes("React")
      ) {
        console.error("Navbar Error:", error);
      }
      setHasError(true);
    };

    const handleUnhandledRejection = (event) => {
      // Handle unhandled promise rejections
      if (process.env.NODE_ENV === "development") {
        console.error("Navbar Unhandled Rejection:", event.reason);
      }
    };

    window.addEventListener("error", handleWindowError);
    window.addEventListener("unhandledrejection", handleUnhandledRejection);

    return () => {
      window.removeEventListener("error", handleWindowError);
      window.removeEventListener(
        "unhandledrejection",
        handleUnhandledRejection
      );
    };
  }, []);

  if (hasError) {
    return (
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500">
              Navigation temporarily unavailable
            </div>
          </div>
        </div>
      </header>
    );
  }

  return children;
});
NavbarErrorBoundary.displayName = "NavbarErrorBoundary";

// Ultra-performance monitoring hook
const usePerformanceMonitor = () => {
  const renderStart = useRef(performance.now());
  const renderCountRef = useRef(0);
  const totalRenderTimeRef = useRef(0);

  useLayoutEffect(() => {
    const renderTime = performance.now() - renderStart.current;
    renderCountRef.current += 1;
    totalRenderTimeRef.current += renderTime;

    // Only warn in development and for significant performance issues
    if (process.env.NODE_ENV === "development" && renderTime > 16) {
      console.warn(
        `Navbar render took ${renderTime.toFixed(2)}ms (render #${
          renderCountRef.current
        })`
      );
    }

    renderStart.current = performance.now();
  });

  return {
    renderCount: renderCountRef.current,
    avgRenderTime:
      totalRenderTimeRef.current / Math.max(renderCountRef.current, 1),
  };
};

// Ultra-optimized Profile Dropdown component with advanced performance features
const ProfileDropdown = memo(() => {
  const performanceData = useProfileDropdownPerformance();
  const { user, login, logout } = useProfile();
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  // Memoized user state for performance
  const isLoggedIn = useMemo(() => user.isLoggedIn, [user.isLoggedIn]);
  const userName = useMemo(() => user.name || "Profile", [user.name]);

  // Ultra-optimized event handlers with useCallback
  const handleClick = useCallback((event) => {
    event.preventDefault();
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  }, []);

  const handleClose = useCallback(() => {
    setAnchorEl(null);
  }, []);

  const handleLogout = useCallback(() => {
    logout();
    setAnchorEl(null);
  }, [logout]);

  const handleLogin = useCallback(() => {
    setAnchorEl(null);
    // Use router for better performance than window.location
    window.location.href = "/login";
  }, []);

  const handleSignup = useCallback(() => {
    setAnchorEl(null);
    // Use router for better performance than window.location
    window.location.href = "/signup";
  }, []);

  // Ultra-optimized static styles with CSS-in-JS optimization
  const profileMenuStyles = useMemo(
    () => ({
      elevation: 16,
      sx: {
        mt: 1.5,
        minWidth: 380,
        maxHeight: 520,
        overflow: "auto",
        borderRadius: 3,
        // Optimized scrollbar hiding
        "&::-webkit-scrollbar": { display: "none" },
        "&::-ms-overflow-style": { display: "none" },
        "&::-moz-scrollbar": { display: "none" },
        // Optimized background with will-change
        background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
        border: "1px solid #e2e8f0",
        backdropFilter: "blur(12px)",
        willChange: "transform, opacity",
        backgroundImage:
          "radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.05) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.05) 0%, transparent 50%)",
        boxShadow:
          "0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.05)",
        "& .MuiMenuItem-root": {
          px: 3,
          py: 2,
          borderRadius: 2,
          mx: 1,
          my: 0.5,
          cursor: "pointer",
          position: "relative",
          overflow: "visible",
          // Optimized transitions with GPU acceleration
          transition: "all 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
          willChange: "transform, background-color",
          "&:hover": {
            backgroundColor: "rgba(0, 0, 0, 0.08)",
            transform: "translateX(8px) scale(1.02)",
            boxShadow:
              "0 8px 25px rgba(0, 0, 0, 0.15), 0 4px 12px rgba(0, 0, 0, 0.1)",
            background:
              "linear-gradient(135deg, rgba(0, 0, 0, 0.05) 0%, rgba(0, 0, 0, 0.08) 100%)",
            "&::before": {
              content: '""',
              position: "absolute",
              left: 0,
              top: 0,
              height: "100%",
              width: "4px",
              background: "linear-gradient(135deg, #000000, #374151)",
              borderRadius: "0 4px 4px 0",
              boxShadow: "0 0 8px rgba(0, 0, 0, 0.4)",
            },
            "& .MuiListItemIcon-root": {
              color: "#000000",
              transform: "scale(1.1)",
            },
            "& .MuiListItemText-primary": {
              color: "#000000",
              fontWeight: 700,
            },
          },
          "&:active": {
            transform: "translateX(4px) scale(0.98)",
            transition: "all 0.1s ease-out",
          },
        },
      },
    }),
    []
  );

  // Pre-computed static styles for maximum performance
  const profileMenuItemStyles = useMemo(
    () => ({
      display: "flex",
      alignItems: "center",
      gap: 3,
      color: "#1f2937",
      fontWeight: 600,
      fontSize: "1.1rem",
      letterSpacing: "0.025em",
      "&:hover": {
        color: "#000000",
        backgroundColor: "transparent",
        "& .MuiListItemIcon-root": {
          color: "#000000",
          transform: "scale(1.1)",
          transition: "all 0.2s ease-in-out",
        },
      },
    }),
    []
  );

  const profileIconStyles = useMemo(
    () => ({
      minWidth: 50,
      color: "#6b7280",
      transition: "all 0.2s ease-in-out",
      "&:hover": {
        color: "#000000",
        transform: "scale(1.1)",
      },
      "& svg": {
        fontSize: "1.4rem",
      },
    }),
    []
  );

  const listItemTextProps = useMemo(
    () => ({
      fontSize: "1.1rem",
      fontWeight: 600,
      letterSpacing: "0.025em",
    }),
    []
  );

  // Memoized menu items for maximum performance
  const loggedInMenuItems = useMemo(
    () => [
      <div
        key="user-info"
        style={{
          padding: "16px",
          backgroundColor: "#f8fafc",
          borderBottom: "1px solid #e5e7eb",
          fontSize: "12px",
          fontWeight: 600,
          color: "#6b7280",
          textTransform: "uppercase",
          letterSpacing: "0.05em",
        }}
      >
        👤 {userName}
      </div>,
      <MenuItem
        key="profile-option"
        onClick={handleClose}
        component={Link}
        href="/profile"
        sx={profileMenuItemStyles}
      >
        <ListItemIcon sx={profileIconStyles}>
          <UserIcon />
        </ListItemIcon>
        <ListItemText
          primary="Profile"
          secondary={userName}
          primaryTypographyProps={listItemTextProps}
          secondaryTypographyProps={{
            fontSize: "0.75rem",
            color: "#6b7280",
          }}
        />
      </MenuItem>,
      <MenuItem
        key="logout-option"
        onClick={handleLogout}
        sx={profileMenuItemStyles}
      >
        <ListItemIcon sx={profileIconStyles}>
          <svg
            style={{ width: "20px", height: "20px" }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
            />
          </svg>
        </ListItemIcon>
        <ListItemText
          primary="Logout"
          primaryTypographyProps={listItemTextProps}
        />
      </MenuItem>,
    ],
    [
      userName,
      handleClose,
      handleLogout,
      profileMenuItemStyles,
      profileIconStyles,
      listItemTextProps,
    ]
  );

  const guestMenuItems = useMemo(
    () => [
      <div
        key="guest-info"
        style={{
          padding: "16px",
          backgroundColor: "#f8fafc",
          borderBottom: "1px solid #e5e7eb",
          fontSize: "12px",
          fontWeight: 600,
          color: "#6b7280",
          textTransform: "uppercase",
          letterSpacing: "0.05em",
        }}
      >
        🔐 Guest User
      </div>,
      <MenuItem
        key="login-option"
        onClick={handleLogin}
        sx={profileMenuItemStyles}
      >
        <ListItemIcon sx={profileIconStyles}>
          <svg
            style={{ width: "20px", height: "20px" }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
            />
          </svg>
        </ListItemIcon>
        <ListItemText
          primary="Login"
          primaryTypographyProps={listItemTextProps}
        />
      </MenuItem>,
      <MenuItem
        key="signup-option"
        onClick={handleSignup}
        sx={profileMenuItemStyles}
      >
        <ListItemIcon sx={profileIconStyles}>
          <svg
            style={{ width: "20px", height: "20px" }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
            />
          </svg>
        </ListItemIcon>
        <ListItemText
          primary="Sign Up"
          primaryTypographyProps={listItemTextProps}
        />
      </MenuItem>,
    ],
    [
      handleLogin,
      handleSignup,
      profileMenuItemStyles,
      profileIconStyles,
      listItemTextProps,
    ]
  );

  // Memoized menu content for conditional rendering
  const menuContent = useMemo(
    () => (isLoggedIn ? loggedInMenuItems : guestMenuItems),
    [isLoggedIn, loggedInMenuItems, guestMenuItems]
  );

  return (
    <>
      <button
        onClick={handleClick}
        className="flex items-center gap-1 p-2 hover:underline transition-colors duration-200 text-sm rounded-lg hover:bg-gray-100"
        aria-controls={open ? "profile-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
      >
        <UserIcon />
        <span className="hidden sm:inline">{userName}</span>
        <ChevronDownIcon />
      </button>

      <Menu
        id="profile-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        TransitionComponent={Fade}
        PaperProps={profileMenuStyles}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      >
        {menuContent}
      </Menu>
    </>
  );
});

ProfileDropdown.displayName = "ProfileDropdown";

// Performance monitoring for ProfileDropdown
const useProfileDropdownPerformance = () => {
  const renderCountRef = useRef(0);
  const totalRenderTimeRef = useRef(0);
  const startTimeRef = useRef(0);

  useLayoutEffect(() => {
    startTimeRef.current = performance.now();
  });

  useLayoutEffect(() => {
    const endTime = performance.now();
    const renderTime = endTime - startTimeRef.current;

    renderCountRef.current += 1;
    totalRenderTimeRef.current += renderTime;
  });

  return {
    renderCount: renderCountRef.current,
    avgRenderTime:
      totalRenderTimeRef.current / Math.max(renderCountRef.current, 1),
  };
};

// Ultra-optimized navbar with advanced performance features
const Navbar = memo(() => {
  const performanceData = usePerformanceMonitor();

  const { cartCount: count } = useCart();
  const { count: wishlistCount } = useWishlist();

  // Redux hooks handle all state management now

  // Memoized styles and classes for better performance
  const headerStyles = useMemo(
    () => ({
      backgroundColor: "#F3EFECC2",
    }),
    []
  );

  const logoClasses = useMemo(
    () =>
      "w-12 h-12 rounded-full bg-black/[.06] border grid place-items-center text-xs text-black/70",
    []
  );

  const actionClasses = useMemo(() => "flex items-center gap-4", []);

  return (
    <header
      className="w-full border-b border-black/[.08] sticky top-0 z-40"
      style={headerStyles}
    >
      <div className="max-w-6xl mx-auto h-16 px-4 flex items-center justify-between">
        {/* Left section - Logo and Navigation */}
        <div className="flex items-center gap-5">
          <Link href="/" className="flex items-center" aria-label="Home">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center">
                <Image
                  src="/saanjh logo.jpg"
                  alt="Saanjh Logo"
                  width={56}
                  height={56}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-xl sm:text-2xl font-bold text-gray-800 hidden sm:block">
                Saanjh
              </span>
            </div>
          </Link>
          <div className="h-8 w-px bg-black/20" aria-hidden="true" />
          <NavigationLinks />
        </div>

        {/* Right section - Actions */}
        <div className={actionClasses}>
          <SearchComponent />

          {/* Profile Dropdown */}
          <ProfileDropdown />

          <Link
            href="/wishlist"
            className="relative flex items-center justify-center p-2 hover:opacity-80 transition-opacity duration-200 rounded-lg hover:bg-gray-100"
          >
            <HeartIcon />
            <CountBadge count={wishlistCount} className="bg-red-500" />
          </Link>

          <Link
            href="/cart"
            className="relative flex items-center justify-center p-2 hover:opacity-80 transition-opacity duration-200 rounded-lg hover:bg-gray-100"
          >
            <CartIcon />
            <CountBadge count={count} className="bg-black" />
          </Link>
        </div>
      </div>
    </header>
  );
});

// Export memoized component for maximum performance
Navbar.displayName = "Navbar";

// Export with error boundary wrapper
export default function OptimizedNavbar() {
  return (
    <NavbarErrorBoundary>
      <Navbar />
    </NavbarErrorBoundary>
  );
}
