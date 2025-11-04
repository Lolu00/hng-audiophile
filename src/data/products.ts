import { Product } from '@/types/product';

export const products: Product[] = [
  {
    id: 'xx99-mark-ii',
    name: 'XX99 Mark II Headphones',
    description: 'The new XX99 Mark II headphones is the pinnacle of pristine audio. It redefines your premium headphone experience by reproducing the balanced depth and precision of studio-quality sound.',
    price: 2999,
    image: '/images/xx99-mark-ii.png',
    category: 'headphones',
    isNew: true,
    features: [
      'Experience unrivalled studio-quality sound',
      'The comfortable all-day fit',
      'High-quality materials and premium finish',
      'Foldable design for easy storage and portability'
    ],
    includes: [
      { item: 'Headphone Unit', quantity: 1 },
      { item: 'Replacement Earcups', quantity: 2 },
      { item: 'User Manual', quantity: 1 },
      { item: '3.5mm 5m Audio Cable', quantity: 1 },
      { item: 'Travel Bag', quantity: 1 }
    ]
  },
  {
    id: 'xx99-mark-i',
    name: 'XX99 Mark I Headphones',
    description: 'As the gold standard for headphones, the classic XX99 Mark I offers detailed and accurate audio reproduction for audiophiles, mixing engineers, and music aficionados alike in studios and on the go.',
    price: 1750,
    image: '/images/xx99-mark-i.png',
    category: 'headphones',
    features: [
      'Reproduce the audio content with outstanding sound quality',
      'Comfortable fit with premium materials',
      'Foldable design for easy storage',
      'High-quality audio reproduction'
    ],
    includes: [
      { item: 'Headphone Unit', quantity: 1 },
      { item: 'Replacement Earcups', quantity: 2 },
      { item: 'User Manual', quantity: 1 },
      { item: '3.5mm 5m Audio Cable', quantity: 1 }
    ]
  },
  {
    id: 'xx59-headphones',
    name: 'XX59 Headphones',
    description: 'Enjoy your audio almost anywhere and customize it to your specific tastes with the XX59 headphones. The stylish yet durable versatile wireless headset is a brilliant companion at home or on the move.',
    price: 899,
    image: '/images/xx59-headphones.png',
    category: 'headphones',
    features: [
      'Customize sound to your taste',
      'Comfortable and durable design',
      'Wireless connectivity',
      'Long battery life'
    ],
    includes: [
      { item: 'Headphone Unit', quantity: 1 },
      { item: 'Replacement Earcups', quantity: 2 },
      { item: 'User Manual', quantity: 1 },
      { item: '3.5mm 5m Audio Cable', quantity: 1 }
    ]
  },
  {
    id: 'zx9-speaker',
    name: 'ZX9 Speaker',
    description: 'Upgrade your sound system with the all new ZX9 active speaker. It\'s a bookshelf speaker system that offers truly wireless connectivity.',
    price: 4500,
    image: '/images/zx9-speaker.png',
    category: 'speakers',
    isNew: true,
    features: [
      'Connect via Bluetooth or nearly any wired source.',
      'Bluetooth 5.0 wireless streaming capability',
      '3.5mm jack and RCA inputs',
      'User-friendly connection guide',
      'Adjustable bass and treble controls'
    ],
    includes: [
      { item: 'Speaker Unit', quantity: 2 },
      { item: 'Speaker Cloth Panel', quantity: 2 },
      { item: 'User Manual', quantity: 1 },
      { item: '3.5mm 10m Audio Cable', quantity: 1 },
      { item: '10m Optical Cable', quantity: 1 }
    ]
  },
  {
    id: 'zx7-speaker',
    name: 'ZX7 Speaker',
    description: 'Stream high quality sound wirelessly with minimal loss. The ZX7 bookshelf speaker system has been engineered for exceptional sound.',
    price: 3500,
    image: '/images/zx7-speaker.png',
    category: 'speakers',
    features: [
      'Reproduce the audio content with outstanding sound quality',
      'Wireless connectivity with Bluetooth 5.0',
      'Compact design with premium finish',
      'Easy setup with included user guide'
    ],
    includes: [
      { item: 'Speaker Unit', quantity: 2 },
      { item: 'Speaker Cloth Panel', quantity: 2 },
      { item: 'User Manual', quantity: 1 },
      { item: '3.5mm 7.5m Audio Cable', quantity: 1 }
    ]
  },
  {
    id: 'yx1-earphones',
    name: 'YX1 Wireless Earphones',
    description: 'Experience your music like never before. The YX1 Wireless Earphones can adapt to any situation with exceptional sound quality.',
    price: 599,
    image: '/images/yx1-earphones.png',
    category: 'earphones',
    features: [
      'Tailored acoustics for studio-quality sound',
      'Wireless connectivity with Bluetooth 5.0',
      'Comfortable fit with premium materials',
      'Up to 30 hours of battery life'
    ],
    includes: [
      { item: 'Earphones Unit', quantity: 1 },
      { item: 'Earcups', quantity: 2 },
      { item: 'User Manual', quantity: 1 },
      { item: 'USB-C Charging Cable', quantity: 1 },
      { item: 'Travel Pouch', quantity: 1 }
    ]
  }
];
