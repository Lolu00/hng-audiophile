'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="bg-black text-white">
      <div className="container mx-auto px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <p className="text-sm uppercase tracking-widest text-gray-400 mb-4">
              New Product
            </p>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              XX99 Mark II
              <br />
              Headphones
            </h1>
            <p className="text-lg text-gray-300 mb-8 max-w-md mx-auto lg:mx-0">
              Experience natural, lifelike audio and exceptional build quality made for the passionate music enthusiast.
            </p>
            <Link
              href="/products/xx99-mark-ii"
              className="inline-block bg-orange-400 hover:bg-orange-300 text-black font-semibold px-8 py-3 rounded transition-colors"
            >
              See Product
            </Link>
          </div>

          {/* Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md">
              <Image
                src="/images/hero-headphones.png"
                alt="XX99 Mark II Headphones"
                width={400}
                height={400}
                className="w-full h-auto"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
