import { useState, useEffect } from "react";

/**
 * Custom hook to handle client-side hydration
 * Prevents hydration mismatches by ensuring components only render after hydration
 */
export function useHydration() {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  return isHydrated;
}

/**
 * Higher-order component to wrap components that need hydration
 */
export function withHydration(Component) {
  return function HydratedComponent(props) {
    const isHydrated = useHydration();

    if (!isHydrated) {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="w-8 h-8 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading...</p>
          </div>
        </div>
      );
    }

    return <Component {...props} />;
  };
}
