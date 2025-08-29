import React, { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router";

function CuratedCustomServices() {
  const [scrollPosition, setScrollPosition] = useState(0);
  const scrollContainerRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const services = [
    {
      name: "AIR CONDITIONER",
      image: "/api/placeholder/150/150",
      description: "Service & Repair",
      color: "bg-blue-50"
    },
    {
      name: "WASHING MACHINE",
      image: "/api/placeholder/150/150",
      description: "Installation & Repair",
      color: "bg-red-50",
      badge: "POPULAR"
    },
    {
      name: "REFRIGERATOR",
      image: "/api/placeholder/150/150",
      description: "Maintenance & Repair",
      color: "bg-green-50"
    },
    {
      name: "LED TV",
      image: "/api/placeholder/150/150",
      description: "Setup & Repair",
      color: "bg-purple-50",
      badge: "NEW"
    },
    {
      name: "FAN",
      image: "/api/placeholder/150/150",
      description: "Installation & Service",
      color: "bg-yellow-50",
      badge: "SALE"
    },
    {
      name: "MICROWAVE",
      image: "/api/placeholder/150/150",
      description: "Repair & Maintenance",
      color: "bg-indigo-50"
    },
    {
      name: "WATER PURIFIER",
      image: "/api/placeholder/150/150",
      description: "Service & Filter Change",
      color: "bg-cyan-50"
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
            <h2 className="text-3xl font-bold text-gray-800">Curated Custom Services</h2>
            <p className="text-gray-600 mt-2">Premium appliance services tailored to your needs</p>
          </div>
          <div className="flex space-x-2">
            <button
              className={`p-2 rounded-full ${showLeftArrow ? 'bg-white shadow-md hover:bg-gray-100' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
              onClick={scrollLeft}
              disabled={!showLeftArrow}
            >
              <ChevronLeft size={24} />
            </button>
            <button
              className={`p-2 rounded-full ${showRightArrow ? 'bg-white shadow-md hover:bg-gray-100' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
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
            {services.map((service, index) => (
              <Link to={`/${index}`}>
                <div
                  key={index}
                  className="flex-none snap-start"
                  style={{ width: '240px' }}
                >
                  <div className={`rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow border border-gray-100 h-full ${service.color}`}>
                    <div className="relative p-4">
                      <div className={`rounded-full w-32 h-32 mx-auto flex items-center justify-center bg-white shadow-inner`}>
                        <img src={service.image} alt={service.name} className="w-20 h-20 object-contain" />
                      </div>
                      {service.badge && (
                        <span className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                          {service.badge}
                        </span>
                      )}
                    </div>
                    <div className="bg-white p-4">
                      <h3 className="font-bold text-center">{service.name}</h3>
                      <p className="text-gray-500 text-sm text-center">{service.description}</p>
                      <button className="mt-3 w-full py-2 bg-transparent border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors text-sm">
                        Book Service
                      </button>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CuratedCustomServices;