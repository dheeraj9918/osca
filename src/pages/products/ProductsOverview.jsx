import React, { useState, useEffect } from "react";
import { Zap, Wallet, Users, ShoppingBag, Shield, Award, Clock, Wrench } from "lucide-react";
import { Link } from "react-router-dom";

const ProductsOverview = () => {
  // Products with stats and features
  const products = [
    {
      id: "home-appliances",
      name: "OCSA HOME APPLIANCES",
      description: "India's best home appliances service provider",
      users: Math.floor(Math.random() * 200000) + 500000,
      icon: <Zap className="w-16 h-16 text-red-500" />,
      features: [
        "Expert technicians for all home appliance repairs",
        "90-day service warranty on all repairs",
        "24/7 customer support",
        "Transparent pricing with no hidden costs",
        "Genuine spare parts guarantee"
      ],
      path: "/products/home-appliances"
    },
    {
      id: "ocsapay",
      name: "OCSA PAY",
      description: "Digital wallet for seamless payments",
      users: Math.floor(Math.random() * 100000) + 300000,
      icon: <Wallet className="w-16 h-16 text-green-500" />,
      features: [
        "Quick and secure digital payments",
        "Cashback on every transaction",
        "Zero transaction fees on OCSA services",
        "Bill payments and recharges",
        "Send money to friends and family instantly"
      ],
      path: "/products/ocsapay"
    },
    {
      id: "ocsapartner",
      name: "OCSA PARTNER",
      description: "Platform for mechanics and service providers",
      users: Math.floor(Math.random() * 50000) + 100000,
      icon: <Users className="w-16 h-16 text-purple-500" />,
      features: [
        "Join India's largest network of service professionals",
        "Get consistent work opportunities",
        "Build your online reputation with customer reviews",
        "Flexible working hours",
        "Weekly payments directly to your bank account"
      ],
      path: "/products/ocsapartner"
    },
    {
      id: "ocsashop",
      name: "OCSA SHOP KEEPER",
      description: "E-commerce platform for shopkeepers",
      users: Math.floor(Math.random() * 30000) + 70000,
      icon: <ShoppingBag className="w-16 h-16 text-red-500" />,
      features: [
        "Get your shop online in minutes",
        "Manage inventory with ease",
        "Accept online and offline payments",
        "Real-time order tracking",
        "Analytics to grow your business"
      ],
      path: "/products/ocsashop"
    },
  ];

  // FAQ Items for common questions
  const faqItems = [
    {
      question: "How does OCSA ensure quality service?",
      answer: "OCSA employs verified and skilled technicians who undergo regular training. We use genuine parts and offer warranty on our services to ensure top-notch quality."
    },
    {
      question: "Is OCSA PAY secure for transactions?",
      answer: "Yes, OCSA PAY uses bank-level encryption and multiple security layers to protect your transactions and personal information."
    },
    {
      question: "How can I become an OCSA partner?",
      answer: "You can register as a partner through our app or website. Our team will verify your skills and documents before onboarding you as an OCSA partner."
    },
    {
      question: "What are the fees for using OCSA services?",
      answer: "OCSA charges a transparent service fee which varies based on the type of service. There are no hidden charges, and all costs are communicated upfront."
    }
  ];

  // For testimonials
  const testimonials = [
    {
      name: "Rahul Sharma",
      role: "Business Owner",
      text: "OCSA Shop Keeper has transformed my small electronics store into an online business. My sales have increased by 40% in just three months!",
      image: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      name: "Priya Patel",
      role: "AC Technician",
      text: "As an OCSA Partner, I get steady work opportunities throughout the year. The flexible hours allow me to balance work and family commitments.",
      image: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      name: "Amit Kumar",
      role: "Regular Customer",
      text: "I've been using OCSA for all my home appliance repairs. The technicians are prompt, professional, and solve issues in the first visit itself.",
      image: "https://randomuser.me/api/portraits/men/62.jpg"
    }
  ];

  // For the animated stats counter effect
  const [stats, setStats] = useState([
    {
      label: "Downloads",
      value: 0,
      target: Math.floor(Math.random() * 500000) + 1000000,
    },
    {
      label: "Active Users",
      value: 0,
      target: Math.floor(Math.random() * 300000) + 800000,
    },
    {
      label: "Transactions",
      value: 0,
      target: Math.floor(Math.random() * 1000000) + 5000000,
    },
  ]);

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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-red-600 to-red-800 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            OCSA PRODUCTS & SERVICES
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Discover the full range of OCSA digital solutions designed to make your life easier
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-white text-red-600 px-6 py-3 rounded-lg font-bold hover:bg-red-100 transition duration-300">
              Get Started
            </button>
            <button className="border-2 border-white px-6 py-3 rounded-lg font-bold hover:bg-red-700 transition duration-300">
              Download App
            </button>
          </div>
        </div>
      </div>

      {/* Stats Banner */}
      <div className="py-10 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center md:justify-around items-center gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-red-600">
                  {stat.value.toLocaleString()}+
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Products Detailed Section */}
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-16">OUR PRODUCTS & SERVICES</h2>
          
          <div className="space-y-16">
            {products.map((product, index) => (
              <div 
                key={index} 
                id={product.id}
                className={`flex flex-col md:flex-row ${
                  index % 2 !== 0 ? 'md:flex-row-reverse' : ''
                } gap-8 bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition duration-300`}
              >
                <div className="md:w-1/3 flex flex-col items-center justify-center">
                  <div className="mb-6">{product.icon}</div>
                  <h3 className="text-2xl font-bold text-center mb-2">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-center mb-4">
                    {product.description}
                  </p>
                  <div className="text-center text-red-600 font-medium mb-6">
                    {product.users.toLocaleString()}+ Users
                  </div>
                  <Link 
                    to={product.path}
                    className="bg-red-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-red-700 transition duration-300"
                  >
                    Explore {product.name}
                  </Link>
                </div>
                
                <div className="md:w-2/3">
                  <h4 className="text-xl font-semibold mb-4">Key Features</h4>
                  <ul className="space-y-3">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <svg
                          className="w-5 h-5 text-green-500 mr-2 mt-1"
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
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">WHAT OUR USERS SAY</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg shadow">
                <div className="flex items-center mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name} 
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-bold">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">FREQUENTLY ASKED QUESTIONS</h2>
          
          <div className="max-w-3xl mx-auto space-y-6">
            {faqItems.map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow">
                <h4 className="text-xl font-bold mb-2">{item.question}</h4>
                <p className="text-gray-700">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-red-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">READY TO GET STARTED?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join millions of satisfied users who trust OCSA for all their service and digital needs
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-white text-red-600 px-8 py-3 rounded-lg font-bold hover:bg-red-100 transition duration-300">
              Download Our App
            </button>
            <button className="border-2 border-white px-8 py-3 rounded-lg font-bold hover:bg-red-700 transition duration-300">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsOverview;