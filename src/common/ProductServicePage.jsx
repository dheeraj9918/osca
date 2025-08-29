import React, { useState } from 'react';
import { Menu, X, Star, Check, Home, Wind, ChevronRight } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart, removeFromCart, clearCart } from '../redux/slice/cartSlice'; // Adjust the import path as needed

// Dynamic data for the AC service page
const serviceData = {
  categories: [
    {
      id: 'super-saver',
      name: 'Super saver packages',
      icon: Wind,
    },
    {
      id: 'service',
      name: 'Service',
      icon: Home,
    },
    {
      id: 'repair',
      name: 'Repair & gas refill',
      icon: Home,
    },
    {
      id: 'installation',
      name: 'Installation/uninstallation',
      icon: Home,
    },
  ],
  
  packages: {
    'super-saver': [
      {
        id: 'foam-jet-2',
        highlight: 'Free gas checkup',
        title: '2X COOLING',
        subtitle: 'Service for window & split ACs',
        name: 'Foam-jet service (2 ACs)',
        rating: 4.81,
        reviews: '1M',
        price: 1098,
        originalPrice: 1190,
        duration: '1 hr 30 mins',
        pricePerAC: 549,
        acUnits: 2,
        features: [
          'Applicable for both window or split ACs',
          'Indoor unit deep cleaning with foam & jet spray'
        ],
        hasBanner: true
      },
      {
        id: 'foam-jet-3',
        name: 'Foam-jet service (3 ACs)',
        rating: 4.81,
        reviews: '1M',
        price: 1497,
        originalPrice: 1797,
        duration: '2 hrs 15 mins',
        pricePerAC: 499,
        acUnits: 3,
        hasBanner: false
      },
      {
        id: 'foam-jet-4',
        name: 'Foam-jet service (4 ACs)',
        rating: 4.81,
        reviews: '1M',
        price: 1996,
        originalPrice: 2396,
        duration: '3 hrs',
        pricePerAC: 499,
        acUnits: 4,
        hasBanner: false
      }
    ],
    'service': [
      {
        id: 'regular-service-1',
        name: 'Regular AC Service',
        rating: 4.75,
        reviews: '750K',
        price: 599,
        originalPrice: 699,
        duration: '45 mins',
        acUnits: 1,
        features: [
          'Basic cleaning of indoor unit',
          'Filter cleaning and sanitization'
        ],
        hasBanner: false
      },
      {
        id: 'deep-clean-1',
        name: 'Deep Cleaning Service',
        rating: 4.85,
        reviews: '500K',
        price: 899,
        originalPrice: 999,
        duration: '1 hr',
        acUnits: 1,
        features: [
          'Complete indoor unit cleaning',
          'Dust removal from all components',
          'Performance optimization'
        ],
        hasBanner: false
      }
    ],
    'repair': [
      {
        id: 'gas-refill',
        name: 'AC Gas Refill',
        rating: 4.79,
        reviews: '300K',
        price: 1499,
        originalPrice: 1699,
        duration: '1 hr',
        acUnits: 1,
        features: [
          'R22/R32/R410A gas refill',
          'Minor leak detection',
          'Performance testing'
        ],
        hasBanner: false
      },
      {
        id: 'repair-service',
        name: 'General Repair Service',
        rating: 4.82,
        reviews: '450K',
        price: 399,
        originalPrice: 499,
        duration: '45 mins',
        acUnits: 1,
        features: [
          'Diagnosis of AC issues',
          'Minor repairs included',
          'Parts charged separately if needed'
        ],
        hasBanner: false
      }
    ],
    'installation': [
      {
        id: 'ac-installation',
        name: 'AC Installation',
        rating: 4.80,
        reviews: '650K',
        price: 1599,
        originalPrice: 1799,
        duration: '1 hr 30 mins',
        acUnits: 1,
        features: [
          'Standard installation with brackets',
          'Performance testing',
          'Basic demonstration'
        ],
        hasBanner: false
      },
      {
        id: 'ac-uninstallation',
        name: 'AC Uninstallation',
        rating: 4.75,
        reviews: '350K',
        price: 799,
        originalPrice: 899,
        duration: '45 mins',
        acUnits: 1,
        features: [
          'Careful removal of unit',
          'Gas recovery if needed',
          'Proper disposal of waste'
        ],
        hasBanner: false
      }
    ]
  },
  
  promiseFeatures: [
    'Verified Professionals',
    'Hassle Free Booking',
    'Transparent Pricing'
  ]
};

