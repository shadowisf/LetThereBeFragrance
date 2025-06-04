'use client';

import React, { useState } from 'react';

// Types
interface OrderItem {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
}

interface ShippingInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
}

interface PaymentInfo {
  method: 'card' | 'paypal' | 'apple';
  cardNumber: string;
  expiry: string;
  cvv: string;
}

interface PromoCode {
  code: string;
  type: 'percentage' | 'fixed' | 'freeship';
  value: number;
}

const CheckoutPage: React.FC = () => {
  // State management
  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
  });

  const [paymentInfo, setPaymentInfo] = useState<PaymentInfo>({
    method: 'card',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });

  const [promoCode, setPromoCode] = useState<string>('');
  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Sample order items
  const orderItems: OrderItem[] = [
    {
      id: '1',
      name: 'Wireless Headphones',
      description: 'Premium Quality',
      price: 159.99,
      quantity: 1,
    },
    {
      id: '2',
      name: 'Phone Case',
      description: 'Clear Protection',
      price: 19.99,
      quantity: 2,
    },
    {
      id: '3',
      name: 'USB Cable',
      description: 'Fast Charging',
      price: 24.99,
      quantity: 1,
    },
  ];

  // Promo codes
  const promoCodes: Record<string, PromoCode> = {
    SAVE10: { code: 'SAVE10', type: 'percentage', value: 0.10 },
    WELCOME: { code: 'WELCOME', type: 'percentage', value: 0.15 },
    FREESHIP: { code: 'FREESHIP', type: 'freeship', value: 9.99 },
  };

  // Calculate totals
  const subtotal = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.09; // 9% tax
  let shipping = 9.99;
  let discount = 0;

  if (appliedPromo) {
    if (appliedPromo.type === 'percentage') {
      discount = subtotal * appliedPromo.value;
    } else if (appliedPromo.type === 'freeship') {
      shipping = 0;
      discount = appliedPromo.value;
    } else if (appliedPromo.type === 'fixed') {
      discount = appliedPromo.value;
    }
  }

  const total = subtotal + shipping + tax - discount;

  // Handlers
  const handleShippingChange = (field: keyof ShippingInfo, value: string) => {
    setShippingInfo(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handlePaymentChange = (field: keyof PaymentInfo, value: string) => {
    let formattedValue = value;
    
    if (field === 'cardNumber') {
      formattedValue = value.replace(/\s/g, '').replace(/[^0-9]/gi, '').match(/.{1,4}/g)?.join(' ') || value;
    } else if (field === 'expiry') {
      formattedValue = value.replace(/\D/g, '');
      if (formattedValue.length >= 2) {
        formattedValue = formattedValue.substring(0, 2) + '/' + formattedValue.substring(2, 4);
      }
    } else if (field === 'cvv') {
      formattedValue = value.replace(/[^0-9]/g, '');
    }

    setPaymentInfo(prev => ({ ...prev, [field]: formattedValue }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const applyPromoCode = () => {
    const code = promoCode.toUpperCase();
    if (promoCodes[code]) {
      setAppliedPromo(promoCodes[code]);
      setPromoCode(code + ' ✓');
    } else if (code) {
      setErrors(prev => ({ ...prev, promoCode: 'Invalid promo code' }));
      setTimeout(() => {
        setErrors(prev => ({ ...prev, promoCode: '' }));
        setPromoCode('');
      }, 2000);
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Validate shipping info
    Object.entries(shippingInfo).forEach(([key, value]) => {
      if (!value.trim()) {
        newErrors[key] = 'This field is required';
      }
    });

    // Validate payment info
    if (paymentInfo.method === 'card') {
      if (!paymentInfo.cardNumber.replace(/\s/g, '') || paymentInfo.cardNumber.replace(/\s/g, '').length < 16) {
        newErrors.cardNumber = 'Valid card number is required';
      }
      if (!paymentInfo.expiry || paymentInfo.expiry.length < 5) {
        newErrors.expiry = 'Valid expiry date is required';
      }
      if (!paymentInfo.cvv || paymentInfo.cvv.length < 3) {
        newErrors.cvv = 'Valid CVV is required';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const processPayment = async () => {
    if (!validateForm()) return;

    setIsProcessing(true);
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert('Order placed successfully! You will receive a confirmation email shortly.');
    } catch (error) {
      alert('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen p-40">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="lg:col-span-2 rounded-lg p-8 shadow-sm border">
          <h1 className="text-3xl font-semibold mb-8 text-gray-900">
            Checkout
          </h1>

          {/* Contact Information */}
          <div className="mb-8 p-6 border rounded-lg">
            <h2 className="text-xl font-medium text-gray-900 mb-6">
              Contact Information
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={shippingInfo.email}
                  onChange={(e) => handleShippingChange('email', e.target.value)}
                  className={`w-full p-3 border rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="your@email.com"
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={shippingInfo.phone}
                  onChange={(e) => handleShippingChange('phone', e.target.value)}
                  className={`w-full p-3 border rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 ${
                    errors.phone ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="+1 (555) 123-4567"
                />
                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="mb-8 p-6 border rounded-lg">
            <h2 className="text-xl font-medium text-gray-900 mb-6">
              Shipping Address
            </h2>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  First Name
                </label>
                <input
                  type="text"
                  value={shippingInfo.firstName}
                  onChange={(e) => handleShippingChange('firstName', e.target.value)}
                  className={`w-full p-3 border rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 ${
                    errors.firstName ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="John"
                />
                {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Last Name
                </label>
                <input
                  type="text"
                  value={shippingInfo.lastName}
                  onChange={(e) => handleShippingChange('lastName', e.target.value)}
                  className={`w-full p-3 border rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 ${
                    errors.lastName ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Doe"
                />
                {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
              </div>
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Street Address
              </label>
              <input
                type="text"
                value={shippingInfo.address}
                onChange={(e) => handleShippingChange('address', e.target.value)}
                className={`w-full p-3 border rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 ${
                  errors.address ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="123 Main Street"
              />
              {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  City
                </label>
                <input
                  type="text"
                  value={shippingInfo.city}
                  onChange={(e) => handleShippingChange('city', e.target.value)}
                  className={`w-full p-3 border rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 ${
                    errors.city ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="New York"
                />
                {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  State
                </label>
                <select
                  value={shippingInfo.state}
                  onChange={(e) => handleShippingChange('state', e.target.value)}
                  className={`w-full p-3 border rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 ${
                    errors.state ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select State</option>
                  <option value="AL">Alabama</option>
                  <option value="CA">California</option>
                  <option value="FL">Florida</option>
                  <option value="NY">New York</option>
                  <option value="TX">Texas</option>
                </select>
                {errors.state && <p className="text-red-500 text-sm mt-1">{errors.state}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  ZIP Code
                </label>
                <input
                  type="text"
                  value={shippingInfo.zipCode}
                  onChange={(e) => handleShippingChange('zipCode', e.target.value)}
                  className={`w-full p-3 border rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 ${
                    errors.zipCode ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="10001"
                />
                {errors.zipCode && <p className="text-red-500 text-sm mt-1">{errors.zipCode}</p>}
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="mb-8 p-6 border rounded-lg">
            <h2 className="text-xl font-medium text-gray-900 mb-6">
              Payment Method
            </h2>
            <div className="grid grid-cols-3 gap-4 mb-6">
              {(['card', 'paypal', 'apple'] as const).map((method) => (
                <div
                  key={method}
                  onClick={() => setPaymentInfo(prev => ({ ...prev, method }))}
                  className={`p-4 border rounded-lg cursor-pointer text-center transition-colors ${
                    paymentInfo.method === method
                      ? 'border-gray-900 bg-gray-100'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <div className="font-medium">
                    {method === 'card' && 'Credit Card'}
                    {method === 'paypal' && 'PayPal'}
                    {method === 'apple' && 'Apple Pay'}
                  </div>
                </div>
              ))}
            </div>

            {paymentInfo.method === 'card' && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Card Number
                  </label>
                  <input
                    type="text"
                    value={paymentInfo.cardNumber}
                    onChange={(e) => handlePaymentChange('cardNumber', e.target.value)}
                    className={`w-full p-3 border rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 ${
                      errors.cardNumber ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                  />
                  {errors.cardNumber && <p className="text-red-500 text-sm mt-1">{errors.cardNumber}</p>}
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      value={paymentInfo.expiry}
                      onChange={(e) => handlePaymentChange('expiry', e.target.value)}
                      className={`w-full p-3 border rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 ${
                        errors.expiry ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="MM/YY"
                      maxLength={5}
                    />
                    {errors.expiry && <p className="text-red-500 text-sm mt-1">{errors.expiry}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      CVV
                    </label>
                    <input
                      type="text"
                      value={paymentInfo.cvv}
                      onChange={(e) => handlePaymentChange('cvv', e.target.value)}
                      className={`w-full p-3 border rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 ${
                        errors.cvv ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="123"
                      maxLength={4}
                    />
                    {errors.cvv && <p className="text-red-500 text-sm mt-1">{errors.cvv}</p>}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-lg p-8 shadow-sm border h-fit">
          <h2 className="text-xl font-medium text-gray-900 mb-6">Order Summary</h2>
          
          <div className="space-y-4 mb-6">
            {orderItems.map((item) => (
              <div key={item.id} className="flex justify-between items-center pb-4 border-b border-gray-200">
                <div>
                  <h4 className="font-medium text-gray-900">{item.name}</h4>
                  <p className="text-gray-600 text-sm">{item.description} • Qty: {item.quantity}</p>
                </div>
                <div className="font-medium text-gray-900">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          {/* Promo Code */}
          <div className="flex gap-3 mb-6">
            <input
              type="text"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              className={`flex-1 p-3 border rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 ${
                errors.promoCode ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Promo code"
            />
            <button
              onClick={applyPromoCode}
              className="px-6 py-3 bg-gray-900 text-white rounded-md font-medium hover:bg-gray-800 transition-colors"
            >
              Apply
            </button>
          </div>
          {errors.promoCode && <p className="text-red-500 text-sm mb-4">{errors.promoCode}</p>}

          {/* Order Totals */}
          <div className="space-y-3 mb-6">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping:</span>
              <span>${shipping.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax:</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Discount:</span>
                <span>-${discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-lg font-semibold pt-3 border-t border-gray-300">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          {/* Checkout Button */}
          <button
            onClick={processPayment}
            disabled={isProcessing}
            className="w-full py-4 bg-gray-900 text-white rounded-md font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isProcessing ? 'Processing...' : 'Complete Order'}
          </button>

          {/* Security Info */}
          <div className="flex items-center justify-center mt-4 text-gray-600 text-sm">
            <span className="mr-2">🔒</span>
            Secure 256-bit SSL encryption
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;