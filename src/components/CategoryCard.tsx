'use client';

import Link from 'next/link';
import Image from 'next/image';

interface CategoryCardProps {
  title: string;
  image: string;
  href: string;
}

export default function CategoryCard({ title, image, href }: CategoryCardProps) {
  return (
    <Link href={href} className="group">
      <div className="bg-gray-100 rounded-lg p-8 text-center hover:bg-gray-200 transition-colors">
        <div className="flex justify-center mb-6">
          <Image
            src={image}
            alt={title}
            width={120}
            height={120}
            className="w-24 h-24 object-contain"
          />
        </div>
        <h3 className="text-xl font-bold mb-4 uppercase">{title}</h3>
        <div className="flex items-center justify-center space-x-3 text-sm font-medium text-gray-600 group-hover:text-orange-400 transition-colors">
          <span>Shop</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  );
}
