import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY || 'dummy-key');

export interface OrderEmailData {
  customerName: string;
  customerEmail: string;
  orderId: string;
  items: Array<{
    name: string;
    price: number;
    quantity: number;
  }>;
  totals: {
    subtotal: number;
    shipping: number;
    taxes: number;
    grandTotal: number;
  };
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
}

export async function sendOrderConfirmationEmail(orderData: OrderEmailData) {
  const { customerName, customerEmail, orderId, items, totals, shippingAddress } = orderData;

  const itemsHtml = items.map(item => `
    <tr>
      <td style="padding: 10px; border-bottom: 1px solid #eee;">${item.name}</td>
      <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: center;">${item.quantity}</td>
      <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right;">$${item.price.toLocaleString()}</td>
      <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right;">$${(item.price * item.quantity).toLocaleString()}</td>
    </tr>
  `).join('');

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>Order Confirmation - Audiophile</title>
      </head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #D87D4A; margin: 0;">audiophile</h1>
          <h2 style="margin: 10px 0;">Order Confirmation</h2>
        </div>

        <div style="background: #f8f8f8; padding: 20px; border-radius: 8px; margin-bottom: 30px;">
          <h3 style="margin-top: 0;">Thank you for your order, ${customerName}!</h3>
          <p>Your order has been confirmed and will be shipped soon.</p>
          <p><strong>Order ID:</strong> ${orderId}</p>
        </div>

        <div style="margin-bottom: 30px;">
          <h3>Shipping Address</h3>
          <p style="margin: 5px 0;">${shippingAddress.street}</p>
          <p style="margin: 5px 0;">${shippingAddress.city}, ${shippingAddress.state} ${shippingAddress.zipCode}</p>
          <p style="margin: 5px 0;">${shippingAddress.country}</p>
        </div>

        <div style="margin-bottom: 30px;">
          <h3>Order Details</h3>
          <table style="width: 100%; border-collapse: collapse;">
            <thead>
              <tr style="background: #f8f8f8;">
                <th style="padding: 10px; text-align: left; border-bottom: 2px solid #D87D4A;">Product</th>
                <th style="padding: 10px; text-align: center; border-bottom: 2px solid #D87D4A;">Qty</th>
                <th style="padding: 10px; text-align: right; border-bottom: 2px solid #D87D4A;">Price</th>
                <th style="padding: 10px; text-align: right; border-bottom: 2px solid #D87D4A;">Total</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
            </tbody>
          </table>
        </div>

        <div style="border-top: 2px solid #D87D4A; padding-top: 20px;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
            <span>Subtotal:</span>
            <span>$${totals.subtotal.toLocaleString()}</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
            <span>Shipping:</span>
            <span>${totals.shipping === 0 ? 'FREE' : `$${totals.shipping}`}</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
            <span>Taxes:</span>
            <span>$${totals.taxes.toLocaleString()}</span>
          </div>
          <div style="display: flex; justify-content: space-between; font-weight: bold; font-size: 18px; border-top: 1px solid #eee; padding-top: 10px;">
            <span>Grand Total:</span>
            <span>$${totals.grandTotal.toLocaleString()}</span>
          </div>
        </div>

        <div style="text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #eee;">
          <p style="color: #666; font-size: 14px;">
            If you have any questions about your order, please contact our support team at
            <a href="mailto:support@audiophile.com" style="color: #D87D4A;">support@audiophile.com</a>
          </p>
          <p style="color: #666; font-size: 14px; margin-top: 10px;">
            © 2024 Audiophile. All rights reserved.
          </p>
        </div>
      </body>
    </html>
  `;

  try {
    const { data, error } = await resend.emails.send({
      from: 'Audiophile <orders@audiophile.com>',
      to: [customerEmail],
      subject: `Order Confirmation - ${orderId}`,
      html,
    });

    if (error) {
      console.error('Failed to send email:', error);
      throw new Error('Failed to send order confirmation email');
    }

    return data;
  } catch (error) {
    console.error('Email service error:', error);
    throw error;
  }
}
