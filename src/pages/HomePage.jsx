import React, { useState, useEffect } from "react";
import { Star } from "lucide-react";
import ApplianceSelector from "../components/HomePageComponent/AppliancesSelector";
import CuratedCustomServices from "../components/HomePageComponent/CuratedCustomServices";
import SummerServices from "../components/SummerServices";
import HowItWorks from "../components/HomePageComponent/HowItWorks";
import RatingsAndReviews from "../components/HomePageComponent/RatingsAndReviews";
import FAQSection from "../components/HomePageComponent/FAQSection";
import AppDownload from "../components/HomePageComponent/AppDownload";
import ImageCarousel from "../components/HomePageComponent/ImageCarousel";
import CustomLocationSelector from "../components/HomePageComponent/CustomLocationSelector";
import { Link } from "react-router";

export default function HomePage() {
  const [selectedLocation, setSelectedLocation] = useState(
    "Delhi"
  );
  // Stats with animation from OCSA
  const [stats, setStats] = useState([
    {
      label: "Happy Customers",
      value: 0,
      target: Math.floor(Math.random() * 5000) + 10000,
    },
    {
      label: "Services Completed",
      value: 0,
      target: Math.floor(Math.random() * 8000) + 15000,
    },
    {
      label: "Cities Covered",
      value: 0,
      target: Math.floor(Math.random() * 50) + 100,
    },
    {
      label: "Expert Technicians",
      value: 0,
      target: Math.floor(Math.random() * 1000) + 2000,
    },
  ]);

  // For the animated counter effect
  useEffect(() => {
    const interval = setInterval(() => {
      let allComplete = true;

      setStats((prevStats) =>
        prevStats.map((stat) => {
          if (stat.value < stat.target) {
            allComplete = false;
            return {
              ...stat,
              value: Math.min(
                stat.value + Math.ceil(stat.target / 100),
                stat.target
              ),
            };
          }
          return stat;
        })
      );

      if (allComplete) clearInterval(interval);
    }, 20);

    return () => clearInterval(interval);
  }, []);

  // Function to update the selected location
  const handleLocationChange = (location) => {
    setSelectedLocation(location);
  };

  return (
    <div className="font-sans text-gray-800">

      {/* Top Navigation */}
      <nav className="bg-white py-4 md:py-0 px-2 md:px-6 shadow-md">
        <div className="md:hidden container mx-auto flex flex-wrap justify-between items-center">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <h1 className="text-xl md:text-2xl font-bold">OCSA</h1>
          </div>

          {/* Navigation items - responsive */}
          <div className="flex md:hidden items-center space-x-2 md:space-x-4 text-sm md:text-base">
            {/* Display selected location */}
            <div className="flex items-center text-gray-700 max-w-[120px] md:max-w-xs overflow-hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 mr-1 text-red-600 flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span className="truncate">{selectedLocation}</span>
            </div>

          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <HeroSection locationValue={selectedLocation} onLocationChange={handleLocationChange} />
      {/* Service Categories */}
      <ServiceCategories />

      {/* Curated Custom Services */}
      <CuratedCustomServices />

      {/* Summer Services */}
      <SummerServices />

      {/* How GoMechanic Works */}
      <HowItWorks />

      {/* Ratings and Reviews */}
      <RatingsAndReviews />

      {/* FAQ Section */}
      <FAQSection />

      {/* App Download */}
      <AppDownload />

      {/* Why Choose GoMechanic */}
      <WhyChooseUs />

      {/* Price List */}
      <PriceList />

      {/* Footer would go here */}
    </div>
  );
}

function HeroSection({ locationValue, onLocationChange }) {
  return (
    <div className="bg-gradient-to-r from-red-600 to-red-800 text-white py-12 md:py-20">
      <div className="container mx-auto flex flex-col lg:flex-row">
        {/* TEXT SECTION - hidden on small screens */}
        <div className="lg:w-1/2 items-center p-6 hidden md:flex">
          <div>
            <h1 className="text-3xl md:text-5xl font-bold mb-4">
              INDIA'S BEST HOME APPLIANCES SERVICE PROVIDER
            </h1>
            <p className="text-xl mb-6">
              OCSA IS RECOGNIZED THE FASTEST GROWING STARTUP DIGITAL PLATFORM IN
              INDIA
            </p>
            <div className="text-lg mb-8">
              <p className="mb-2">OCSA - ON CALL SERVICE AGREEMENT</p>
              <p className="italic font-light">
                "APNA ENGINEER - MAKES LIFE EASIER"
              </p>
            </div>
            <div className="flex space-x-4">
              <button className="bg-white text-red-600 px-6 py-3 rounded-lg font-bold hover:bg-red-100 transition duration-300">
                Book A Service
              </button>
              <button className="border-2 border-white px-6 py-3 rounded-lg font-bold hover:bg-red-700 transition duration-300">
                Download App
              </button>
            </div>
          </div>
        </div>

        {/* CAROUSEL - always visible */}
        <div className="lg:w-1/2 md:hidden m-4 rounded-md">
          <ImageCarousel />
        </div>

        {/* QUOTE CARD - always visible */}
        <div className="lg:w-1/2 m-4">
          <QuoteCard locationValue={locationValue} onLocationChange={onLocationChange} />
        </div>
      </div>
    </div>
  );
}

