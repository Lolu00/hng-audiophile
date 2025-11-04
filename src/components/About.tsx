'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function About() {
  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              Bringing you the
              <br />
              <span className="text-orange-400">best</span> audio gear
            </h2>
            <p className="text-gray-600 mb-8 text-lg leading-relaxed">
              Located at the heart of New York City, Audiophile is the premier store for high end headphones, earphones, speakers, and audio accessories. We have a large showroom and luxury demonstration rooms available for you to browse and experience a wide range of our products. Stop by our store to meet some of the fantastic people who make Audiophile the best place to buy your portable audio equipment.
            </p>
          </div>

          {/* Image */}
          <div className="relative">
            <Image
              src="/images/about.png"
              alt="Audiophile showroom"
              width={540}
              height={588}
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
