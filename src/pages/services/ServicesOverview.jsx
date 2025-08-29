import React from "react";
import { Link } from "react-router-dom";
import CategoryCard from "../../common/CategoryCard";
import { homeAppliances } from "../HomePage5455";

const ServicesOverview = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-red-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                INDIA'S BEST HOME APPLIANCES
                <br />
                SERVICE PROVIDER
              </h1>
              <p className="text-lg mb-6">
                OCSA IS RECOGNIZED THE FASTEST GROWING STARTUP DIGITAL PLATFORM
                IN INDIA. WE ARE A MOBILE MARKETPLACE FOR LOCAL SERVICE
                BUSINESSES.
              </p>
              <div className="bg-white text-red-600 py-3 px-6 rounded-lg inline-block font-bold">
                APNA ENGINEER - MAKES LIFE EASIER
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <img
                src="https://img.freepik.com/premium-photo/electric-kettle-quietly-steams-table-against-serene-blue-background_431161-57072.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid"
                alt="Home Appliance Service"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Company Info Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">COMPANY NAME</h2>
            <h3 className="text-xl font-semibold text-red-600 mb-6">
              OCSA PRIVATE LIMITED
            </h3>
            <div className="max-w-2xl mx-auto">
              <p className="mb-2">
                <span className="font-bold">O</span> - ON
              </p>
              <p className="mb-2">
                <span className="font-bold">C</span> - CALL
              </p>
              <p className="mb-2">
                <span className="font-bold">S</span> - SERVICE
              </p>
              <p className="mb-2">
                <span className="font-bold">A</span> - AGREEMENT
              </p>
            </div>
          </div>

          <div className="bg-red-50 p-6 rounded-lg text-center max-w-4xl mx-auto">
            <h3 className="text-xl font-bold mb-4 text-red-700">
              LET'S CHANGE THE WORLD TOGETHER WITH APNA ENGINEER-OCSA
            </h3>
            <p className="text-lg">Save your money, save your time</p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">OUR SERVICES</h2>

          <div className="mb-16">
            <h3 className="text-2xl font-bold text-red-600 mb-6">
              ELECTRICAL & ELECTRONIC HOME APPLIANCES
            </h3>
            <CategoryCard homeAppliances={homeAppliances} />
          </div>

          <div className="mb-16">
            <h3 className="text-2xl font-bold text-red-600 mb-6">
              OTHER SERVICES
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "Auto Mobile Workshop",
                  desc: "Car washing, cleaning & other services",
                },
                {
                  title: "Beauty & Salon",
                  desc: "Beauty parlour, salon & massage",
                },
                {
                  title: "Restaurant & Fast Food",
                  desc: "Quality food delivery services",
                },
                { title: "Fun Club", desc: "Swimming pool & movies" },
                {
                  title: "Home Delivery",
                  desc: "Fruits, vegetables, groceries & milk products",
                },
                {
                  title: "Professional Services",
                  desc: "Tour packages, accounting, GST returns, and more",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all"
                >
                  <h4 className="text-lg font-bold mb-2">{item.title}</h4>
                  <p className="text-gray-600">{item.desc}</p>
                  <Link
                    to={`/services/${item.title
                      .toLowerCase()
                      .replace(/\s+/g, "-")}`}
                    className="mt-4 inline-block text-red-600 hover:text-red-800"
                  >
                    Learn more →
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-red-600 mb-6">
              PROFESSIONAL SERVICES
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                "Tour Package",
                "Account & GST Return",
                "Website, Software & Digital Marketing",
                "Events, Photography & Catering",
                "Sale & Purchase New & Old Goods",
                "Consultant & Advertise",
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-white p-4 rounded-lg shadow-md flex items-center"
                >
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-red-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                  </div>
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">OUR PRODUCTS</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "OCSA BEST HOME APPLIANCES",
                desc: "Premier service provider for all your home appliance needs",
              },
              {
                title: "OCSA PAY (WALLET)",
                desc: "Secure digital wallet for all your payments",
              },
              {
                title: "OCSA PARTNER (MECHANIC)",
                desc: "Connect with skilled mechanics on demand",
              },
              {
                title: "OCSA SHOP KEEPER (SHOPPING)",
                desc: "One-stop solution for all your shopping needs",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-red-50 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="h-40 bg-red-600 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                    <span className="text-red-600 text-2xl font-bold">
                      {index + 1}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-600 mb-4">{item.desc}</p>
                  <Link
                    to={`/products/${item.title
                      .toLowerCase()
                      .replace(/\s+|\(|\)/g, "-")
                      .replace(/-+/g, "-")}`}
                    className="text-red-600 hover:text-red-800 font-medium"
                  >
                    Learn more →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">BENEFITS</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-4 text-red-600">
                FREE SERVICES
              </h3>
              <p className="mb-3 text-gray-700">For premium members:</p>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-green-500 mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Preventive maintenance
                </li>
                <li className="flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-green-500 mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Regular check-ups
                </li>
                <li className="flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-green-500 mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Extended service hours
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-4 text-red-600">
                RECHARGE & RESERVATION
              </h3>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-red-500 mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                  API, BBPS & AEPS
                </li>
                <li className="flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-red-500 mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                  Wallet Pay
                </li>
                <li className="flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-red-500 mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                  Shopkeepers (shopping goods)
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-4 text-red-600">
                FREE ACCIDENTAL INSURANCE
              </h3>
              <div className="text-center mb-4">
                <span className="text-2xl font-bold text-green-600">
                  UP TO 2 LACS
                </span>
              </div>
              <p className="text-gray-700">
                Providing security and peace of mind with our comprehensive
                accidental insurance coverage for our valued customers.
              </p>
              <div className="mt-4">
                <Link
                  to="/insurance-details"
                  className="text-red-600 hover:text-red-800 font-medium"
                >
                  View terms & conditions →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Career Section */}
      <section className="py-16 bg-red-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8">JOIN OUR TEAM</h2>
          <div className="max-w-3xl mx-auto">
            <div className="mb-8">
              <h3 className="text-xl font-bold mb-4">REGISTRATION OPTIONS</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white text-red-600 p-6 rounded-lg">
                  <h4 className="text-lg font-bold mb-2">FIELD STAFF</h4>
                  <p className="mb-4">
                    Join our dynamic field team and work directly with customers
                  </p>
                  <Link
                    to="/register"
                    className="bg-red-600 text-white py-2 px-4 rounded-lg inline-block hover:bg-red-700 transition-colors"
                  >
                    Apply Now
                  </Link>
                </div>
                <div className="bg-white text-red-600 p-6 rounded-lg">
                  <h4 className="text-lg font-bold mb-2">OFFICE STAFF</h4>
                  <p className="mb-4">
                    Be part of our supportive office team and help operations
                    run smoothly
                  </p>
                  <Link
                    to="/register"
                    className="bg-red-600 text-white py-2 px-4 rounded-lg inline-block hover:bg-red-700 transition-colors"
                  >
                    Apply Now
                  </Link>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">TECHNICAL REGISTRATION</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white text-red-600 p-6 rounded-lg">
                  <h4 className="text-lg font-bold mb-2">MECHANIC</h4>
                  <p className="mb-4">
                    Join our team of skilled mechanics and grow your business
                  </p>
                  <Link
                    to="/register"
                    className="bg-red-600 text-white py-2 px-4 rounded-lg inline-block hover:bg-red-700 transition-colors"
                  >
                    Register Now
                  </Link>
                </div>
                <div className="bg-white text-red-600 p-6 rounded-lg">
                  <h4 className="text-lg font-bold mb-2">TECHNICAL STAFF</h4>
                  <p className="mb-4">
                    Be part of our technical support team and solve complex
                    challenges
                  </p>
                  <Link
                    to="/register"
                    className="bg-red-600 text-white py-2 px-4 rounded-lg inline-block hover:bg-red-700 transition-colors"
                  >
                    Register Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-12 bg-gray-100">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4">
            MAKE LIFE EASIER WITH APNA ENGINEER
          </h2>
          <p className="text-lg mb-6 max-w-3xl mx-auto">
            Save your money, save your time with our comprehensive service
            solutions
          </p>
          <div className="mb-8">
            <Link
              to="/contact"
              className="bg-red-600 text-white py-3 px-8 rounded-lg text-lg font-bold inline-block hover:bg-red-700 transition-colors mr-4"
            >
              Contact Us
            </Link>
            <Link
              to="/book-service"
              className="bg-white text-red-600 py-3 px-8 rounded-lg text-lg font-bold inline-block border-2 border-red-600 hover:bg-red-50 transition-colors"
            >
              Book a Service
            </Link>
          </div>
          <div className="text-gray-600">
            <p>
              Visit us at:{" "}
              <a
                href="https://www.ocsa.in"
                className="text-red-600 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.ocsa.in
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesOverview;
