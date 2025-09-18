"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { memo } from "react";

const Breadcrumb = memo(({ items = [] }) => {
  const router = useRouter();

  if (!items || items.length === 0) return null;

  const handleGoBack = () => {
    router.back();
  };

  return (
    <nav
      className="flex items-center space-x-2 text-sm text-gray-600 mb-6 overflow-x-auto bg-[#EDF0F8] px-4 py-3 rounded-lg gap-4"
      aria-label="Breadcrumb"
    >
      {/* Back Arrow Button */}
      <button
        onClick={handleGoBack}
        className="flex items-center justify-center w-8 h-8 rounded-full bg-white hover:bg-gray-100 transition-colors duration-200 mr-6 flex-shrink-0 shadow-sm hover:shadow-md cursor-pointer"
        aria-label="Go back to previous page"
        type="button"
      >
        <svg
          className="w-4 h-4 text-gray-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>

      <ol className="flex items-center space-x-2 whitespace-nowrap">
        {items.map((item, index) => (
          <li key={index} className="flex items-center">
            {index > 0 && (
              <svg
                className="w-4 h-4 text-gray-400 mx-2"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            )}
            {item.href ? (
              <Link
                href={item.href}
                className="text-gray-600 hover:text-[#04465E] transition-colors duration-200"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-gray-900 font-medium">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
});

Breadcrumb.displayName = "Breadcrumb";

export default Breadcrumb;
