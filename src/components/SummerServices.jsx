import React, { useState, useRef, useEffect } from "react";
import { Zap, Wallet, Users, ChevronLeft, ChevronRight, Shield, Star } from "lucide-react";

function SummerServices() {
  const [scrollPosition, setScrollPosition] = useState(0);
  const scrollContainerRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const products = [
    {
      name: "OCSA HOME APPLIANCES",
      description: "India's best home appliances service provider",
      users: Math.floor(Math.random() * 200000) + 500000,
      icon: <Zap className="w-12 h-12 text-white" />,
      color: "from-red-500 to-red-600",
      highlight: "Trusted by millions"
    },
    {
      name: "OCSA PAY",
      description: "Digital wallet for seamless payments",
      users: Math.floor(Math.random() * 100000) + 300000,
      icon: <Wallet className="w-12 h-12 text-white" />,
      color: "from-red-400 to-red-500",
      highlight: "Fast & Secure"
    },
    {
      name: "OCSA PARTNER",
      description: "Platform for mechanics and service providers",
      users: Math.floor(Math.random() * 50000) + 100000,
      icon: <Users className="w-12 h-12 text-white" />,
      color: "from-red-600 to-red-700",
      highlight: "Join our network"
    },
    {
      name: "OCSA PROTECT",
      description: "Extended warranty for all your appliances",
      users: Math.floor(Math.random() * 80000) + 200000,
      icon: <Shield className="w-12 h-12 text-white" />,
      color: "from-red-500 to-red-600",
      highlight: "Peace of mind"
    }
  ];

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  // Check scroll position to show/hide arrows
  const checkScrollPosition = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setScrollPosition(scrollLeft);
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', checkScrollPosition);
      // Initial check
      checkScrollPosition();
      
      return () => {
        scrollContainer.removeEventListener('scroll', checkScrollPosition);
      };
    }
  }, []);

  return (
    <div className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">Our Products</h2>
            <p className="text-gray-600 mt-2">Discover our range of services designed for your convenience</p>
          </div>
          <div className="flex space-x-2">
            <button 
              className={`p-2 rounded-full ${showLeftArrow ? 'bg-white shadow-md hover:bg-gray-100 text-red-600' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
              onClick={scrollLeft}
              disabled={!showLeftArrow}
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              className={`p-2 rounded-full ${showRightArrow ? 'bg-white shadow-md hover:bg-gray-100 text-red-600' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
              onClick={scrollRight}
              disabled={!showRightArrow}
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
        
        <div className="relative">
          <div 
            ref={scrollContainerRef}
            className="flex overflow-x-auto scrollbar-hide snap-x snap-mandatory gap-6 py-6 px-1"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {products.map((product, index) => (
              <div 
                key={index} 
                className="flex-none snap-start"
                style={{ width: '320px' }}
              >
                <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 h-full border border-gray-100">
                  <div className={`bg-gradient-to-r ${product.color} p-8`}>
                    <div className="flex justify-between items-start">
                      <div className="bg-white/20 p-3 rounded-lg backdrop-blur-sm">
                        {product.icon}
                      </div>
                      <span className="bg-white/30 text-white text-xs font-medium px-3 py-1 rounded-full backdrop-blur-sm">
                        {product.highlight}
                      </span>
                    </div>
                  </div>
                  <div className="bg-white p-6">
                    <h3 className="font-bold text-xl mb-2">{product.name}</h3>
                    <p className="text-gray-600 mb-4">{product.description}</p>
                    <div className="flex justify-between items-center">
                      <div className="text-red-600 font-bold">
                        {product.users.toLocaleString()}+ Users
                      </div>
                      <button className="flex items-center justify-center text-red-600 hover:text-red-700 font-medium text-sm">
                        Explore
                        <ChevronRight size={16} className="ml-1" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-12">
          <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-xl overflow-hidden shadow-lg">
            <div className="p-8 md:p-12 relative">
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="mb-6 md:mb-0">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">OCSA Premium Membership</h3>
                  <p className="text-white/80 mb-6 max-w-md">Get priority service, exclusive discounts, and special benefits with our premium membership plan.</p>
                  <div className="flex items-center space-x-4">
                    <button className="bg-white text-red-600 font-bold py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors shadow-md">
                      Join Now
                    </button>
                    <button className="bg-white/20 text-white font-medium py-3 px-6 rounded-lg hover:bg-white/30 transition-colors backdrop-blur-sm">
                      Learn More
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  <div className="bg-white/20 p-6 rounded-full backdrop-blur-sm">
                    <Star className="w-16 h-16 text-white" fill="white" />
                  </div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4 mt-8">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 text-white flex items-center">
                  <Shield size={16} className="mr-2" /> Priority Service
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 text-white flex items-center">
                  <Zap size={16} className="mr-2" /> 24/7 Support
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 text-white flex items-center">
                  <Wallet size={16} className="mr-2" /> Exclusive Discounts
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SummerServices;