const ACServicePage = () => {
  const dispatch = useDispatch();
  const { cartItems, totalQuantity, totalPrice } = useSelector((state) => state.cart);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('super-saver');
  
  const handleAddToCart = (service) => {
    dispatch(addToCart(service));
  };
  
  const handleRemoveFromCart = (itemId) => {
    dispatch(removeFromCart(itemId));
  };
  
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };
  
  // Get the packages for the currently selected category
  const currentPackages = serviceData.packages[selectedCategory] || [];
  
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header (non-sticky) */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex flex-col py-4">
            <h1 className="text-2xl md:text-3xl font-bold text-red-800">AC Service & Repair</h1>
            <div className="flex items-center mt-1">
              <div className="bg-red-600 rounded-full p-1 flex items-center justify-center">
                <Star size={14} className="text-white" />
              </div>
              <span className="ml-2 text-sm text-gray-700">4.80 (9.5M bookings)</span>
            </div>
            
            <button className="absolute right-4 top-1/2 transform -translate-y-1/2 md:hidden" onClick={toggleMobileMenu}>
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-20 bg-white pt-16">
          <div className="container mx-auto px-4 py-6">
            <div className="space-y-4">
              {serviceData.categories.map(category => (
                <button 
                  key={category.id}
                  className="flex items-center justify-between w-full p-3 border-b border-gray-200"
                  onClick={() => {
                    setSelectedCategory(category.id);
                    setMobileMenuOpen(false);
                  }}
                >
                  <span>{category.name}</span>
                  <ChevronRight size={16} />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      
      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Panel - Service Categories (made sticky) */}
          <div className="hidden md:block w-full lg:w-1/4">
            <div className="sticky top-6 bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-medium text-gray-800 mb-4">Select a service</h3>
              <div className="border-t border-gray-100 mb-4"></div>
              
              <div className="space-y-3">
                {serviceData.categories.map(category => {
                  const isActive = selectedCategory === category.id;
                  const IconComponent = category.icon;
                  
                  return (
                    <button 
                      key={category.id}
                      className={`w-full flex items-center p-3 rounded-lg transition-all ${isActive ? 'bg-red-50 text-red-700 font-medium' : 'hover:bg-gray-50'}`}
                      onClick={() => setSelectedCategory(category.id)}
                    >
                      <div className={`p-2 rounded-lg mr-3 ${isActive ? 'bg-red-100' : 'bg-gray-100'}`}>
                        <IconComponent size={16} className={isActive ? 'text-red-600' : 'text-gray-600'} />
                      </div>
                      <span>{category.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
          
          {/* Middle Panel - Packages (fully scrollable) */}
          <div className="w-full lg:w-2/4">
            {/* Category header (not sticky) */}
            <div className="pb-4">
              <h2 className="text-xl md:text-2xl font-bold mb-6">
                {serviceData.categories.find(cat => cat.id === selectedCategory)?.name || 'Services'}
              </h2>
              
              {/* Category pills for mobile */}
              <div className="md:hidden overflow-x-auto pb-4 mb-4 flex gap-3">
                {serviceData.categories.map(category => (
                  <button 
                    key={category.id}
                    className={`whitespace-nowrap px-4 py-2 rounded-full ${selectedCategory === category.id ? 'bg-red-600 text-white' : 'bg-gray-100'}`}
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Packages */}
            {currentPackages.map((pkg, index) => (
              <div key={pkg.id} className="bg-white rounded-xl shadow-sm mb-6 overflow-hidden">
                {pkg.hasBanner && (
                  <div className="relative bg-red-50 p-4 md:p-6">
                    <div className="md:flex gap-4">
                      <div className="md:w-1/2">
                        {pkg.highlight && (
                          <span className="inline-block bg-green-600 text-white px-3 py-1 rounded-full text-sm mb-4">
                            {pkg.highlight}
                          </span>
                        )}
                        <h3 className="text-red-600 font-bold text-3xl">{pkg.title}</h3>
                        <p className="text-gray-700 mt-2">{pkg.subtitle}</p>
                      </div>
                      <div className="mt-4 md:mt-0 md:w-1/2 flex items-center justify-center">
                        <div className="bg-red-600 text-white p-6 rounded-full">
                          <Wind size={48} />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                <div className="p-4 md:p-6">
                  <div className="flex flex-col md:flex-row justify-between md:items-center">
                    <div>
                      <h3 className="text-lg font-semibold">{pkg.name}</h3>
                      <div className="flex items-center mt-1">
                        <div className="bg-red-600 rounded-full p-1 flex items-center justify-center">
                          <Star size={12} className="text-white" />
                        </div>
                        <span className="ml-2 text-sm text-gray-600">{pkg.rating} ({pkg.reviews} reviews)</span>
                      </div>
                    </div>
                    
                    {pkg.acUnits > 1 && !pkg.hasBanner && (
                      <div className="bg-red-50 p-4 text-center rounded-lg mt-4 md:mt-0">
                        <span className="text-2xl font-bold text-red-700">{pkg.acUnits}</span>
                        <div className="text-sm text-red-700">AC UNITS</div>
                      </div>
                    )}
                  </div>
                  
                  <div className="mt-4">
                    <div className="flex items-center">
                      <span className="text-lg font-bold">₹{pkg.price}</span>
                      <span className="text-gray-500 line-through ml-2">₹{pkg.originalPrice}</span>
                      <span className="ml-4 text-gray-600">• {pkg.duration}</span>
                    </div>
                    {pkg.pricePerAC && (
                      <div className="text-green-600 mt-1">
                        <span>₹{pkg.pricePerAC} per AC</span>
                      </div>
                    )}
                  </div>
                  
                  {pkg.features && pkg.features.length > 0 && (
                    <div className="mt-6">
                      <ul className="space-y-2">
                        {pkg.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start text-sm text-gray-600">
                            <Check size={16} className="text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  <div className={`${pkg.features ? 'mt-6' : 'mt-6'} ${!pkg.hasBanner ? 'flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4' : ''}`}>
                    {!pkg.hasBanner && (
                      <button className="text-red-600 font-medium flex items-center">
                        View details <ChevronRight size={16} className="ml-1" />
                      </button>
                    )}
                    <button 
                      onClick={() => handleAddToCart({
                        id: pkg.id, 
                        name: pkg.name, 
                        price: pkg.price
                      })}
                      className={`w-full ${!pkg.hasBanner ? 'sm:w-auto' : ''} bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition-colors`}
                    >
                      Add to cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
            
            {currentPackages.length === 0 && (
              <div className="bg-white rounded-xl shadow-sm p-8 text-center">
                <p className="text-gray-500">No packages available in this category</p>
              </div>
            )}
          </div>
          
          {/* Right Panel - Cart & Info (made sticky) */}
          <div className="w-full lg:w-1/4 mt-6 lg:mt-0">
            <div className="sticky top-6">
              {/* Cart */}
              <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                <h3 className="font-semibold mb-4">Your Cart ({totalQuantity} items)</h3>
                
                {cartItems.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-6">
                    <p className="text-center text-gray-500">No items in your cart</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex justify-between items-center pb-2 border-b border-gray-100">
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-gray-600">₹{item.price} × {item.quantity}</p>
                        </div>
                        <button 
                          className="text-red-500"
                          onClick={() => handleRemoveFromCart(item.id)}
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                    
                    <div className="pt-2">
                      <div className="flex justify-between font-medium">
                        <span>Total</span>
                        <span>₹{totalPrice}</span>
                      </div>
                      
                      <button className="w-full bg-red-600 hover:bg-red-700 text-white mt-4 py-3 rounded-lg font-medium transition-colors">
                        Proceed to Checkout
                      </button>
                      
                      {cartItems.length > 0 && (
                        <button 
                          onClick={() => dispatch(clearCart())}
                          className="w-full border border-red-600 text-red-600 hover:bg-red-50 mt-2 py-2 rounded-lg font-medium transition-colors"
                        >
                          Clear Cart
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
              
              {/* Membership */}
              <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                <div className="flex items-center">
                  <div className="bg-red-600 rounded-full p-2 mr-3 flex-shrink-0">
                    <Star size={16} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Save 10% on every order</h3>
                    <p className="text-red-600">Get Plus now</p>
                  </div>
                </div>
              </div>
              
              {/* Promise */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold mb-4">UC Promise</h3>
                <div className="space-y-3">
                  {serviceData.promiseFeatures.map((feature, idx) => (
                    <div key={idx} className="flex items-center">
                      <Check size={16} className="text-red-600 mr-2 flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                
                <div className="flex justify-end mt-6">
                  <div className="h-16 w-16 rounded-full bg-red-100 flex items-center justify-center">
                    <span className="text-red-600 font-medium text-xs text-center">QUALITY<br/>ASSURED</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ACServicePage;