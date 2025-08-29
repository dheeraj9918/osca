import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
// Import actions from your cart slice
import { removeFromCart, updateQuantity, clearCart } from '../redux/slice/cartSlice';
import { ArrowLeft } from 'lucide-react';

const CartPage = () => {
  // Connect to Redux store using your state structure
  const cartItems = useSelector((state) => state.cart.cartItems);
  const totalPrice = useSelector((state) => state.cart.totalPrice);
  const dispatch = useDispatch();

  // Calculate tax and totals
  const subtotal = totalPrice;
  const gst = subtotal * 0.18; // 18% GST
  const total = subtotal + gst;

  // These functions now dispatch your Redux actions
  const handleUpdateQuantity = (id, newQuantity) => {
    if (newQuantity >= 1) {
      dispatch(updateQuantity({ id, quantity: newQuantity }));
    }
  };

  const handleRemoveItem = (id) => {
    dispatch(removeFromCart(id));
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-red-700 text-white py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center">
            <button className="mr-2">
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-2xl font-bold">Your Cart</h1>
              <p className="text-sm">OCSA - India's Best Home Appliances Service Provider</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-xl font-bold mb-4">Shopping Cart ({cartItems.length} items)</h2>
              
              {cartItems.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-500 mb-4">Your cart is empty</p>
                  <button className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700">
                    Browse Services
                  </button>
                </div>
              ) : (
                <div>
                  {/* Cart items */}
                  <div className="divide-y">
                    {cartItems.map((item) => (
                      <div key={item.id} className="py-4 flex flex-col sm:flex-row">
                        <div className="flex-shrink-0 mb-4 sm:mb-0">
                          <div className="w-20 h-20 bg-gray-200 rounded flex items-center justify-center">
                            {item.image ? (
                              <img 
                                src={item.image} 
                                alt={item.name} 
                                className="w-20 h-20 object-cover rounded"
                              />
                            ) : (
                              <span className="text-gray-400">No image</span>
                            )}
                          </div>
                        </div>
                        <div className="sm:ml-4 flex-grow">
                          <div className="flex flex-col sm:flex-row sm:justify-between">
                            <div>
                              <h3 className="font-medium">{item.name}</h3>
                              {item.description && (
                                <p className="text-sm text-gray-500">{item.description}</p>
                              )}
                              <p className="text-red-600 font-medium mt-1">₹{item.price.toLocaleString()}</p>
                            </div>
                            <div className="mt-4 sm:mt-0">
                              <div className="flex items-center">
                                <button 
                                  onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                                  className="w-8 h-8 border border-gray-300 rounded-l flex items-center justify-center hover:bg-gray-100"
                                >
                                  -
                                </button>
                                <input 
                                  type="number" 
                                  min="1" 
                                  value={item.quantity} 
                                  onChange={(e) => handleUpdateQuantity(item.id, parseInt(e.target.value) || 1)}
                                  className="w-12 h-8 border-t border-b border-gray-300 text-center"
                                />
                                <button 
                                  onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                                  className="w-8 h-8 border border-gray-300 rounded-r flex items-center justify-center hover:bg-gray-100"
                                >
                                  +
                                </button>
                              </div>
                              <button 
                                onClick={() => handleRemoveItem(item.id)}
                                className="text-red-500 text-sm mt-2 hover:underline"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 border-t pt-4 flex justify-between">
                    <button className="text-red-600 hover:underline">
                      Continue Shopping
                    </button>
                    <button 
                      onClick={() => dispatch(clearCart())}
                      className="text-red-500 hover:underline"
                    >
                      Clear Cart
                    </button>
                  </div>
                </div>
              )}
            </div>
            
            {/* Additional Services */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold mb-4">Additional Services</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-gray-200 rounded p-4 flex items-start">
                  <input type="checkbox" className="mt-1 mr-3" />
                  <div>
                    <h3 className="font-medium">Extended Warranty</h3>
                    <p className="text-sm text-gray-500">6 months additional warranty for all services</p>
                    <p className="text-red-600 font-medium">₹299</p>
                  </div>
                </div>
                <div className="border border-gray-200 rounded p-4 flex items-start">
                  <input type="checkbox" className="mt-1 mr-3" />
                  <div>
                    <h3 className="font-medium">Priority Service</h3>
                    <p className="text-sm text-gray-500">Get your service scheduled within 24 hours</p>
                    <p className="text-red-600 font-medium">₹199</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
              <h2 className="text-xl font-bold mb-4">Order Summary</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">GST (18%)</span>
                  <span>₹{gst.toLocaleString(undefined, {maximumFractionDigits: 2})}</span>
                </div>
                <div className="border-t pt-3 mt-3">
                  <div className="flex justify-between font-bold">
                    <span>Total</span>
                    <span>₹{total.toLocaleString(undefined, {maximumFractionDigits: 2})}</span>
                  </div>
                </div>
              </div>
              
              {/* Promo Code */}
              <div className="mt-6">
                <label className="block text-gray-700 mb-2">Promo Code</label>
                <div className="flex">
                  <input 
                    type="text" 
                    className="flex-grow border border-gray-300 rounded-l p-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                    placeholder="Enter code"
                  />
                  <button className="bg-red-600 text-white px-4 py-2 rounded-r hover:bg-red-700">
                    Apply
                  </button>
                </div>
              </div>
              
              {/* Payment Methods */}
              <div className="mt-6">
                <h3 className="font-bold mb-3">Payment Method</h3>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <input type="radio" name="payment" id="ocsa-pay" defaultChecked className="mr-2" />
                    <label htmlFor="ocsa-pay">OCSA Pay (Wallet)</label>
                  </div>
                  <div className="flex items-center">
                    <input type="radio" name="payment" id="upi" className="mr-2" />
                    <label htmlFor="upi">UPI</label>
                  </div>
                  <div className="flex items-center">
                    <input type="radio" name="payment" id="card" className="mr-2" />
                    <label htmlFor="card">Credit/Debit Card</label>
                  </div>
                  <div className="flex items-center">
                    <input type="radio" name="payment" id="cod" className="mr-2" />
                    <label htmlFor="cod">Cash on Delivery</label>
                  </div>
                </div>
              </div>
              
              {/* Checkout Button */}
              <button className="w-full bg-red-600 text-white py-3 rounded-lg font-medium mt-6 hover:bg-red-700">
                Proceed to Checkout
              </button>
              
              <p className="text-xs text-gray-500 text-center mt-4">
                By placing your order, you agree to OCSA's terms and conditions
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;