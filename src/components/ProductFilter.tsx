'use client';

interface ProductFilterProps {
  categories: string[];
  selectedCategory: string;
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
    <div className="bg-white p-4 rounded-lg border">
      <h3 className="font-bold mb-4">Filters</h3>

      <div className="mb-6">
        <h4 className="font-semibold mb-2">Category</h4>
        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="w-full border px-3 py-2 rounded"
        >
          <option value="all">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div>
        <h4 className="font-semibold mb-2">Price Range</h4>
        <div className="flex gap-2">
          <input
            type="number"
            min="0"
            value={priceRange[0]}
            onChange={(e) => onPriceChange([Number(e.target.value), priceRange[1]])}
            className="border px-2 py-1 w-full rounded"
            placeholder="Min"
          />
          <input
            type="number"
            value={priceRange[1]}
            onChange={(e) => onPriceChange([priceRange[0], Number(e.target.value)])}
            className="border px-2 py-1 w-full rounded"
            placeholder="Max"
          />
        </div>
      </div>
    </div>
  );
}
