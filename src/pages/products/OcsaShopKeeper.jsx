import React from "react";
import {
  FaShoppingCart,
  FaStore,
  FaShippingFast,
  FaPercent,
  FaWallet,
  FaUserCheck,
} from "react-icons/fa";

const OcsaShopKeeper = () => {
  // ShopKeeper benefits
  const benefits = [
    {
      id: 1,
      title: "Online Storefront",
      description:
        "Create your digital store with customizable templates and branded experience.",
      icon: <FaStore className="h-8 w-8 text-red-600" />,
    },
    {
      id: 2,
      title: "Fast Delivery",
      description:
        "Access OCSA's logistics network with competitive shipping rates and tracking.",
      icon: <FaShippingFast className="h-8 w-8 text-red-600" />,
    },
    {
      id: 3,
      title: "Special Discounts",
      description:
        "Run promotions and offer special deals to increase customer engagement.",
      icon: <FaPercent className="h-8 w-8 text-red-600" />,
    },
    {
      id: 4,
      title: "OCSA Pay Integration",
      description:
        "Seamless payment processing with OCSA's trusted wallet system.",
      icon: <FaWallet className="h-8 w-8 text-red-600" />,
    },
  ];

  // ShopKeeper categories
  const shopCategories = [
    {
      id: 1,
      title: "Home Appliances",
      description: "Sell high-quality appliances with manufacturer warranties",
      image:
        "https://img.freepik.com/free-vector/businesspeople-office-with-e-mail-marketing-icons_24877-51317.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      features: [
        "Free delivery",
        "Installation support",
        "Extended warranty options",
      ],
    },
    {
      id: 2,
      title: "Electronics & Gadgets",
      description: "Offer the latest tech products with competitive pricing",
      image:
        "https://img.freepik.com/free-vector/businesspeople-office-with-e-mail-marketing-icons_24877-51317.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      features: ["Genuine products", "Return policy", "Technical support"],
    },
    {
      id: 3,
      title: "Household Essentials",
      description:
        "Daily needs and household supplies with subscription options",
      image:
        "https://img.freepik.com/free-vector/businesspeople-office-with-e-mail-marketing-icons_24877-51317.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      features: [
        "Bulk discounts",
        "Scheduled deliveries",
        "Eco-friendly options",
      ],
    },
    {
      id: 4,
      title: "Spare Parts",
      description:
        "Original and compatible parts for appliances and electronics",
      image:
        "https://img.freepik.com/free-vector/businesspeople-office-with-e-mail-marketing-icons_24877-51317.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      features: [
        "Compatibility checker",
        "Installation guide",
        "Expert assistance",
      ],
    },
  ];

  // Success stories
  const successStories = [
    {
      id: 1,
      name: "Shiva Electronics",
      review:
        "Joining OCSA ShopKeeper helped us reach customers beyond our locality. Our sales increased by 40% in the first quarter, and we expanded our product range.",
      avatar:
        "https://img.freepik.com/free-vector/businesspeople-office-with-e-mail-marketing-icons_24877-51317.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      position: "Store Owner",
      company: "Shiva Electronics",
    },
    {
      id: 2,
      name: "Home Solutions",
      review:
        "The platform is incredibly easy to use. We've reduced our overhead costs while increasing our customer base. The integrated payment system has made transactions seamless.",
      avatar:
        "https://img.freepik.com/free-vector/businesspeople-office-with-e-mail-marketing-icons_24877-51317.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      position: "Business Manager",
      company: "Home Solutions",
    },
    {
      id: 3,
      name: "Kitchen Essentials",
      review:
        "OCSA's delivery network helps us deliver products same-day in major cities. Customer satisfaction has improved significantly, and we're seeing more repeat customers.",
      avatar:
        "https://img.freepik.com/free-vector/businesspeople-office-with-e-mail-marketing-icons_24877-51317.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      position: "Founder",
      company: "Kitchen Essentials",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-red-600 to-red-800 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <h1 className="text-4xl font-bold mb-4">OCSA ShopKeeper</h1>
              <p className="text-xl mb-6">
                Expand your retail business with India's fastest-growing digital
                marketplace
              </p>
              <div className="flex space-x-4">
                <button className="bg-white text-red-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                  Register Now
                </button>
                <button className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-red-500 transition">
                  Learn More
                </button>
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <div className="relative w-full max-w-md bg-white rounded-xl shadow-xl overflow-hidden p-6">
                <div className="flex items-center justify-center mb-6">
                  <FaShoppingCart className="h-16 w-16 text-red-600" />
                </div>
                <div className="text-center text-gray-800 mb-6">
                  <h2 className="text-2xl font-bold mb-2">
                    Join 50,000+ Retailers
                  </h2>
                  <p className="text-gray-600">
                    Grow your business with OCSA's digital marketplace
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center p-3 bg-red-50 rounded-lg">
                    <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center mr-4">
                      <span className="text-red-600 font-bold">1</span>
                    </div>
                    <p className="text-gray-700">Register your shop</p>
                  </div>
                  <div className="flex items-center p-3 bg-red-50 rounded-lg">
                    <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center mr-4">
                      <span className="text-red-600 font-bold">2</span>
                    </div>
                    <p className="text-gray-700">List your products</p>
                  </div>
                  <div className="flex items-center p-3 bg-red-50 rounded-lg">
                    <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center mr-4">
                      <span className="text-red-600 font-bold">3</span>
                    </div>
                    <p className="text-gray-700">Start selling online</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1440 100"
            fill="#ffffff"
          >
            <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,100L1360,100C1280,100,1120,100,960,100C800,100,640,100,480,100C320,100,160,100,80,100L0,100Z"></path>
          </svg>
        </div>
      </div>

      {/* About OCSA ShopKeeper */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">OCSA PRIVATE LIMITED</h2>
          <p className="text-lg text-red-600 font-semibold mb-4">
            INDIA'S BEST HOME APPLIANCES SERVICE PROVIDER
          </p>
          <p className="text-gray-600 max-w-3xl mx-auto">
            OCSA IS RECOGNIZED AS THE FASTEST GROWING STARTUP DIGITAL PLATFORM
            IN INDIA. WE ARE A MOBILE MARKETPLACE FOR LOCAL SERVICE BUSINESSES,
            PROVIDING ALL TYPES OF DOMESTIC SERVICES – APNA ENGINEER.
          </p>
          <div className="mt-6 bg-red-50 p-4 rounded-lg inline-block">
            <p className="font-bold">
              O - ON | C - CALL | S - SERVICE | A - AGREEMENT
            </p>
            <p className="text-red-700 font-semibold">APNA ENGINEER-OCSA</p>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">ShopKeeper Benefits</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Join the OCSA ShopKeeper network and unlock new opportunities for
            your retail business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit) => (
            <div
              key={benefit.id}
              className="bg-white p-6 rounded-lg flex flex-col text-center justify-center items-center shadow-md border border-gray-200 hover:shadow-lg transition-shadow"
            >
              <div className="mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Shop Categories */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Product Categories</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Expand your business with these popular product categories on OCSA
              ShopKeeper.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {shopCategories.map((category) => (
              <div
                key={category.id}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-2/5">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="md:w-3/5 p-6">
                    <h3 className="text-xl font-semibold mb-2">
                      {category.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{category.description}</p>
                    <ul className="space-y-2">
                      {category.features.map((feature, index) => (
                        <li key={index} className="flex items-center">
                          <svg
                            className="h-5 w-5 text-red-600 mr-2"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Home Appliances Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Home Appliances</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Expand your product offering with these popular home appliance
            categories
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {[
            "AIR CONDITION",
            "WASHING MACHINE",
            "REFRIGERATOR",
            "LED TV",
            "FAN",
            "COOLER",
            "MICRO WAVE",
            "OVEN",
            "INVERTER",
            "BATTERY",
            "CHIMNEY",
            "MIXI GRINDER",
            "IRON",
            "GYSER/WATER HEATER",
            "SOUND SYSTEM",
            "MOBILE/I-PHONE",
            "LAPTOP/COMPUTER",
            "GAS STOVE",
            "REVARSES OSMO",
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-200 flex items-center justify-center text-center"
            >
              <p className="font-medium">{item}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <p className="text-red-600 font-semibold text-lg">
            Save your money, save your time
          </p>
        </div>
      </div>

      {/* Other Services */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Other Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              OCSA offers a complete ecosystem of services for all your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-red-700">
                Automobile Services
              </h3>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <svg
                    className="h-5 w-5 text-red-600 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Auto mobile workshop</span>
                </li>
                <li className="flex items-center">
                  <svg
                    className="h-5 w-5 text-red-600 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Car washing, cleaning & other services</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-red-700">
                Lifestyle Services
              </h3>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <svg
                    className="h-5 w-5 text-red-600 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Beauty parlour, saloon & massage</span>
                </li>
                <li className="flex items-center">
                  <svg
                    className="h-5 w-5 text-red-600 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Restaurant & fast food</span>
                </li>
                <li className="flex items-center">
                  <svg
                    className="h-5 w-5 text-red-600 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Fun club, swimming pool & movies</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-red-700">
                Home Delivery
              </h3>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <svg
                    className="h-5 w-5 text-red-600 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Fruits, vegetables & groceries</span>
                </li>
                <li className="flex items-center">
                  <svg
                    className="h-5 w-5 text-red-600 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Milk products & daily essentials</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Professional Services */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Professional Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            OCSA offers a wide range of professional services to support your
            business needs
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            "Tour package",
            "Account & GST return",
            "Website, software & digital marketing",
            "Events, photography & catering",
            "Sale & purchase new & old goods",
            "Consultant & advertise",
          ].map((service, index) => (
            <div
              key={index}
              className="bg-white p-5 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center mb-2">
                <div className="h-8 w-8 rounded-full bg-red-100 flex items-center justify-center mr-3">
                  <FaUserCheck className="h-4 w-4 text-red-600" />
                </div>
                <h3 className="font-semibold">{service}</h3>
              </div>
              <p className="text-gray-600 text-sm ml-11">
                Professional assistance with {service.toLowerCase()} through
                OCSA's verified partners.
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Success Stories */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Success Stories</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Hear from ShopKeepers who have grown their business with OCSA
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {successStories.map((story) => (
              <div
                key={story.id}
                className="bg-white p-6 rounded-lg shadow-md border border-gray-200"
              >
                <div className="flex items-center mb-4">
                  <img
                    src={story.avatar}
                    alt={story.name}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-semibold">{story.name}</h4>
                    <p className="text-sm text-gray-600">
                      {story.position}, {story.company}
                    </p>
                  </div>
                </div>
                <p className="text-gray-700 italic mb-4">"{story.review}"</p>
                <div className="flex justify-end">
                  <button className="text-red-600 hover:text-red-800 text-sm font-medium">
                    Read full story →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Registration CTA */}
      <div className="container mx-auto px-4 py-16">
        <div className="bg-red-700 rounded-lg shadow-xl overflow-hidden">
          <div className="md:flex">
            <div className="md:w-2/3 p-8 text-white">
              <h2 className="text-3xl font-bold mb-4">
                Ready to grow your business?
              </h2>
              <p className="mb-6">
                Join thousands of retailers on OCSA ShopKeeper platform and
                expand your reach.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center">
                  <svg
                    className="h-5 w-5 text-red-300 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Reach 10M+ OCSA users</span>
                </div>
                <div className="flex items-center">
                  <svg
                    className="h-5 w-5 text-red-300 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Easy online store setup</span>
                </div>
                <div className="flex items-center">
                  <svg
                    className="h-5 w-5 text-red-300 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Lower customer acquisition costs</span>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="font-bold mb-2">Registration Options:</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="bg-red-800 p-3 rounded-lg">
                    <h4 className="font-semibold mb-1">For Shop Owners</h4>
                    <p className="text-sm text-red-100">
                      Register your store on OCSA's marketplace
                    </p>
                  </div>
                  <div className="bg-red-800 p-3 rounded-lg">
                    <h4 className="font-semibold mb-1">For Technical Staff</h4>
                    <p className="text-sm text-red-100">
                      Join as product support or installation expert
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:w-1/3 bg-white p-8">
              <h3 className="text-xl font-bold mb-4 text-gray-800">
                Apply Now
              </h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-1">
                    Business Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">
                    Business Type
                  </label>
                  <select className="w-full px-3 py-2 border rounded-lg">
                    <option>Electronics Store</option>
                    <option>Home Appliances</option>
                    <option>Spare Parts Supplier</option>
                    <option>Other</option>
                  </select>
                </div>
                <button className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition">
                  Submit Application
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OcsaShopKeeper;
