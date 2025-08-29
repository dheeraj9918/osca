import React, { useState, useEffect } from "react";
import {
  Zap,
  Wallet,
  Users,
  ShoppingBag,
  Shield,
  Award,
  Clock,
  Wrench,
} from "lucide-react";
import { Link } from "react-router";
import CategoryCard from "../common/CategoryCard";
export const homeAppliances = [
  {
    name: "AIR CONDITION",
    image:
      "https://img.freepik.com/free-psd/blender-isolated-transparent-background_191095-28971.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid&w=740",
  },
  {
    name: "WASHING MACHINE",
    image:
      "https://img.freepik.com/free-psd/blender-isolated-transparent-background_191095-28971.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid&w=740",
  },
  {
    name: "REFRIGERATOR",
    image:
      "https://img.freepik.com/free-psd/blender-isolated-transparent-background_191095-28971.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid&w=740",
  },
  {
    name: "LED TV",
    image: "https://yourdomain.com/images/led_tv.png",
  },
  {
    name: "FAN",
    image: "https://yourdomain.com/images/fan.png",
  },
  {
    name: "COOLER",
    image: "https://yourdomain.com/images/cooler.png",
  },
  {
    name: "MICRO WAVE",
    image: "https://yourdomain.com/images/micro_wave.png",
  },
  {
    name: "OVEN",
    image: "https://yourdomain.com/images/oven.png",
  },
  {
    name: "INVERTER",
    image: "https://yourdomain.com/images/inverter.png",
  },
  {
    name: "BATERRY",
    image: "https://yourdomain.com/images/baterry.png",
  },
  {
    name: "CHIMNEY",
    image: "https://yourdomain.com/images/chimney.png",
  },
  {
    name: "MIXI GRINDER",
    image: "https://yourdomain.com/images/mixi_grinder.png",
  },
  {
    name: "IRON",
    image: "https://yourdomain.com/images/iron.png",
  },
  {
    name: "GYSER/WATER HEATER",
    image: "https://yourdomain.com/images/gyser_water_heater.png",
  },

  {
    name: "MOBILE/I-PHONE",
    image: "https://yourdomain.com/images/mobile_iphone.png",
  },
  {
    name: "LAPTOP/COMPUTER",
    image:
      "https://img.freepik.com/free-psd/blender-isolated-transparent-background_191095-28971.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid&w=740",
  },
  {
    name: "GAS STOVE",
    image:
      "https://img.freepik.com/free-psd/blender-isolated-transparent-background_191095-28971.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid&w=740",
  },
  {
    name: "REVARSES OSMO",
    image:
      "https://img.freepik.com/free-psd/blender-isolated-transparent-background_191095-28971.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid&w=740",
  },
];

