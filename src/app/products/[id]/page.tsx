'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { Product } from '@/lib/types';
import { getProductById } from '@/lib/api';
import { useCart } from '@/context/CartContext';

export default function ProductDetailPage() {
  const params = useParams();
  const id = Number(params.id);
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    async function fetchProduct() {
      const data = await getProductById(id);
      setProduct(data);
      setLoading(false);
    }
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
      alert('Added to cart!');
      setQuantity(1);
    }
  };

  if (loading) return <div className="text-center py-12">Loading...</div>;
  if (!product) return <div className="text-center py-12">Product not found</div>;

  return (
    <div className="py-12 px-4 max-w-4xl mx-auto text-black">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-gray-100 p-8 rounded-lg flex items-center justify-center">
          <Image
            src={product.image}
            alt={product.title}
            width={300}
            height={300}
            className="object-contain"
          />
        </div>

        <div>
          <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
          
          <p className="text-gray-600 mb-6">{product.category}</p>
          
          <p className="text-2xl font-bold text-gray-600 mb-4">₹{product.price}</p>
          
          <p className="text-gray-700 mb-6">{product.description}</p>

          {product.rating && (
            <div className="mb-6">
              <p className="text-yellow-500">{product.rating.rate} ⭐ ({product.rating.count} reviews)</p>
            </div>
          )}

          <div className="flex gap-4 items-center">
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={e => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              className="border px-4 py-2 w-20 rounded"
            />
            <button
              onClick={handleAddToCart}
              className="bg-gray-500 text-white px-8 py-2 rounded-lg hover:bg-gray-400 transition"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
