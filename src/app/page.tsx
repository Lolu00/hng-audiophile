import Header from '@/components/Header';
import Hero from '@/components/Hero';
import CategoryCard from '@/components/CategoryCard';
import ProductCard from '@/components/ProductCard';
import About from '@/components/About';
import Footer from '@/components/Footer';
import { products } from '@/data/products';

export default function Home() {
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />

        {/* Category Cards */}
        <section className="py-16">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <CategoryCard
                title="Headphones"
                image="/images/category-headphones.png"
                href="/headphones"
              />
              <CategoryCard
                title="Speakers"
                image="/images/category-speakers.png"
                href="/speakers"
              />
              <CategoryCard
                title="Earphones"
                image="/images/category-earphones.png"
                href="/earphones"
              />
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-16">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Featured Products
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        <About />
      </main>
      <Footer />
    </div>
  );
}
