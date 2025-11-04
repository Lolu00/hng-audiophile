import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import Link from 'next/link';

export default function HeadphonesPage() {
  const headphones = products.filter(product => product.category === 'headphones');

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="bg-black text-white py-24">
        <div className="container mx-auto px-6">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Headphones</h1>
          <p className="text-gray-300 text-lg max-w-2xl">
            Experience premium sound quality with our range of high-end headphones.
            From wireless to wired, find the perfect pair for your audio needs.
          </p>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="container mx-auto px-6 py-8">
        <nav className="text-sm text-gray-600">
          <Link href="/" className="hover:text-orange-400">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">Headphones</span>
        </nav>
      </div>

      {/* Products Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          {headphones.length === 0 ? (
            <div className="text-center py-16">
              <h2 className="text-2xl font-bold mb-4">No headphones available</h2>
              <p className="text-gray-600 mb-8">Check back soon for new headphone releases.</p>
              <Link
                href="/"
                className="bg-orange-400 hover:bg-orange-500 text-white font-semibold py-3 px-6 rounded transition-colors"
              >
                Back to Home
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {headphones.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Category Navigation */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/headphones" className="group">
              <div className="bg-gray-200 rounded-lg p-8 text-center hover:bg-orange-400 transition-colors">
                <h3 className="text-2xl font-bold mb-4 group-hover:text-white">Headphones</h3>
                <p className="text-gray-600 group-hover:text-white mb-4">Shop Now</p>
                <span className="text-orange-400 group-hover:text-white font-semibold">→</span>
              </div>
            </Link>
            <Link href="/speakers" className="group">
              <div className="bg-gray-200 rounded-lg p-8 text-center hover:bg-orange-400 transition-colors">
                <h3 className="text-2xl font-bold mb-4 group-hover:text-white">Speakers</h3>
                <p className="text-gray-600 group-hover:text-white mb-4">Shop Now</p>
                <span className="text-orange-400 group-hover:text-white font-semibold">→</span>
              </div>
            </Link>
            <Link href="/earphones" className="group">
              <div className="bg-gray-200 rounded-lg p-8 text-center hover:bg-orange-400 transition-colors">
                <h3 className="text-2xl font-bold mb-4 group-hover:text-white">Earphones</h3>
                <p className="text-gray-600 group-hover:text-white mb-4">Shop Now</p>
                <span className="text-orange-400 group-hover:text-white font-semibold">→</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
