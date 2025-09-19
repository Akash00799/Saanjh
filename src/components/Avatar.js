import { forwardRef, memo, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";

// Pre-computed styles for better performance
const AVATAR_SIZES = {
  xs: "h-6 w-6 text-xs",
  sm: "h-8 w-8 text-sm",
  md: "h-10 w-10 text-base",
  lg: "h-12 w-12 text-lg",
  xl: "h-16 w-16 text-xl",
  "2xl": "h-20 w-20 text-2xl",
  "3xl": "h-24 w-24 text-3xl",
};

const AVATAR_VARIANTS = {
  circle: "rounded-full",
  square: "rounded-md",
  rounded: "rounded-lg",
};

const AVATAR_COLORS = {
  default: "bg-gray-500",
  primary: "bg-blue-500",
  secondary: "bg-gray-600",
  success: "bg-green-500",
  warning: "bg-yellow-500",
  error: "bg-red-500",
  info: "bg-blue-400",
  purple: "bg-purple-500",
  pink: "bg-pink-500",
  indigo: "bg-indigo-500",
};

const AVATAR_BORDERS = {
  none: "",
  sm: "ring-1 ring-gray-200",
  md: "ring-2 ring-gray-200",
  lg: "ring-4 ring-gray-200",
  primary: "ring-2 ring-blue-500",
  success: "ring-2 ring-green-500",
  warning: "ring-2 ring-yellow-500",
  error: "ring-2 ring-red-500",
};

const BASE_AVATAR_STYLES =
  "inline-flex items-center justify-center font-medium text-white select-none";

// Memoized Avatar component
const Avatar = memo(
  forwardRef(
    (
      {
        src,
        alt,
        fallback,
        size = "md",
        variant = "circle",
        color = "default",
        border = "none",
        className = "",
        ...props
      },
      ref
    ) => {
      const [imageError, setImageError] = useState(false);
      const [imageLoaded, setImageLoaded] = useState(false);

      // Memoize avatar styles
      const avatarStyles = useMemo(() => {
        const sizeStyle = AVATAR_SIZES[size];
        const variantStyle = AVATAR_VARIANTS[variant];
        const colorStyle = AVATAR_COLORS[color];
        const borderStyle = AVATAR_BORDERS[border];

        return cn(
          BASE_AVATAR_STYLES,
          sizeStyle,
          variantStyle,
          colorStyle,
          borderStyle,
          className
        );
      }, [size, variant, color, border, className]);

      // Memoize fallback text
      const fallbackText = useMemo(() => {
        if (fallback) return fallback;
        if (alt) {
          return alt
            .split(" ")
            .map((word) => word.charAt(0))
            .join("")
            .toUpperCase()
            .slice(0, 2);
        }
        return "?";
      }, [fallback, alt]);

      // Handle image error
      const handleImageError = () => {
        setImageError(true);
      };

      // Handle image load
      const handleImageLoad = () => {
        setImageLoaded(true);
      };

      return (
        <div ref={ref} className={avatarStyles} {...props}>
          {src && !imageError ? (
            <Image
              src={src}
              alt={alt}
              fill
              className={cn(
                "object-cover",
                variant === "circle"
                  ? "rounded-full"
                  : variant === "square"
                  ? "rounded-md"
                  : "rounded-lg"
              )}
              onError={handleImageError}
              onLoad={handleImageLoad}
            />
          ) : (
            <span className="font-medium">{fallbackText}</span>
          )}
        </div>
      );
    }
  )
);

Avatar.displayName = "Avatar";

// Memoized AvatarGroup component
const AvatarGroup = memo(
  forwardRef(
    (
      {
        children,
        max = 3,
        size = "md",
        spacing = "sm",
        className = "",
        ...props
      },
      ref
    ) => {
      // Memoize spacing styles
      const spacingStyles = useMemo(() => {
        const spacingMap = {
          none: "-space-x-0",
          sm: "-space-x-1",
          md: "-space-x-2",
          lg: "-space-x-3",
          xl: "-space-x-4",
        };

        return spacingMap[spacing] || spacingMap.sm;
      }, [spacing]);

      // Memoize group styles
      const groupStyles = useMemo(() => {
        return cn("flex items-center", spacingStyles, className);
      }, [spacingStyles, className]);

      // Memoize visible avatars
      const visibleAvatars = useMemo(() => {
        const childrenArray = Array.isArray(children) ? children : [children];
        return childrenArray.slice(0, max);
      }, [children, max]);

      // Memoize remaining count
      const remainingCount = useMemo(() => {
        const childrenArray = Array.isArray(children) ? children : [children];
        return Math.max(0, childrenArray.length - max);
      }, [children, max]);

      return (
        <div ref={ref} className={groupStyles} {...props}>
          {visibleAvatars.map((avatar, index) => (
            <div key={index} className="relative">
              {avatar}
            </div>
          ))}

          {remainingCount > 0 && (
            <div className="relative">
              <Avatar
                size={size}
                fallback={`+${remainingCount}`}
                className="bg-gray-400"
              />
            </div>
          )}
        </div>
      );
    }
  )
);

AvatarGroup.displayName = "AvatarGroup";

// Memoized UserAvatar component
const UserAvatar = memo(
  forwardRef(
    (
      {
        user,
        size = "md",
        variant = "circle",
        showOnline = false,
        showBadge = false,
        badgeContent,
        className = "",
        ...props
      },
      ref
    ) => {
      // Memoize user info
      const userInfo = useMemo(() => {
        if (typeof user === "string") {
          return { name: user, image: null };
        }
        return {
          name: user?.name || user?.displayName || user?.username || "User",
          image: user?.image || user?.avatar || user?.photoURL || null,
        };
      }, [user]);

      // Memoize online status styles
      const onlineStyles = useMemo(() => {
        if (!showOnline) return "";
        return "relative";
      }, [showOnline]);

      // Memoize badge styles
      const badgeStyles = useMemo(() => {
        if (!showBadge) return "";

        const sizeMap = {
          xs: "h-2 w-2",
          sm: "h-2.5 w-2.5",
          md: "h-3 w-3",
          lg: "h-3.5 w-3.5",
          xl: "h-4 w-4",
          "2xl": "h-5 w-5",
          "3xl": "h-6 w-6",
        };

        return cn(
          "absolute -top-0.5 -right-0.5 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-bold",
          sizeMap[size]
        );
      }, [showBadge, size]);

      return (
        <div ref={ref} className={cn(onlineStyles, className)} {...props}>
          <Avatar
            src={userInfo.image}
            alt={userInfo.name}
            fallback={userInfo.name}
            size={size}
            variant={variant}
          />

          {showOnline && (
            <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 bg-green-500 rounded-full border-2 border-white" />
          )}

          {showBadge && <div className={badgeStyles}>{badgeContent}</div>}
        </div>
      );
    }
  )
);

UserAvatar.displayName = "UserAvatar";

// Memoized StatusAvatar component
const StatusAvatar = memo(
  forwardRef(
    (
      {
        src,
        alt,
        fallback,
        status = "offline",
        size = "md",
        variant = "circle",
        className = "",
        ...props
      },
      ref
    ) => {
      // Memoize status styles
      const statusStyles = useMemo(() => {
        const statusMap = {
          online: "bg-green-500",
          offline: "bg-gray-400",
          away: "bg-yellow-500",
          busy: "bg-red-500",
          invisible: "bg-gray-300",
        };

        return statusMap[status] || statusMap.offline;
      }, [status]);

      // Memoize status indicator styles
      const indicatorStyles = useMemo(() => {
        const sizeMap = {
          xs: "h-2 w-2",
          sm: "h-2.5 w-2.5",
          md: "h-3 w-3",
          lg: "h-3.5 w-3.5",
          xl: "h-4 w-4",
          "2xl": "h-5 w-5",
          "3xl": "h-6 w-6",
        };

        return cn(
          "absolute -bottom-0.5 -right-0.5 rounded-full border-2 border-white",
          sizeMap[size],
          statusStyles
        );
      }, [size, statusStyles]);

      return (
        <div ref={ref} className={cn("relative", className)} {...props}>
          <Avatar
            src={src}
            alt={alt}
            fallback={fallback}
            size={size}
            variant={variant}
          />
          <div className={indicatorStyles} />
        </div>
      );
    }
  )
);

StatusAvatar.displayName = "StatusAvatar";

// Memoized InitialsAvatar component
const InitialsAvatar = memo(
  forwardRef(
    (
      {
        name,
        size = "md",
        variant = "circle",
        color = "default",
        className = "",
        ...props
      },
      ref
    ) => {
      // Memoize initials
      const initials = useMemo(() => {
        if (!name) return "?";

        return name
          .split(" ")
          .map((word) => word.charAt(0))
          .join("")
          .toUpperCase()
          .slice(0, 2);
      }, [name]);

      return (
        <Avatar
          ref={ref}
          fallback={initials}
          size={size}
          variant={variant}
          color={color}
          className={className}
          {...props}
        />
      );
    }
  )
);

InitialsAvatar.displayName = "InitialsAvatar";

// Memoized CompanyAvatar component
const CompanyAvatar = memo(
  forwardRef(
    (
      { company, size = "md", variant = "square", className = "", ...props },
      ref
    ) => {
      // Memoize company info
      const companyInfo = useMemo(() => {
        if (typeof company === "string") {
          return { name: company, logo: null };
        }
        return {
          name: company?.name || company?.companyName || "Company",
          logo: company?.logo || company?.image || null,
        };
      }, [company]);

      return (
        <Avatar
          ref={ref}
          src={companyInfo.logo}
          alt={companyInfo.name}
          fallback={companyInfo.name}
          size={size}
          variant={variant}
          className={className}
          {...props}
        />
      );
    }
  )
);

CompanyAvatar.displayName = "CompanyAvatar";

// Export all avatar components
export {
  Avatar,
  AvatarGroup,
  UserAvatar,
  StatusAvatar,
  InitialsAvatar,
  CompanyAvatar,
};
export default Avatar;