function QuoteCard({ locationValue, onLocationChange }) {
  return (
    <div className="bg-white text-black p-6 rounded-lg shadow-lg max-w-md mx-auto">
      <h2 className="text-2xl md:text-3xl font-bold mb-2">
        Experience The Best Home Appliance Services
      </h2>
      <p className="text-lg mb-4">
        Get instant quotes for your home appliance service
      </p>

      <div className="space-y-4">
        <div className="relative">
          <CustomLocationSelector
            initialLocation={locationValue}
            onLocationSelect={onLocationChange}
          />
        </div>

        <div className="relative">
          <ApplianceSelector />
        </div>

        <input
          type="text"
          placeholder="ENTER MOBILE NUMBER"
          className="w-full p-3 border rounded-md"
        />

        <button className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-md font-medium transition-colors">
          CHECK PRICES FOR FREE
        </button>

        <div className="flex justify-between items-center pt-2">
          <div className="flex items-center">
            <Star fill="green" color="green" size={24} />
            <span className="text-xl font-bold ml-1">4.0</span>
            <span className="text-sm text-gray-500">/5</span>
          </div>
          <div className="text-right">
            <div className="font-bold text-xl">25 Lacs+</div>
            <div className="text-sm text-gray-500">Happy Customers</div>
          </div>
        </div>
        <div className="text-xs text-gray-500 text-center">
          Based on 150000+ Reviews
        </div>
      </div>
    </div>
  );
}

function ServiceCategories() {
  const homeAppliances = [
    { name: "AIR CONDITION", icon: "❄️" },
    { name: "WASHING MACHINE", icon: "🧼" },
    { name: "REFRIGERATOR", icon: "❄️" },
    { name: "LED TV", icon: "📺" },
    { name: "FAN", icon: "💨" },
    { name: "COOLER", icon: "❄️" },
    { name: "MICRO WAVE", icon: "🔥" },
    { name: "OVEN", icon: "🍳" },
    { name: "INVERTER", icon: "🔋" },
    { name: "BATTERY", icon: "🔋" },
  ];

  return (
    <div className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8">
          Home Appliance Services Available
        </h2>
        <p className="mb-8 text-gray-600">
          Get hassle-free and professional home appliance service, repair,
          maintenance and much more in your city.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {homeAppliances.map((appliance, index) => (
            <Link to={`${index}`}>
              <div
                key={index}
                className="bg-gray-100 p-6 rounded-lg text-center hover:shadow-md transition-shadow"
              >
                <div className="text-3xl mb-2">{appliance.icon}</div>
                <div className="font-medium">{appliance.name}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function WhyChooseUs() {
  const services = [
    {
      title: "Professional Appliance Repairs",
      description:
        "Our expert technicians provide repair and maintenance services for all types of home appliances",
    },
    {
      title: "Fast & Reliable Service",
      description:
        "Book services in minutes and get expert technicians at your doorstep",
    },
    {
      title: "Free Accidental Insurance",
      description:
        "Enjoy coverage up to 2 lacs and free services for premium members",
    },
    {
      title: "Genuine Spare Parts",
      description:
        "We source parts directly from authorized dealers and provide warranty on all parts",
    },
  ];

  return (
    <div className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8">Why Choose OCSA?</h2>

        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
          <h3 className="text-xl font-bold mb-4">
            Comprehensive Home Appliance Servicing & Repairs
          </h3>

          <p className="mb-4">
            Modern life depends on functioning appliances. That's why OCSA is
            here—not just to fix problems, but to ensure your appliances run as
            efficiently as possible.
          </p>

          <p className="mb-6">
            From refrigerators to washing machines, air conditioners to ovens,
            we service all your home appliances with expert care and precision.
          </p>

          <h4 className="text-lg font-bold mb-4">Our Services Include:</h4>

          <ul className="space-y-4">
            {services.map((service, index) => (
              <li key={index} className="ml-6">
                <div className="flex">
                  <span className="font-bold mr-2">•</span>
                  <div>
                    <h5 className="font-bold">{service.title}</h5>
                    <p className="text-gray-600">{service.description}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function PriceList() {
  const prices = [
    { service: "AC Service", price: "599", savings: "25%" },
    { service: "Refrigerator Repair", price: "499", savings: "20%" },
    { service: "Washing Machine Repair", price: "599", savings: "30%" },
  ];

  return (
    <div className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8">
          Home Appliance Services Price List 2025
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-4 text-left">Services Type</th>
                <th className="border p-4 text-left">Price Starts From (₹)</th>
                <th className="border p-4 text-left">Savings</th>
              </tr>
            </thead>
            <tbody>
              {prices.map((item, index) => (
                <tr key={index}>
                  <td className="border p-4">{item.service}</td>
                  <td className="border p-4">{item.price}</td>
                  <td className="border p-4">{item.savings}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm text-gray-500 mt-4">
          This data was last updated on 4/9/2025
        </p>

        <div className="text-center mt-6">
          <button className="text-gray-600 font-medium">SEE MORE</button>
        </div>
      </div>
    </div>
  );
}
