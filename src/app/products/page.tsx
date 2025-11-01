'use client';

import { useEffect, useState } from 'react';
import { Product } from '@/lib/types';
import { getProducts, getCategories, filterByPrice, searchProducts } from '@/lib/api';
import ProductCard from '@/components/ProductCard';
import SearchBar from '@/components/SearchBar';
import ProductFilter from '@/components/ProductFilter';

export default function ProductsPage() {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string[]>([]);
const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [searchQuery, setSearchQuery] = useState('');
  function handleCategoryChange(cat: string) {
  if (cat === 'all') {
    setSelectedCategory([]);
  } else {
    setSelectedCategory(prev =>
      prev.includes(cat)
        ? prev.filter(c => c !== cat)  // Remove if exists
        : [...prev, cat]               // Add if not
    );
  }
}


  useEffect(() => {
    async function fetchData() {
      const productsData = await getProducts();
      const categoriesData = await getCategories();
      setAllProducts(productsData);
      setFilteredProducts(productsData);
      setCategories(categoriesData);
      setLoading(false);
    }
    fetchData();
  }, []);

  useEffect(() => {
    let filtered = allProducts;

    if (selectedCategory.length > 0) {
      filtered = filtered.filter(p => selectedCategory.includes(p.category));
    }

    filtered = filterByPrice(filtered, priceRange[0], priceRange[1]);

    filtered = searchProducts(filtered, searchQuery);

    setFilteredProducts(filtered);
  }, [selectedCategory, priceRange, searchQuery, allProducts]);

  return (
    <div className="py-8 px-4 max-w-7xl mx-auto text-black">
      <h1 className="text-4xl font-bold mb-8">All Products</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1">
          <ProductFilter
            categories={categories}
            selectedCategory={selectedCategory}
            priceRange={priceRange}
            onCategoryChange={handleCategoryChange}
            onPriceChange={setPriceRange}
          />
        </div>

        <div className="lg:col-span-3">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />

          {loading ? (
            <div className="text-center py-12">Loading products...</div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-12 text-gray-500">No products found</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
