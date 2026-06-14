import React, { useState } from 'react';
import { Product } from '../types';
import { ShoppingBag, Trash2, ArrowLeft, ShieldCheck, Tag, CreditCard, Sparkles, Truck, Leaf } from 'lucide-react';

interface CheckoutViewProps {
  cart: Product[];
  onRemoveFromCart: (id: string) => void;
  onClearCart: () => void;
  onGoBack: () => void;
}

export default function CheckoutView({
  cart,
  onRemoveFromCart,
  onClearCart,
  onGoBack
}: CheckoutViewProps) {
  // Coupon state
  const [coupon, setCoupon] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0); // overall percentage
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');

  // Payment channel state
  const [paymentMethod, setPaymentMethod] = useState<'online' | 'cod'>('online');

  // Customer shipping info
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);

  // Apply Coupon Code
  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (coupon.trim().toUpperCase() === 'FIRSTBUY') {
      setAppliedDiscount(15);
      setCouponSuccess('Coupon FIRSTBUY applied successfully! 15% discount registered.');
      setCouponError('');
    } else {
      setCouponError('Invalid coupon code. Try code "FIRSTBUY".');
      setCouponSuccess('');
    }
  };

  // Calculations
  const couponDiscountAmount = Math.round(subtotal * (appliedDiscount / 100));
  const onlineDiscountPercent = paymentMethod === 'online' ? 5 : 0;
  const onlineDiscountAmount = Math.round((subtotal - couponDiscountAmount) * (onlineDiscountPercent / 100));
  
  const shippingCharge = subtotal > 0 && subtotal < 1000 ? 99 : 0; // free shipping above 1000
  const finalTotal = subtotal - couponDiscountAmount - onlineDiscountAmount + shippingCharge;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Quick validation
    const errors: Record<string, string> = {};
    if (!name.trim()) errors.name = 'Full Name is required';
    if (!phone.trim()) {
      errors.phone = 'Phone Number is required';
    } else if (!/^[0-9+-\s]{10,14}$/.test(phone.trim())) {
      errors.phone = 'Please enter a valid phone number';
    }
    if (!address.trim()) errors.address = 'Detailed shipping address is required';
    if (!pincode.trim()) {
      errors.pincode = 'Pincode is required';
    } else if (!/^\d{6}$/.test(pincode.trim())) {
      errors.pincode = 'Pincode must be exactly 6 digits';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    // Place order successfully
    const randId = `AYUR-ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(randId);
    setOrderPlaced(true);
    onClearCart();
  };

  if (orderPlaced) {
    return (
      <div id="checkout-order-success-view" className="max-w-xl mx-auto px-4 py-20 text-center animate-fade-in">
        <div className="w-20 h-20 bg-[#2E5A44]/10 text-[#2E5A44] rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce-subtle">
          <Sparkles className="h-10 w-10" />
        </div>
        <h2 className="font-serif text-3xl font-bold text-[#1E3B2C] mb-3">Order Placed Successfully!</h2>
        <p className="text-sm text-gray-600 mb-6 max-w-md mx-auto">
          Pranams! Your sacred botanical remedies have been reserved. Our Vaidyas are preparing the fresh formulations carefully.
        </p>

        <div className="bg-[#F6F4EB] border border-[#E9E4D4] rounded-2xl p-6 mb-8 text-left max-w-md mx-auto shadow-xs font-mono text-xs text-[#2E3C32] space-y-2">
          <div className="flex justify-between border-b border-[#DDD7C5] pb-2 text-sm font-bold text-[#1E3B2C]">
            <span>Receipt Details</span>
            <span>Active Status</span>
          </div>
          <div className="flex justify-between pt-2">
            <span className="text-gray-500">Order ID:</span>
            <span className="font-bold text-gray-800">{orderId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Estimated Delivery:</span>
            <span className="font-bold text-[#2E5A44]">3 - 5 Days Business Days</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Delivery Contact:</span>
            <span className="font-bold text-gray-800">{phone}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Payment Status:</span>
            <span className="font-bold text-amber-800 uppercase text-[10px]">
              {paymentMethod === 'online' ? 'Online Paid (Auto Dispatched)' : 'Cash On Delivery'}
            </span>
          </div>
        </div>

        <button
          onClick={onGoBack}
          className="px-8 py-3.5 bg-[#2E5A44] text-white text-xs font-bold font-mono tracking-wider rounded-xl uppercase hover:bg-[#1E3B2C] transition-colors shadow-sm"
        >
          Return To Home Space
        </button>
      </div>
    );
  }

  return (
    <div id="checkout-view-container" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Navigation header */}
      <div className="flex items-center space-x-3 mb-10">
        <button 
          onClick={onGoBack} 
          className="p-2 bg-white border border-[#E4DDCE] rounded-lg text-gray-700 hover:text-[#2E5A44] hover:bg-[#FDFCF8] transition-colors shadow-2xs"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div>
          <span className="text-[10px] font-bold font-mono tracking-widest text-[#9A7D46] uppercase block">
            SECURE AYURVEDIC APOTHECARY SHOP
          </span>
          <h2 className="font-serif text-2xl font-bold text-[#1E3B2C]">
            Delivery & Apothecary Checkout
          </h2>
        </div>
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-20 bg-white border border-[#ECE5D4] rounded-3xl max-w-2xl mx-auto p-8 shadow-2xs">
          <ShoppingBag className="h-12 w-12 text-[#9A7D46]/40 mx-auto mb-4" />
          <h3 className="font-serif text-lg font-bold text-[#1E3B2C] mb-2">Your Apothecary Cart is Empty</h3>
          <p className="text-xs text-gray-500 max-w-sm mx-auto mb-6">
            Explore our curated, limited-batch collections under Skin, Hair, Weight, Daily Health, and Combos to begin your natural healing journey.
          </p>
          <button
            onClick={onGoBack}
            className="px-6 py-2.5 bg-[#2E5A44] text-white text-xs font-bold rounded-xl hover:bg-[#1E3B2C] transition-all font-mono uppercase"
          >
            Browse Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Form & Payment Options */}
          <div className="lg:col-span-7 bg-white border border-[#ECE5D4] rounded-3xl p-6 sm:p-8 shadow-2xs">
            <h3 className="font-serif text-lg font-bold text-[#1E3B2C] border-b border-[#ECE5D4] pb-3 mb-6">
              1. Delivery Information
            </h3>

            <form onSubmit={handlePlaceOrder} className="space-y-5">
              <div>
                <label className="block text-xs font-bold font-mono uppercase text-[#8A795D] mb-1.5">
                  Your Full Name
                </label>
                <input 
                  type="text"
                  placeholder="Rahul Mehta"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (formErrors.name) setFormErrors(prev => ({ ...prev, name: '' }));
                  }}
                  className="w-full px-4 py-3 text-xs bg-[#FCFAF5] border border-[#DCDBCC] rounded-xl focus:outline-hidden text-[#1E3B2C] font-semibold"
                />
                {formErrors.name && (
                  <p className="text-red-600 text-[10px] font-mono mt-1 font-bold">✕ {formErrors.name}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold font-mono uppercase text-[#8A795D] mb-1.5">
                    Mobile Contact Number (+91)
                  </label>
                  <input 
                    type="tel"
                    placeholder="8271890090"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (formErrors.phone) setFormErrors(prev => ({ ...prev, phone: '' }));
                    }}
                    className="w-full px-4 py-3 text-xs bg-[#FCFAF5] border border-[#DCDBCC] rounded-xl focus:outline-hidden text-[#1E3B2C] font-semibold"
                  />
                  {formErrors.phone && (
                    <p className="text-red-600 text-[10px] font-mono mt-1 font-bold">✕ {formErrors.phone}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold font-mono uppercase text-[#8A795D] mb-1.5">
                    Postal Pincode (6 digits)
                  </label>
                  <input 
                    type="text"
                    maxLength={6}
                    placeholder="560102"
                    value={pincode}
                    onChange={(e) => {
                      setPincode(e.target.value);
                      if (formErrors.pincode) setFormErrors(prev => ({ ...prev, pincode: '' }));
                    }}
                    className="w-full px-4 py-3 text-xs bg-[#FCFAF5] border border-[#DCDBCC] rounded-xl focus:outline-hidden text-[#1E3B2C] font-mono font-bold"
                  />
                  {formErrors.pincode && (
                    <p className="text-red-600 text-[10px] font-mono mt-1 font-bold">✕ {formErrors.pincode}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold font-mono uppercase text-[#8A795D] mb-1.5">
                  Detailed Delivery Address
                </label>
                <textarea 
                  rows={3}
                  placeholder="A-504, Prestige Lakeside Habitat, Varthur, Bengaluru"
                  value={address}
                  onChange={(e) => {
                    setAddress(e.target.value);
                    if (formErrors.address) setFormErrors(prev => ({ ...prev, address: '' }));
                  }}
                  className="w-full px-4 py-3 text-xs bg-[#FCFAF5] border border-[#DCDBCC] rounded-xl focus:outline-hidden text-[#1E3B2C] font-semibold"
                />
                {formErrors.address && (
                  <p className="text-red-600 text-[10px] font-mono mt-1 font-bold">✕ {formErrors.address}</p>
                )}
              </div>

              <div id="payment-method-selector" className="pt-4">
                <h4 className="font-serif text-sm font-bold text-[#1E3B2C] mb-3">
                  2. Select Payment Method
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Online option */}
                  <div 
                    onClick={() => setPaymentMethod('online')}
                    className={`border p-4 rounded-xl cursor-pointer flex items-start space-x-3 transition-colors ${
                      paymentMethod === 'online' 
                        ? 'border-[#2E5A44] bg-[#2E5A44]/5' 
                        : 'border-[#DCDBCC] hover:bg-[#FCFAF5]'
                    }`}
                  >
                    <input 
                      type="radio" 
                      name="paymentChannel" 
                      checked={paymentMethod === 'online'}
                      onChange={() => setPaymentMethod('online')}
                      className="mt-1 text-[#2E5A44]"
                    />
                    <div>
                      <div className="text-xs font-bold text-[#1E3B2C] flex items-center space-x-1.5">
                        <CreditCard className="h-3.5 w-3.5" />
                        <span>Online UPI / Card Payment</span>
                      </div>
                      <p className="text-[10px] text-gray-500 mt-1">
                        Get <span className="text-[#2E5A44] font-bold">Extra 5% Discount</span> automatically on choosing online prepaid checkout.
                      </p>
                    </div>
                  </div>

                  {/* COD option */}
                  <div 
                    onClick={() => setPaymentMethod('cod')}
                    className={`border p-4 rounded-xl cursor-pointer flex items-start space-x-3 transition-colors ${
                      paymentMethod === 'cod' 
                        ? 'border-[#9A7D46] bg-[#9A7D46]/5' 
                        : 'border-[#DCDBCC] hover:bg-[#FCFAF5]'
                    }`}
                  >
                    <input 
                      type="radio" 
                      name="paymentChannel" 
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="mt-1 text-[#9A7D46]"
                    />
                    <div>
                      <div className="text-xs font-bold text-[#1E3B2C] flex items-center space-x-1.5">
                        <Truck className="h-3.5 w-3.5" />
                        <span>Cash On Delivery (COD)</span>
                      </div>
                      <p className="text-[10px] text-gray-500 mt-1">
                        Pay in cash upon physical medical package arrival. Normal shipping terms.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-[#ECE5D4]">
                <button
                  type="submit"
                  className="w-full py-4 bg-[#2E5A44] hover:bg-[#1E3B2C] text-white text-xs font-bold font-mono tracking-wider rounded-xl uppercase transition-colors shadow-sm flex items-center justify-center space-x-2"
                >
                  <ShieldCheck className="h-4.5 w-4.5" />
                  <span>Place Your Sacred Order (₹{finalTotal})</span>
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Order Recaps, Cart details, Promotionals */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Cart summary list */}
            <div className="bg-white border border-[#ECE5D4] rounded-3xl p-6 shadow-2xs">
              <div className="flex items-center justify-between border-b border-[#ECE5D4] pb-3 mb-4">
                <h3 className="font-serif text-lg font-bold text-[#1E3B2C]">
                  Order Summary ({cart.length} item{cart.length > 1 ? 's' : ''})
                </h3>
                <button 
                  onClick={onGoBack} 
                  className="text-xs text-[#2E5A44] hover:underline font-semibold"
                >
                  Edit Cart
                </button>
              </div>

              {/* Items List */}
              <div className="max-h-72 overflow-y-auto space-y-4 pr-1">
                {cart.map((item, index) => (
                  <div key={`${item.id}-${index}`} className="flex items-center space-x-3.5 border-b border-[#FCFAF2] pb-3 last:border-0 last:pb-0">
                    <img 
                      referrerPolicy="no-referrer"
                      src={item.image} 
                      alt={item.title} 
                      className="w-12 h-12 object-cover rounded-lg border border-[#E9E4D4]"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-[#1E3B2C] truncate">{item.title}</h4>
                      <p className="text-[10px] text-gray-500 truncate">{item.shortDetail}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-xs font-bold text-[#2E5A44] block">₹{item.price}</span>
                      <button 
                        onClick={() => onRemoveFromCart(item.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors mt-0.5"
                        title="Remove formulation"
                      >
                        <Trash2 className="h-3 w-3 inline-block" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Coupon inputs */}
              <div className="mt-6 pt-6 border-t border-[#ECE5D4]">
                <form onSubmit={handleApplyCoupon} className="flex space-x-2">
                  <input 
                    type="text"
                    placeholder="Enter Coupon Code (FIRSTBUY)"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    className="flex-1 px-3 py-2 text-xs border border-[#DCDBCC] bg-[#FCFAF5] rounded-lg tracking-wider focus:outline-hidden font-mono uppercase font-bold"
                  />
                  <button 
                    type="submit"
                    className="px-4 py-2 bg-[#8A795D] hover:bg-[#2E5A44] text-white text-xs font-bold rounded-lg transition-colors font-mono"
                  >
                    Apply
                  </button>
                </form>
                {couponError && (
                  <p className="text-red-600 text-[10px] font-mono mt-1.5 font-bold">✕ {couponError}</p>
                )}
                {couponSuccess && (
                  <p className="text-[#2E5A44] text-[10px] font-mono mt-1.5 font-bold flex items-center space-x-1">
                    <Tag className="h-3 w-3 inline shrink-0" />
                    <span>✓ {couponSuccess}</span>
                  </p>
                )}
              </div>

              {/* Final calculation details */}
              <div className="mt-6 pt-6 border-t border-[#ECE5D4] space-y-3 font-mono text-xs">
                <div className="flex justify-between text-gray-600">
                  <span>Cart Subtotal:</span>
                  <span className="font-bold text-gray-800">₹{subtotal}</span>
                </div>

                {appliedDiscount > 0 && (
                  <div className="flex justify-between text-emerald-800 font-bold bg-emerald-50 px-2 py-1 rounded">
                    <span className="flex items-center space-x-1">
                      <Tag className="h-3 w-3" />
                      <span>Coupon (FIRSTBUY 15%):</span>
                    </span>
                    <span>-₹{couponDiscountAmount}</span>
                  </div>
                )}

                {paymentMethod === 'online' && (
                  <div className="flex justify-between text-[#2E5A44] font-bold bg-[#2E5A44]/5 px-2 py-1 rounded">
                    <span>Online Payment (5%):</span>
                    <span>-₹{onlineDiscountAmount}</span>
                  </div>
                )}

                <div className="flex justify-between text-gray-600">
                  <span>Shipping & Handling:</span>
                  <span className="font-bold">
                    {shippingCharge === 0 ? (
                      <span className="text-[#2E5A44] font-bold">FREE SHIPPING</span>
                    ) : (
                      `₹${shippingCharge}`
                    )}
                  </span>
                </div>

                <div className="border-t border-[#ECE5D4] pt-3 flex justify-between text-sm font-bold text-[#1E3B2C] font-serif">
                  <span>Grand Total:</span>
                  <span className="text-base text-[#2E5A44] font-bold">₹{finalTotal}</span>
                </div>
              </div>
            </div>

            {/* Quality badge card */}
            <div className="bg-[#2E5A44] text-white rounded-3xl p-6 shadow-2xs space-y-3">
              <div className="flex items-center space-x-3">
                <Leaf className="h-5 w-5 text-[#C5D59A]" />
                <h4 className="font-serif text-sm font-bold">Ayurveez Pure Earth Assurance</h4>
              </div>
              <p className="text-[11px] text-gray-200 leading-relaxed font-sans">
                Our raw herbs are hand-picked at optimum atmospheric planetary hours from pure, pesticide-free soils of Himalayan ranges and Nilgiri valleys. Formulations comply with ASTA requirements and are produced in ultra-limited batches to protect their natural Ojas (lifeforce integrity).
              </p>
            </div>
            
          </div>

        </div>
      )}

    </div>
  );
}
