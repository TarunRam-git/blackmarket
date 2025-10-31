'use client';

import Link from 'next/link';

export default function HeroSection() {
  return (
    <div className='p-7 px-20'>
    <div className="bg-linear-to-r from-gray-200 to-gray-300 text-black py-20 px-4 rounded-2xl">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-5xl font-bold mb-4">Welcome to the BlackMarket</h1>
        <p className="text-xl mb-8">Discover amazing products at great prices</p>
        <Link
          href="/products"
          className="bg-white text-gray-600 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition inline-block"
        >
          Shop Now
        </Link>
      </div>
    </div>
    </div>
  );
}
