import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import Link from 'next/link';

export default function EarphonesPage() {
  const earphones = products.filter(product => product.category === 'earphones');

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="bg-black text-white py-24">
        <div className="container mx-auto px-6">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Earphones</h1>
          <p className="text-gray-300 text-lg max-w-2xl">
            Experience wireless freedom with our premium earphones.
            Perfect for on-the-go listening with superior comfort and sound quality.
          </p>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="container mx-auto px-6 py-8">
        <nav className="text-sm text-gray-600">
          <Link href="/" className="hover:text-orange-400">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">Earphones</span>
        </nav>
      </div>

      {/* Products Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {earphones.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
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
