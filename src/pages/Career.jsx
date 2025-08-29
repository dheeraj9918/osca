import React from "react";
import { Link } from "react-router";

const Career = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-red-700 to-red-800 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <h1 className="text-4xl font-bold mb-4">OCSA PRIVATE LIMITED</h1>
              <p className="text-xl mb-4">
                INDIA'S BEST HOME APPLIANCES SERVICE PROVIDER
              </p>
              <p className="mb-6">
                OCSA IS RECOGNIZED AS THE FASTEST GROWING STARTUP DIGITAL
                PLATFORM IN INDIA
              </p>
              <div className="flex space-x-4">
                <button className="bg-white text-red-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                  Join Us
                </button>
                <button className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-red-600 transition">
                  Our Services
                </button>
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <div className="bg-white text-gray-800 rounded-lg shadow-lg p-6 w-full max-w-md">
                <h2 className="text-2xl font-bold text-center mb-4">
                  APNA ENGINEER-OCSA
                </h2>
                <p className="text-center mb-6 font-medium">
                  Save ur money save ur time
                </p>
                <div className="mb-4 p-4 bg-red-50 rounded-lg">
                  <p className="text-center font-semibold">OCSA STANDS FOR</p>
                  <ul className="mt-2 space-y-1">
                    <li className="flex items-center">
                      <span className="w-8 font-bold">O</span> ON
                    </li>
                    <li className="flex items-center">
                      <span className="w-8 font-bold">C</span> CALL
                    </li>
                    <li className="flex items-center">
                      <span className="w-8 font-bold">S</span> SERVICE
                    </li>
                    <li className="flex items-center">
                      <span className="w-8 font-bold">A</span> AGREEMENT
                    </li>
                  </ul>
                </div>
                <div className="text-center italic">
                  "LET'S CHANGE THE WORLD TOGETHER WITH APNA ENGINEER-OCSA"
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1440 100"
            fill="#f9fafb"
          >
            <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,100L1360,100C1280,100,1120,100,960,100C800,100,640,100,480,100C320,100,160,100,80,100L0,100Z"></path>
          </svg>
        </div>
      </div>

      {/* Services Section */}
      <div className="py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Our Services
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Service Card 1 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="bg-red-600 p-4 text-white">
                <h3 className="text-xl font-bold">Home Appliances</h3>
              </div>
              <div className="p-4">
                <ul className="space-y-2">
                  <li>Air Condition</li>
                  <li>Washing Machine</li>
                  <li>Refrigerator</li>
                  <li>LED TV</li>
                  <li>Microwave Oven</li>
                </ul>
                <div className="mt-4 text-center">
                  <button className="text-red-600 font-medium hover:underline">
                    View All
                  </button>
                </div>
              </div>
            </div>

            {/* Service Card 2 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="bg-red-600 p-4 text-white">
                <h3 className="text-xl font-bold">OCSA Products</h3>
              </div>
              <div className="p-4">
                <ul className="space-y-2">
                  <li>OCSA Best Home Appliances</li>
                  <li>OCSA Pay (Wallet)</li>
                  <li>OCSA Partner (Mechanic)</li>
                  <li>OCSA Shop Keeper (Shopping)</li>
                </ul>
                <div className="mt-4 text-center">
                  <button className="text-red-600 font-medium hover:underline">
                    Learn More
                  </button>
                </div>
              </div>
            </div>

            {/* Service Card 3 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="bg-red-600 p-4 text-white">
                <h3 className="text-xl font-bold">Professional Services</h3>
              </div>
              <div className="p-4">
                <ul className="space-y-2">
                  <li>Tour Package</li>
                  <li>Account & GST Return</li>
                  <li>Website & Digital Marketing</li>
                  <li>Events & Photography</li>
                  <li>Consultant & Advertise</li>
                </ul>
                <div className="mt-4 text-center">
                  <button className="text-red-600 font-medium hover:underline">
                    Explore
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Career Section */}
      <div className="py-12 px-4 bg-gray-100">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Career Opportunities
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-red-600 mb-4">
                Office Staff Registration
              </h3>
              <p className="mb-4">
                Join our growing team and be part of India's fastest growing
                digital platform for home appliance services.
              </p>
              <ul className="list-disc pl-5 mb-6">
                <li>Field Staff Positions</li>
                <li>Office Staff Openings</li>
                <li>Administrative Roles</li>
                <li>Customer Support Team</li>
              </ul>
              <Link to={"/register"}>
                <button className="w-full bg-red-600 text-white py-3 rounded-lg font-medium hover:bg-red-700 transition">
                  Apply Now
                </button>
              </Link>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-red-600 mb-4">
                Technical Staff Registration
              </h3>
              <p className="mb-4">
                Are you a skilled technician? Register with us to become part of
                our network of service providers.
              </p>
              <ul className="list-disc pl-5 mb-6">
                <li>Mechanic Positions</li>
                <li>Technical Support Roles</li>
                <li>Service Engineers</li>
                <li>Appliance Specialists</li>
              </ul>
              <Link to={"/register"}>
                <button className="w-full bg-red-600 text-white py-3 rounded-lg font-medium hover:bg-red-700 transition">
                  Register as Technical Staff
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Career;