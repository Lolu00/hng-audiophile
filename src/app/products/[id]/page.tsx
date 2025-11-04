'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/hooks/useCart';
import { products } from '@/data/products';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function ProductDetailPage() {
  const params = useParams();
  const productId = params.id as string;
  const { dispatch } = useCart();

  const product = products.find(p => p.id === productId);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product not found</h1>
          <Link href="/" className="text-orange-400 hover:text-orange-500">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    dispatch({ type: 'ADD_ITEM', payload: product });
  };

  return (
    <div className="min-h-screen">
      <Header />

      <div className="container mx-auto px-6 py-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <Link href="/" className="text-gray-600 hover:text-orange-400">
            Home
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <Link href={`/${product.category}`} className="text-gray-600 hover:text-orange-400 capitalize">
            {product.category}
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-gray-900">{product.name}</span>
        </nav>

        {/* Product Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Image */}
          <div className="bg-gray-100 rounded-lg p-8">
            <Image
              src={product.image}
              alt={product.name}
              width={400}
              height={400}
              className="w-full h-auto object-contain"
            />
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-center">
            {product.isNew && (
              <p className="text-sm uppercase tracking-widest text-orange-400 font-medium mb-4">
                New Product
              </p>
            )}
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{product.name}</h1>
            <p className="text-gray-600 mb-8 text-lg">{product.description}</p>
            <p className="text-3xl font-bold mb-8">${product.price.toLocaleString()}</p>

            <button
              onClick={handleAddToCart}
              className="bg-orange-400 hover:bg-orange-500 text-white font-semibold py-4 px-8 rounded transition-colors w-fit"
            >
              Add to Cart
            </button>
          </div>
        </div>

        {/* Features & In the Box */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Features */}
          <div>
            <h2 className="text-3xl font-bold mb-6">Features</h2>
            <div className="space-y-4">
              {product.features?.map((feature, index) => (
                <p key={index} className="text-gray-600 leading-relaxed">
                  {feature}
                </p>
              ))}
            </div>
          </div>

          {/* In the Box */}
          <div>
            <h2 className="text-3xl font-bold mb-6">In the Box</h2>
            <div className="space-y-3">
              {product.includes?.map((item, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <span className="text-orange-400 font-bold">{item.quantity}x</span>
                  <span className="text-gray-600">{item.item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div>
          <h2 className="text-3xl font-bold text-center mb-12">You might also like</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products
              .filter(p => p.id !== product.id && p.category === product.category)
              .slice(0, 3)
              .map(relatedProduct => (
                <div key={relatedProduct.id} className="text-center">
                  <div className="bg-gray-100 rounded-lg p-8 mb-6">
                    <Image
                      src={relatedProduct.image}
                      alt={relatedProduct.name}
                      width={200}
                      height={200}
                      className="w-full max-w-xs mx-auto object-contain"
                    />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{relatedProduct.name}</h3>
                  <p className="text-gray-600 mb-6">{relatedProduct.description}</p>
                  <Link
                    href={`/products/${relatedProduct.id}`}
                    className="bg-orange-400 hover:bg-orange-500 text-white font-semibold py-3 px-6 rounded transition-colors inline-block"
                  >
                    See Product
                  </Link>
                </div>
              ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
