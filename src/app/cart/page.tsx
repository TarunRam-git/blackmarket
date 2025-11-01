'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, getTotalPrice } = useCart();

  return (
    <div className="py-12 px-4 max-w-4xl mx-auto text-black">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">Your cart is empty</p>
          <Link href="/products" className="text-blue-600 hover:underline">
            Continue shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {cart.map(item => (
              <div key={item.id} className="flex gap-4 border-b pb-4 mb-4">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={100}
                  height={100}
                  className="object-contain"
                />
                <div className="flex-1">
                  <h3 className="font-bold">{item.title}</h3>
                  <p className="text-gray-600">₹{item.price}</p>
                  <div className="flex gap-2 items-center mt-2">
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={e =>
                        updateQuantity(item.id, Math.max(1, parseInt(e.target.value) || 1))
                      }
                      className="border px-2 py-1 w-16 rounded"
                    />
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gray-100 p-6 rounded-lg h-fit">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            <div className="text-2xl font-bold text-gray-500 mb-4">
              Total: ₹{getTotalPrice().toFixed(2)}
            </div>
            <button className="w-full bg-gray-500 text-white py-2 rounded-lg hover:bg-gray-400 transition">
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
