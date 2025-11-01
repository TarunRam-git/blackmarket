'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { Product } from '@/lib/types';
import { getProducts } from '@/lib/api';
import ProductCard from '@/components/ProductCard';
import HeroSection from '@/components/HeroSection';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const sectionRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);

  // Fetch products when loaded
  useEffect(() => {
    async function fetchProducts() {
      try {
        const data = await getProducts();
        setProducts(data.slice(0, 8));
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  // GSAP horizontal scroll on row, runs after products load
  useGSAP(
    () => {
      const section = sectionRef.current;
      const row = rowRef.current;
      if (!section || !row) return;

      const scrollLength = row.scrollWidth - 1200 ;
      if (scrollLength <= 0) return;

      gsap.to(row, {
        x: -scrollLength,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          start: 'top top',
          end: `+=${scrollLength} `,
          markers: false, // remove debug markers in production
        },
      });
    },
    { scope: sectionRef, dependencies: [products, loading] }
  );

  return (
    <main
      ref={sectionRef}
      className="overflow-x-hidden bg-white min-h-screen flex flex-col"
      // For best results also add bg-white to <body> in global.css
    >
      <HeroSection />

      <section className="py-12 px-4 max-w-7xl mx-auto text-black bg-white relative">
        <h2 className="text-3xl font-bold mb-8 flex items-center justify-center">Popular Products</h2>
        {loading ? (
          <div className="text-center py-12">Loading...</div>
        ) : (
          <div
            ref={rowRef}
            className="flex gap-6 w-max items-center h-[400px] bg-white"
            style={{ minWidth: "100%" }} // Prevent artifacts, makes sure row covers parent
          >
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

      {/* Spacer for pin duration */}

    </main>
  );
}
