'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Product } from '@/lib/types';
import { getProducts } from '@/lib/api';
import ProductCard from '@/components/ProductCard';
import HeroSection from '@/components/HeroSection';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      const data = await getProducts();
      setProducts(data.slice(0, 8)); 
      setLoading(false);
    }
    fetchProducts();
  }, []);

  return (
    <div>
      <HeroSection />
      
      <section className="py-12 px-5 max-w-7xl mx-auto text-black ">
        <h2 className="text-3xl font-bold mb-8">Popular Products</h2>
        
        {loading ? (
          <div className="text-center py-12">Loading...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <Link
            href="/products"
            className="bg-white border text-gray-600 px-8 py-3 rounded hover:bg-gray-300 transition"
          >
            View All Products
          </Link>
        </div>
      </section>
    </div>
  );
}
