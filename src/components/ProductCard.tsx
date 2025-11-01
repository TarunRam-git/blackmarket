'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/types';
import { useState } from 'react';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); 
    if (product) {
      addToCart(product, quantity);
      alert('Added to cart!');
      setQuantity(1);
    }
  };

  return (
    <Link href={`/products/${product.id}`}>
      <div className=" rounded-lg p-4 hover:shadow-lg transition cursor-pointer h-full flex flex-col max-w-xs min-w-xs bg-gray-100">
        <div className="bg-gray-100 p-4 rounded mb-4 flex items-center justify-center h-48 w-full overflow-hidden">
          <Image
            src={product.image}
            alt={product.title}
            width={150}
            height={150}
            className="object-contain max-w-full max-h-full"
          />
        </div>

        <h3 className="font-bold text-sm line-clamp-2 mb-2">{product.title}</h3>

        {product.rating && (
        <div className="mb-2">
            <div className="flex items-center gap-2">
            <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                <span
                    key={star}
                    className={`text-lg ${
                    star <= Math.round(product.rating!.rate)
                        ? 'text-yellow-400'
                        : 'text-gray-300'
                    }`}
                >
                    ★
                </span>
                ))}
            </div>
            <p className="text-gray-700 text-xs">
                {product.rating.rate} ({product.rating.count})
            </p>
            </div>
        </div>
        )}


        <div className="flex flex-col gap-3 mt-auto">
          <p className="text-black font-bold text-lg">₹{product.price}</p>
          <button
            onClick={handleAddToCart}
            className="w-full bg-white border border-gray-400 text-gray-600 px-4 py-2 rounded-full hover:bg-gray-100 transition font-medium"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </Link>
  );
}
