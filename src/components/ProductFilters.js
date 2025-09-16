"use client";

import { useState } from "react";

export default function ProductFilters({
  onFilterChange,
  appliedFilters = {},
}) {
  const [expandedSections, setExpandedSections] = useState({
    department: true,
    category: true,
    productType: true,
  });

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleFilterChange = (filterType, value) => {
    onFilterChange(filterType, value);
  };

  const clearAllFilters = () => {
    onFilterChange("clearAll", null);
  };

  const FilterSection = ({ title, children, isExpanded, onToggle }) => (
    <div className="border-b border-gray-200 py-4">
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full text-left"
      >
        <span className="font-medium text-gray-900">{title}</span>
        <svg
          className={`w-4 h-4 transform transition-transform ${
            isExpanded ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
      {isExpanded && <div className="mt-3 space-y-2">{children}</div>}
    </div>
  );

  const FilterTag = ({ label, value, onRemove }) => (
    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-800 mr-2 mb-2">
      {label}: {value}
      <button
        onClick={onRemove}
        className="ml-2 text-gray-500 hover:text-gray-700"
      >
        ×
      </button>
    </span>
  );

  const CheckboxOption = ({ label, value, checked, onChange }) => (
    <label className="flex items-center space-x-2 text-sm text-gray-700 hover:text-gray-900 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(value, e.target.checked)}
        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
      />
      <span>{label}</span>
    </label>
  );

  const ColorOption = ({ color, name, checked, onChange }) => (
    <label className="flex items-center space-x-2 text-sm text-gray-700 hover:text-gray-900 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(name, e.target.checked)}
        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
      />
      <div className="flex items-center space-x-2">
        <div
          className="w-4 h-4 rounded-full border border-gray-300"
          style={{ backgroundColor: color }}
        ></div>
        <span>{name}</span>
      </div>
    </label>
  );

  const PriceRange = ({ min, max, onChange }) => (
    <div className="space-y-2">
      <div className="flex items-center space-x-2">
        <input
          type="number"
          placeholder="Min"
          value={min || ""}
          onChange={(e) => onChange("min", e.target.value)}
          className="w-20 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        <span className="text-gray-500">to</span>
        <input
          type="number"
          placeholder="Max"
          value={max || ""}
          onChange={(e) => onChange("max", e.target.value)}
          className="w-20 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>
    </div>
  );

  return (
    <div className="w-64 bg-white border-r border-gray-200 p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
        <button
          onClick={clearAllFilters}
          className="text-sm text-red-600 hover:text-red-700"
        >
          Clear All
        </button>
      </div>

      {/* Applied Filters */}
      {Object.keys(appliedFilters).length > 0 && (
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-700 mb-2">
            Applied Filters:
          </h3>
          <div className="flex flex-wrap">
            {Object.entries(appliedFilters).map(([key, value]) => (
              <FilterTag
                key={key}
                label={key}
                value={value}
                onRemove={() => handleFilterChange(key, null)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Filter Sections */}
      <div className="space-y-0">
        {/* Department */}
        <FilterSection
          title="Department"
          isExpanded={expandedSections.department}
          onToggle={() => toggleSection("department")}
        >
          <CheckboxOption
            label="Women's Clothing"
            value="women"
            checked={appliedFilters.department === "women"}
            onChange={(value, checked) =>
              handleFilterChange("department", checked ? value : null)
            }
          />
        </FilterSection>

        {/* Category */}
        <FilterSection
          title="Category"
          isExpanded={expandedSections.category}
          onToggle={() => toggleSection("category")}
        >
          <CheckboxOption
            label="Ethnic Wear"
            value="ethnic"
            checked={appliedFilters.category === "ethnic"}
            onChange={(value, checked) =>
              handleFilterChange("category", checked ? value : null)
            }
          />
          <CheckboxOption
            label="Western Wear"
            value="western"
            checked={appliedFilters.category === "western"}
            onChange={(value, checked) =>
              handleFilterChange("category", checked ? value : null)
            }
          />
          <CheckboxOption
            label="Casual Wear"
            value="casual"
            checked={appliedFilters.category === "casual"}
            onChange={(value, checked) =>
              handleFilterChange("category", checked ? value : null)
            }
          />
        </FilterSection>

        {/* Product Type */}
        <FilterSection
          title="Product Type"
          isExpanded={expandedSections.productType}
          onToggle={() => toggleSection("productType")}
        >
          <CheckboxOption
            label="Saree"
            value="sarees"
            checked={appliedFilters.productType === "sarees"}
            onChange={(value, checked) =>
              handleFilterChange("productType", checked ? value : null)
            }
          />
          <CheckboxOption
            label="Kurti"
            value="kurtis"
            checked={appliedFilters.productType === "kurtis"}
            onChange={(value, checked) =>
              handleFilterChange("productType", checked ? value : null)
            }
          />
          <CheckboxOption
            label="Blouse"
            value="blouses"
            checked={appliedFilters.productType === "blouses"}
            onChange={(value, checked) =>
              handleFilterChange("productType", checked ? value : null)
            }
          />
          <CheckboxOption
            label="Dress"
            value="dresses"
            checked={appliedFilters.productType === "dresses"}
            onChange={(value, checked) =>
              handleFilterChange("productType", checked ? value : null)
            }
          />
          <CheckboxOption
            label="Anarkali"
            value="anarkalis"
            checked={appliedFilters.productType === "anarkalis"}
            onChange={(value, checked) =>
              handleFilterChange("productType", checked ? value : null)
            }
          />
          <CheckboxOption
            label="Lehenga"
            value="lehengas"
            checked={appliedFilters.productType === "lehengas"}
            onChange={(value, checked) =>
              handleFilterChange("productType", checked ? value : null)
            }
          />
          <CheckboxOption
            label="Sharara"
            value="shararas"
            checked={appliedFilters.productType === "shararas"}
            onChange={(value, checked) =>
              handleFilterChange("productType", checked ? value : null)
            }
          />
          <CheckboxOption
            label="Palazzo"
            value="pallezzos"
            checked={appliedFilters.productType === "pallezzos"}
            onChange={(value, checked) =>
              handleFilterChange("productType", checked ? value : null)
            }
          />
        </FilterSection>

        {/* Shade Color */}
        <FilterSection
          title="Shade Color"
          isExpanded={expandedSections.shadeColor}
          onToggle={() => toggleSection("shadeColor")}
        >
          <ColorOption
            color="#EC4899"
            name="Pink"
            checked={appliedFilters.color === "Pink"}
            onChange={(value, checked) =>
              handleFilterChange("color", checked ? value : null)
            }
          />
          <ColorOption
            color="#3B82F6"
            name="Blue"
            checked={appliedFilters.color === "Blue"}
            onChange={(value, checked) =>
              handleFilterChange("color", checked ? value : null)
            }
          />
          <ColorOption
            color="#10B981"
            name="Green"
            checked={appliedFilters.color === "Green"}
            onChange={(value, checked) =>
              handleFilterChange("color", checked ? value : null)
            }
          />
          <ColorOption
            color="#DC2626"
            name="Red"
            checked={appliedFilters.color === "Red"}
            onChange={(value, checked) =>
              handleFilterChange("color", checked ? value : null)
            }
          />
          <ColorOption
            color="#8B5CF6"
            name="Purple"
            checked={appliedFilters.color === "Purple"}
            onChange={(value, checked) =>
              handleFilterChange("color", checked ? value : null)
            }
          />
          <ColorOption
            color="#000000"
            name="Black"
            checked={appliedFilters.color === "Black"}
            onChange={(value, checked) =>
              handleFilterChange("color", checked ? value : null)
            }
          />
          <ColorOption
            color="#FFFFFF"
            name="White"
            checked={appliedFilters.color === "White"}
            onChange={(value, checked) =>
              handleFilterChange("color", checked ? value : null)
            }
          />
        </FilterSection>

        {/* Brand */}
        <FilterSection
          title="Brand"
          isExpanded={expandedSections.brand}
          onToggle={() => toggleSection("brand")}
        >
          <CheckboxOption
            label="Heritage Weaves"
            value="heritage-weaves"
            checked={appliedFilters.brand === "heritage-weaves"}
            onChange={(value, checked) =>
              handleFilterChange("brand", checked ? value : null)
            }
          />
          <CheckboxOption
            label="Fashion Hub"
            value="fashion-hub"
            checked={appliedFilters.brand === "fashion-hub"}
            onChange={(value, checked) =>
              handleFilterChange("brand", checked ? value : null)
            }
          />
          <CheckboxOption
            label="Royal Couture"
            value="royal-couture"
            checked={appliedFilters.brand === "royal-couture"}
            onChange={(value, checked) =>
              handleFilterChange("brand", checked ? value : null)
            }
          />
          <CheckboxOption
            label="Trendy Wear"
            value="trendy-wear"
            checked={appliedFilters.brand === "trendy-wear"}
            onChange={(value, checked) =>
              handleFilterChange("brand", checked ? value : null)
            }
          />
          <CheckboxOption
            label="Elegant Wear"
            value="elegant-wear"
            checked={appliedFilters.brand === "elegant-wear"}
            onChange={(value, checked) =>
              handleFilterChange("brand", checked ? value : null)
            }
          />
          <CheckboxOption
            label="Traditional Wear"
            value="traditional-wear"
            checked={appliedFilters.brand === "traditional-wear"}
            onChange={(value, checked) =>
              handleFilterChange("brand", checked ? value : null)
            }
          />
        </FilterSection>

        {/* Size */}
        <FilterSection
          title="Size"
          isExpanded={expandedSections.size}
          onToggle={() => toggleSection("size")}
        >
          <CheckboxOption
            label="S"
            value="S"
            checked={appliedFilters.size === "S"}
            onChange={(value, checked) =>
              handleFilterChange("size", checked ? value : null)
            }
          />
          <CheckboxOption
            label="M"
            value="M"
            checked={appliedFilters.size === "M"}
            onChange={(value, checked) =>
              handleFilterChange("size", checked ? value : null)
            }
          />
          <CheckboxOption
            label="L"
            value="L"
            checked={appliedFilters.size === "L"}
            onChange={(value, checked) =>
              handleFilterChange("size", checked ? value : null)
            }
          />
          <CheckboxOption
            label="XL"
            value="XL"
            checked={appliedFilters.size === "XL"}
            onChange={(value, checked) =>
              handleFilterChange("size", checked ? value : null)
            }
          />
          <CheckboxOption
            label="Free Size"
            value="Free Size"
            checked={appliedFilters.size === "Free Size"}
            onChange={(value, checked) =>
              handleFilterChange("size", checked ? value : null)
            }
          />
        </FilterSection>

        {/* Price */}
        <FilterSection
          title="Price"
          isExpanded={expandedSections.price}
          onToggle={() => toggleSection("price")}
        >
          <PriceRange
            min={appliedFilters.priceMin}
            max={appliedFilters.priceMax}
            onChange={(type, value) =>
              handleFilterChange(
                `price${type.charAt(0).toUpperCase() + type.slice(1)}`,
                value
              )
            }
          />
          <div className="mt-2 space-y-1">
            <CheckboxOption
              label="Under ₹500"
              value="under-500"
              checked={appliedFilters.priceRange === "under-500"}
              onChange={(value, checked) =>
                handleFilterChange("priceRange", checked ? value : null)
              }
            />
            <CheckboxOption
              label="₹500 - ₹1000"
              value="500-1000"
              checked={appliedFilters.priceRange === "500-1000"}
              onChange={(value, checked) =>
                handleFilterChange("priceRange", checked ? value : null)
              }
            />
            <CheckboxOption
              label="₹1000 - ₹2000"
              value="1000-2000"
              checked={appliedFilters.priceRange === "1000-2000"}
              onChange={(value, checked) =>
                handleFilterChange("priceRange", checked ? value : null)
              }
            />
            <CheckboxOption
              label="₹2000 - ₹5000"
              value="2000-5000"
              checked={appliedFilters.priceRange === "2000-5000"}
              onChange={(value, checked) =>
                handleFilterChange("priceRange", checked ? value : null)
              }
            />
            <CheckboxOption
              label="Above ₹5000"
              value="above-5000"
              checked={appliedFilters.priceRange === "above-5000"}
              onChange={(value, checked) =>
                handleFilterChange("priceRange", checked ? value : null)
              }
            />
          </div>
        </FilterSection>

        {/* Discount */}
        <FilterSection
          title="Discount"
          isExpanded={expandedSections.discount}
          onToggle={() => toggleSection("discount")}
        >
          <CheckboxOption
            label="10% and above"
            value="10+"
            checked={appliedFilters.discount === "10+"}
            onChange={(value, checked) =>
              handleFilterChange("discount", checked ? value : null)
            }
          />
          <CheckboxOption
            label="20% and above"
            value="20+"
            checked={appliedFilters.discount === "20+"}
            onChange={(value, checked) =>
              handleFilterChange("discount", checked ? value : null)
            }
          />
          <CheckboxOption
            label="30% and above"
            value="30+"
            checked={appliedFilters.discount === "30+"}
            onChange={(value, checked) =>
              handleFilterChange("discount", checked ? value : null)
            }
          />
          <CheckboxOption
            label="40% and above"
            value="40+"
            checked={appliedFilters.discount === "40+"}
            onChange={(value, checked) =>
              handleFilterChange("discount", checked ? value : null)
            }
          />
        </FilterSection>

        {/* Fabric Family */}
        <FilterSection
          title="Fabric Family"
          isExpanded={expandedSections.fabric}
          onToggle={() => toggleSection("fabric")}
        >
          <CheckboxOption
            label="Cotton"
            value="cotton"
            checked={appliedFilters.fabric === "cotton"}
            onChange={(value, checked) =>
              handleFilterChange("fabric", checked ? value : null)
            }
          />
          <CheckboxOption
            label="Silk"
            value="silk"
            checked={appliedFilters.fabric === "silk"}
            onChange={(value, checked) =>
              handleFilterChange("fabric", checked ? value : null)
            }
          />
          <CheckboxOption
            label="Georgette"
            value="georgette"
            checked={appliedFilters.fabric === "georgette"}
            onChange={(value, checked) =>
              handleFilterChange("fabric", checked ? value : null)
            }
          />
          <CheckboxOption
            label="Chiffon"
            value="chiffon"
            checked={appliedFilters.fabric === "chiffon"}
            onChange={(value, checked) =>
              handleFilterChange("fabric", checked ? value : null)
            }
          />
        </FilterSection>

        {/* Occasion */}
        <FilterSection
          title="Occasion"
          isExpanded={expandedSections.occasion}
          onToggle={() => toggleSection("occasion")}
        >
          <CheckboxOption
            label="Casual"
            value="casual"
            checked={appliedFilters.occasion === "casual"}
            onChange={(value, checked) =>
              handleFilterChange("occasion", checked ? value : null)
            }
          />
          <CheckboxOption
            label="Festive"
            value="festive"
            checked={appliedFilters.occasion === "festive"}
            onChange={(value, checked) =>
              handleFilterChange("occasion", checked ? value : null)
            }
          />
          <CheckboxOption
            label="Wedding"
            value="wedding"
            checked={appliedFilters.occasion === "wedding"}
            onChange={(value, checked) =>
              handleFilterChange("occasion", checked ? value : null)
            }
          />
          <CheckboxOption
            label="Traditional"
            value="traditional"
            checked={appliedFilters.occasion === "traditional"}
            onChange={(value, checked) =>
              handleFilterChange("occasion", checked ? value : null)
            }
          />
          <CheckboxOption
            label="Evening"
            value="evening"
            checked={appliedFilters.occasion === "evening"}
            onChange={(value, checked) =>
              handleFilterChange("occasion", checked ? value : null)
            }
          />
        </FilterSection>
      </div>
    </div>
  );
}














