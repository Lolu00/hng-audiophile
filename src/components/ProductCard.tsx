'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/hooks/useCart';
import { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { dispatch } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatch({ type: 'ADD_ITEM', payload: product });
  };

  return (
    <div className="text-center">
      <Link href={`/products/${product.id}`}>
        <div className="bg-gray-100 rounded-lg p-8 mb-6 cursor-pointer hover:bg-gray-200 transition-colors">
          <Image
            src={product.image}
            alt={product.name}
            width={200}
            height={200}
            className="w-full max-w-xs mx-auto object-contain"
          />
        </div>
      </Link>
      {product.isNew && (
        <p className="text-sm uppercase tracking-widest text-orange-400 font-medium mb-4">
          New Product
        </p>
      )}
      <h3 className="text-2xl font-bold mb-4">{product.name}</h3>
      <p className="text-gray-600 mb-6 max-w-sm mx-auto">{product.description}</p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <span className="text-xl font-bold">${product.price.toLocaleString()}</span>
        <div className="flex gap-4">
          <Link
            href={`/products/${product.id}`}
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold px-4 py-3 rounded transition-colors"
          >
            See Product
          </Link>
          <button
            onClick={handleAddToCart}
            className="bg-orange-400 hover:bg-orange-300 text-white font-semibold px-6 py-3 rounded transition-colors"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
