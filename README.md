# Audiophile E-commerce Website

A modern, responsive e-commerce website for Audiophile, built with Next.js, TypeScript, Tailwind CSS, and Convex for backend services. This project features a complete shopping experience including product listings, cart functionality, checkout process, and order management.

## Features

- **Responsive Design**: Optimized for mobile, tablet, and desktop devices
- **Product Catalog**: Browse headphones, speakers, and earphones with detailed product pages
- **Shopping Cart**: Add, update, and remove items with persistent storage
- **Checkout Process**: Complete form validation with React Hook Form and Zod
- **Order Management**: Save orders to Convex database and send confirmation emails via Resend
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support
- **Modern UI**: Clean design matching Figma specifications with Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 14 with App Router, TypeScript, Tailwind CSS
- **Backend**: Convex for database and real-time data
- **Forms**: React Hook Form with Zod validation
- **Icons**: Lucide React
- **Email**: Resend for transactional emails
- **Styling**: Tailwind CSS with custom design system

## Project Structure

```
stage-3a/audiophile/
├── src/
│   ├── app/                 # Next.js app router pages
│   │   ├── checkout/        # Checkout page
│   │   ├── headphones/      # Headphones listing
│   │   ├── speakers/        # Speakers listing
│   │   ├── earphones/       # Earphones listing
│   │   ├── products/[id]/   # Dynamic product detail pages
│   │   └── order-confirmation/[orderId]/ # Order confirmation
│   ├── components/          # Reusable React components
│   │   ├── Header.tsx       # Navigation and cart
│   │   ├── Footer.tsx       # Site footer
│   │   ├── CartModal.tsx    # Shopping cart modal
│   │   ├── Hero.tsx         # Home page hero section
│   │   └── ProductCard.tsx  # Product display card
│   ├── hooks/               # Custom React hooks
│   │   └── useCart.tsx      # Cart state management
│   ├── lib/                 # Utility libraries
│   │   ├── convex.ts        # Convex client setup
│   │   └── email.ts         # Email service
│   ├── types/               # TypeScript type definitions
│   │   └── product.ts       # Product type definitions
│   └── data/                # Static data
│       └── products.ts      # Product catalog
├── convex/                  # Convex backend
│   ├── schema.ts            # Database schema
│   └── orders.ts            # Order mutations
├── public/                  # Static assets
└── package.json             # Dependencies and scripts
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Convex account (for backend services)

### Installation

1. Clone the repository and navigate to the project directory:
   ```bash
   cd stage-3a/audiophile
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up Convex:
   ```bash
   npx convex dev --once
   ```

4. Configure environment variables:
   Create a `.env.local` file with your Convex URL and Resend API key.

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Deployment

This app can be deployed to Vercel with Convex integration. Make sure to set up your Convex deployment and environment variables in your hosting platform.

## Contributing

1. Follow the existing code style and structure
2. Ensure all components are accessible
3. Test on multiple devices and screen sizes
4. Update documentation as needed

## License

This project is part of the HNG Internship program.