const HomePage11 = () => {
  // Static data with some randomization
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

  // Products with randomized stats
  const products = [
    {
      name: "OCSA HOME APPLIANCES",
      description: "India's best home appliances service provider",
      users: Math.floor(Math.random() * 200000) + 500000,
      icon: <Zap className="w-10 h-10 text-red-500" />,
    },
    {
      name: "OCSA PAY",
      description: "Digital wallet for seamless payments",
      users: Math.floor(Math.random() * 100000) + 300000,
      icon: <Wallet className="w-10 h-10 text-green-500" />,
    },
    {
      name: "OCSA PARTNER",
      description: "Platform for mechanics and service providers",
      users: Math.floor(Math.random() * 50000) + 100000,
      icon: <Users className="w-10 h-10 text-purple-500" />,
    },
    {
      name: "OCSA SHOP KEEPER",
      description: "E-commerce platform for shopkeepers",
      users: Math.floor(Math.random() * 30000) + 70000,
      icon: <ShoppingBag className="w-10 h-10 text-red-500" />,
    },
  ];

  // Other services categories
  const otherServices = [
    {
      title: "AUTO MOBILE SERVICES",
      items: ["Car washing", "Cleaning", "Auto workshop", "Other services"],
      icon: <Wrench className="w-8 h-8 text-gray-600" />,
    },
    {
      title: "BEAUTY & LIFESTYLE",
      items: ["Beauty palour", "Saloon", "Massage", "Restaurent & fast food"],
      icon: <Award className="w-8 h-8 text-pink-500" />,
    },
    {
      title: "HOME DELIVERY",
      items: ["Fruits", "Vegetables", "Groceries", "Milk products"],
      icon: <Clock className="w-8 h-8 text-green-600" />,
    },
    {
      title: "PROFESSIONAL SERVICES",
      items: [
        "Tour package",
        "Account & GST return",
        "Website & software",
        "Digital marketing",
      ],
      icon: <Shield className="w-8 h-8 text-red-600" />,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header (imported from your code) */}

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-red-600 to-red-800 text-white py-12 md:py-20">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 mb-8 md:mb-0">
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
          <div className="md:w-1/2 flex justify-center">
            <img
              src="https://img.freepik.com/free-photo/mechanic-with-spanners-pockets_1170-1502.jpg?semt=ais_hybrid"
              alt="OCSA Service"
              className="rounded-lg shadow-xl"
            />
          </div>
        </div>
      </div>

      {/* Quote Section */}
      <div className="py-10 bg-red-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-4xl font-bold text-red-800 mb-4">
            LET'S CHANGE THE WORLD TOGETHER WITH APNA ENGINEER
          </h2>
          <p className="text-xl md:text-2xl text-gray-700">
            OCSA MAKES LIFE EASIER
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="p-6 bg-red-50 rounded-lg shadow-md hover:shadow-lg transition duration-300"
              >
                <div className="text-3xl md:text-4xl font-bold text-red-600 mb-2">
                  {stat.value.toLocaleString()}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Home Appliances Services */}
      <div className="py-16 bg-white" id="services">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">
            HOME APPLIANCES SERVICES
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12">
            Our expert technicians provide repair and maintenance services for
            all types of home appliances
          </p>

          <CategoryCard homeAppliances={homeAppliances} />
        </div>
      </div>
      {/* Products Section */}
      <div className="py-16 bg-gray-50" id="products">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">OUR PRODUCTS</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300"
              >
                <div className="flex justify-center mb-4">{product.icon}</div>
                <h3 className="text-xl font-bold text-center mb-2">
                  {product.name}
                </h3>
                <p className="text-gray-600 text-center mb-4">
                  {product.description}
                </p>
                <div className="text-center text-red-600 font-medium">
                  {product.users.toLocaleString()}+ Users
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Other Services */}
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            OTHER SERVICES
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {otherServices.map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300"
              >
                <div className="flex justify-center mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-center mb-4">
                  {service.title}
                </h3>
                <ul className="space-y-2">
                  {service.items.map((item, idx) => (
                    <li key={idx} className="flex items-center">
                      <svg
                        className="w-4 h-4 text-green-500 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M5 13l4 4L19 7"
                        ></path>
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="py-16 bg-red-600 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            WHY CHOOSE OCSA?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-white text-red-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Save Your Time</h3>
              <p>
                Book services in minutes and get expert technicians at your
                doorstep
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-white text-red-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Save Your Money</h3>
              <p>
                Transparent pricing with no hidden charges and special offers
                for premium members
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-white text-red-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  ></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">
                Free Accidental Insurance
              </h3>
              <p>
                Enjoy coverage up to 2 lacs and free services for premium
                members
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Career Section */}
      <div className="py-16 bg-white" id="career">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            CAREER OPPORTUNITIES
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-8 rounded-lg">
              <h3 className="text-xl font-bold mb-4">Office Positions</h3>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <svg
                    className="w-5 h-5 text-red-500 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 5l7 7-7 7"
                    ></path>
                  </svg>
                  Field Staff
                </li>
                <li className="flex items-center">
                  <svg
                    className="w-5 h-5 text-red-500 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 5l7 7-7 7"
                    ></path>
                  </svg>
                  Office Staff
                </li>
              </ul>
              <Link to={"/register"}>
                <button className="mt-6 bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition duration-300">
                  Apply Now
                </button>
              </Link>
            </div>

            <div className="bg-gray-50 p-8 rounded-lg">
              <h3 className="text-xl font-bold mb-4">Technical Positions</h3>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <svg
                    className="w-5 h-5 text-red-500 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 5l7 7-7 7"
                    ></path>
                  </svg>
                  Mechanic
                </li>
                <li className="flex items-center">
                  <svg
                    className="w-5 h-5 text-red-500 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 5l7 7-7 7"
                    ></path>
                  </svg>
                  Technical Staff
                </li>
              </ul>
              <Link to={"/register"}>
                <button className="mt-6 bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition duration-300">
                  Apply Now
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage11;
