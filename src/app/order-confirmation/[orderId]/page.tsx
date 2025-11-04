'use client';

import { useParams } from 'next/navigation';
import { useQuery } from 'convex/react';
import { api } from '../../../../convex/_generated/api';
import Link from 'next/link';

export default function OrderConfirmationPage() {
  const params = useParams();
  const orderId = params.orderId as string;

  const order = useQuery(api.orders.getOrder, { orderId });

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Loading order details...</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white p-8 rounded-lg text-center mb-8">
            <div className="mb-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h1 className="text-3xl font-bold mb-2">Thank you for your order!</h1>
              <p className="text-gray-600">You will receive an email confirmation shortly.</p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h2 className="text-xl font-bold mb-4">Order Details</h2>
              <p className="text-lg font-semibold text-orange-600 mb-2">Order ID: {orderId}</p>
              <p className="text-gray-600">
                Your order has been confirmed and will be shipped to you soon.
                You can track your order status using the order ID above.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Order Summary */}
            <div className="bg-white p-8 rounded-lg">
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                {order.items.map((item: any) => (
                  <div key={item.id} className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center">
                      <span className="text-gray-500 text-sm">IMG</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-gray-600">${item.price.toLocaleString()} × {item.quantity}</p>
                    </div>
                    <span className="font-bold">${(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${order.totals.subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{order.totals.shipping === 0 ? 'FREE' : `$${order.totals.shipping}`}</span>
                </div>
                <div className="flex justify-between">
                  <span>Taxes</span>
                  <span>${order.totals.taxes.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xl font-bold border-t pt-2">
                  <span>Grand Total</span>
                  <span>${order.totals.grandTotal.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Shipping Details */}
            <div className="bg-white p-8 rounded-lg">
              <h2 className="text-2xl font-bold mb-6">Shipping Details</h2>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Customer Information</h3>
                  <p className="text-gray-600">{order.customerName}</p>
                  <p className="text-gray-600">{order.customerEmail}</p>
                  <p className="text-gray-600">{order.customerPhone}</p>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Shipping Address</h3>
                  <p className="text-gray-600">{order.shippingAddress.street}</p>
                  <p className="text-gray-600">
                    {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}
                  </p>
                  <p className="text-gray-600">{order.shippingAddress.country}</p>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Order Status</h3>
                  <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    {order.status}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-8">
            <Link
              href="/"
              className="inline-block bg-orange-400 hover:bg-orange-500 text-white font-semibold py-3 px-8 rounded transition-colors"
            >
              Continue Shopping
            </Link>
            <p className="text-sm text-gray-500 mt-4">
              Need help? Contact our support team at support@audiophile.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
