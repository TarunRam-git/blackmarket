'use client';
import { Range } from "react-range";
const MIN = 0;
const MAX = 1000;

interface ProductFilterProps {
  categories: string[];
  selectedCategory: string[];      
  priceRange: [number, number];
  onCategoryChange: (category: string) => void;
  onPriceChange: (range: [number, number]) => void;
}

export default function ProductFilter({
  categories,
  selectedCategory,
  priceRange,
  onCategoryChange,
  onPriceChange,
}: ProductFilterProps) {

  return (
    <div className="bg-white p-4 rounded-xl border">
      <h3 className="font-bold mb-4 text-2xl">Filters</h3>

      <div className="mb-6">
        <h4 className="font-semibold mb-2 text-xl">Category</h4>
        <div className="flex flex-col gap-2">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={selectedCategory.length === 0}
              onChange={() => onCategoryChange('all')}
              className="accent-gray-600"
            />
            All Categories
          </label>
          {categories.map((cat) => (
            <label key={cat} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={selectedCategory.includes(cat)}
                onChange={() => onCategoryChange(cat)}
                className="accent-gray-600"
              />
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-semibold mb-2">Price Range</h4>
        <Range
          step={1}
          min={MIN}
          max={MAX}
          values={priceRange}
          onChange={([min, max]) => onPriceChange([min, max])}
          renderTrack={({ props, children }) => (
            <div
              {...props}
              className="w-full h-2 rounded bg-gray-300"
              style={props.style}
            >
              {children}
            </div>
          )}
          renderThumb={({ props, index }) => {
            const { key, ...rest } = props;
            return (
              <div
                key={key ?? index}
                {...rest}
                className="w-4 h-4 bg-gray-400 rounded-full shadow flex items-center justify-center"
              />
            );
          }}
        />
        <div className="flex justify-between text-sm mt-2">
          <span>Min: ₹{priceRange[0]}</span>
          <span>Max: ₹{priceRange[1]}</span>
        </div>
      </div>
    </div>
  );
}
