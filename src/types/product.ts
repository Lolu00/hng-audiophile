export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isNew?: boolean;
  features?: string[];
  includes?: { item: string; quantity: number }[];
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
}

export interface ShippingAddress {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface Order {
  id: string;
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  shipping: ShippingAddress;
  items: CartItem[];
  totals: {
    subtotal: number;
    shipping: number;
    tax: number;
    grandTotal: number;
  };
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  timestamp: string;
}
