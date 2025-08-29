import React from "react";
import {
  FaHandshake,
  FaChartLine,
  FaUsers,
  FaStoreAlt,
  FaHeadset,
  FaFileContract,
} from "react-icons/fa";
import Contact from "../Contact";

const OcsaPartner = () => {
  // Partner benefits
  const benefits = [
    {
      id: 1,
      title: "Higher Revenue",
      description:
        "Tap into OCSA's 10M+ user base and increase your transaction volume by up to 40%.",
      icon: <FaChartLine className="h-8 w-8 text-red-600" />,
    },
    {
      id: 2,
      title: "Easy Integration",
      description:
        "Integrate OCSA Pay into your business with our simple API or ready-to-use plugins.",
      icon: <FaStoreAlt className="h-8 w-8 text-red-600" />,
    },
    {
      id: 3,
      title: "Dedicated Support",
      description:
        "Get priority merchant support with a dedicated relationship manager for your business.",
      icon: <FaHeadset className="h-8 w-8 text-red-600" />,
    },
    {
      id: 4,
      title: "Analytics Dashboard",
      description:
        "Access real-time insights about your transactions and customer behavior.",
      icon: <FaFileContract className="h-8 w-8 text-red-600" />,
    },
  ];

  // Partner types
  const partnerTypes = [
    {
      id: 1,
      title: "Retail Merchants",
      description: "Accept payments in-store with QR codes or POS integration",
      image: "https://img.freepik.com/free-vector/hand-drawn-young-people-supermarket_23-2148109875.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      features: [
        "QR code generation",
        "Instant settlement",
        "Customer loyalty tools",
      ],
    },
    {
      id: 2,
      title: "Online Businesses",
      description: "Seamless checkout experience for your website or app",
      image: "https://img.freepik.com/free-vector/businessman-office-with-e-mail-marketing-icons_24877-51262.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      features: [
        "Payment gateway integration",
        "Subscription management",
        "One-click payments",
      ],
    },
    {
      id: 3,
      title: "Resellers & Agents",
      description: "Earn commission by offering OCSA Pay services",
      image: "https://img.freepik.com/free-vector/businesspeople-office-with-e-mail-marketing-icons_24877-51317.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      features: [
        "Competitive commission rates",
        "Marketing support",
        "Training resources",
      ],
    },
    {
      id: 4,
      title: "Enterprise Solutions",
      description: "Custom payment solutions for large organizations",
      image: "https://img.freepik.com/free-vector/businesspeople-office-with-e-mail-marketing-icons_24877-51317.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      features: ["Bulk processing", "Corporate wallet", "API customization"],
    },
  ];

  // Success stories
  const successStories = [
    {
      id: 1,
      name: "Spice Junction Restaurant",
      review:
        "Since integrating OCSA Pay, we've seen a 35% increase in digital payments and our customer checkout time has reduced by half.",
      avatar: "https://img.freepik.com/free-vector/businesspeople-office-with-e-mail-marketing-icons_24877-51317.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      position: "Restaurant Owner",
      company: "Spice Junction",
    },
    {
      id: 2,
      name: "QuickMart Grocery Chain",
      review:
        "The detailed analytics from OCSA Pay helped us understand our customers better and optimize our promotions. Our revenue grew by 28% in just 6 months.",
      avatar: "https://img.freepik.com/free-vector/businesspeople-office-with-e-mail-marketing-icons_24877-51317.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      position: "Marketing Director",
      company: "QuickMart",
    },
    {
      id: 3,
      name: "TechGear Online Store",
      review:
        "The seamless checkout experience provided by OCSA Pay has significantly reduced our cart abandonment rate. Integration was incredibly simple.",
      avatar: "https://img.freepik.com/free-vector/businesspeople-office-with-e-mail-marketing-icons_24877-51317.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      position: "E-commerce Manager",
      company: "TechGear",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-red-600 to-rose-600 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <h1 className="text-4xl font-bold mb-4">Partner With OCSA Pay</h1>
              <p className="text-xl mb-6">
                Grow your business by joining India's fastest-growing payment
                network
              </p>
              <div className="flex space-x-4">
                <button className="bg-white text-red-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                  Become a Partner
                </button>
                <button className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-red-500 transition">
                  Learn More
                </button>
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <div className="relative w-full max-w-md bg-white rounded-xl shadow-xl overflow-hidden p-6">
                <div className="flex items-center justify-center mb-6">
                  <FaHandshake className="h-16 w-16 text-red-600" />
                </div>
                <div className="text-center text-gray-800 mb-6">
                  <h2 className="text-2xl font-bold mb-2">
                    Join 100,000+ Businesses
                  </h2>
                  <p className="text-gray-600">
                    That trust OCSA Pay for their payment needs
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center p-3 bg-red-50 rounded-lg">
                    <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center mr-4">
                      <span className="text-red-600 font-bold">1</span>
                    </div>
                    <p className="text-gray-700">Register your business</p>
                  </div>
                  <div className="flex items-center p-3 bg-red-50 rounded-lg">
                    <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center mr-4">
                      <span className="text-red-600 font-bold">2</span>
                    </div>
                    <p className="text-gray-700">Complete verification</p>
                  </div>
                  <div className="flex items-center p-3 bg-red-50 rounded-lg">
                    <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center mr-4">
                      <span className="text-red-600 font-bold">3</span>
                    </div>
                    <p className="text-gray-700">Start accepting payments</p>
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

      {/* Benefits Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Partner Benefits</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Join the OCSA Partner network and unlock a world of opportunities
            for your business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit) => (
            <div
              key={benefit.id}
              className="bg-white p-6 items-center flex flex-col justify-center text-center rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow"
            >
              <div className="mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Partner Types */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Partnership Opportunities
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Find the right partnership model that suits your business needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {partnerTypes.map((type) => (
              <div
                key={type.id}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-2/5">
                    <img
                      src={type.image}
                      alt={type.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="md:w-3/5 p-6">
                    <h3 className="text-xl font-semibold mb-2">{type.title}</h3>
                    <p className="text-gray-600 mb-4">{type.description}</p>
                    <ul className="space-y-2">
                      {type.features.map((feature, index) => (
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

      {/* Success Stories */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Partner Success Stories</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Hear from businesses that have transformed their payment experience
            with OCSA Pay.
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

      {/* Integration Section */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center">
            <div className="lg:w-1/2 mb-10 lg:mb-0">
              <h2 className="text-3xl font-bold mb-4">Easy Integration</h2>
              <p className="text-gray-600 mb-6">
                Our developer-friendly APIs and SDKs make integration a breeze.
                Get your business ready to accept OCSA Pay in just a few hours.
              </p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <svg
                      className="h-5 w-5 text-red-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h4 className="font-semibold">Ready-to-use plugins</h4>
                    <p className="text-gray-600">
                      For popular platforms like Shopify, WooCommerce, and
                      Magento
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <svg
                      className="h-5 w-5 text-red-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h4 className="font-semibold">RESTful APIs</h4>
                    <p className="text-gray-600">
                      Well-documented APIs for custom integration needs
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <svg
                      className="h-5 w-5 text-red-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h4 className="font-semibold">Mobile SDKs</h4>
                    <p className="text-gray-600">
                      Native SDKs for Android and iOS applications
                    </p>
                  </div>
                </div>
              </div>
              <button className="mt-8 bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition">
                View Documentation
              </button>
            </div>
            <div className="lg:w-1/2 pl-0 lg:pl-10">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center mb-4">
                  <div className="h-3 w-3 rounded-full bg-red-500 mr-2"></div>
                  <div className="h-3 w-3 rounded-full bg-yellow-500 mr-2"></div>
                  <div className="h-3 w-3 rounded-full bg-green-500"></div>
                </div>
                <pre className="bg-gray-900 text-green-400 p-4 rounded-md overflow-x-auto text-sm">
                  <code>
                    {`// Initialize OCSA Pay
 const ocsaPay = new OCSAPay({
  merchantId: 'YOUR_MERCHANT_ID',
  apiKey: 'YOUR_API_KEY',
  environment: 'production'
});

// Create a payment request
const paymentRequest = {
  amount: 1000.00,
  currency: 'INR',
  orderId: 'ORDER12345',
  description: 'Product purchase'
};

// Process payment
ocsaPay.createPayment(paymentRequest)
  .then(response => {
    console.log('Payment successful:', response);
  })
  .catch(error => {
    console.error('Payment failed:', error);
  });`}
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Onboarding Process */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Simple Onboarding Process</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Get started with OCSA Pay in four easy steps and begin accepting
            payments in no time.
          </p>
        </div>

        <div className="relative">
          {/* Connection line */}
          <div className="hidden md:block absolute top-24 left-0 right-0 h-1 bg-red-200 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold">
                1
              </div>
              <h3 className="text-lg font-semibold mb-2">Register</h3>
              <p className="text-gray-600">
                Create your merchant account with basic business details
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold">
                2
              </div>
              <h3 className="text-lg font-semibold mb-2">Verify</h3>
              <p className="text-gray-600">
                Complete the verification process with required documents
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold">
                3
              </div>
              <h3 className="text-lg font-semibold mb-2">Integrate</h3>
              <p className="text-gray-600">
                Connect OCSA Pay to your business using our tools
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold">
                4
              </div>
              <h3 className="text-lg font-semibold mb-2">Go Live</h3>
              <p className="text-gray-600">
                Start accepting payments and grow your business
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Partner Application CTA */}
      <div className="bg-gradient-to-r from-red-600 to-rose-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-xl overflow-hidden">
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/2 bg-red-700 p-8 flex items-center justify-center">
                <div>
                  <h2 className="text-3xl font-bold mb-4 text-white">
                    Become an OCSA Partner Today
                  </h2>
                  <p className="text-red-100 mb-6">
                    Join thousands of businesses that trust OCSA Pay for their
                    payment needs. Fill out the form to get started.
                  </p>
                  <div className="space-y-4">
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
                      <span className="text-white">No setup fees</span>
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
                      <span className="text-white">
                        Competitive transaction rates
                      </span>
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
                      <span className="text-white">Fast approval process</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="md:w-1/2 p-8 text-gray-800">
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Business Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Contact Person
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Business Type
                    </label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500">
                      <option>Retail Store</option>
                      <option>E-commerce</option>
                      <option>Restaurant</option>
                      <option>Service Provider</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-red-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-red-700 transition"
                  >
                    Submit Application
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions about the OCSA Partner program.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-6">
          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-3">
              What are the requirements to become an OCSA Partner?
            </h3>
            <p className="text-gray-600">
              To become an OCSA Partner, you need to have a registered business
              with valid documentation, a bank account, and comply with our
              terms and conditions. The specific requirements may vary based on
              your business type and location.
            </p>
          </div>

          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-3">
              How long does the approval process take?
            </h3>
            <p className="text-gray-600">
              The approval process typically takes 2-3 business days after all
              required documents are submitted. For certain business categories,
              additional verification may be required, which could extend the
              timeline.
            </p>
          </div>

          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-3">
              What are the transaction fees?
            </h3>
            <p className="text-gray-600">
              Transaction fees vary based on your business type, volume, and the
              services you use. Standard rates start at 1.5% + ₹2 per
              transaction. High-volume merchants can qualify for special
              pricing. Contact our sales team for a customized quote.
            </p>
          </div>

          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-3">
              When will I receive my settlement?
            </h3>
            <p className="text-gray-600">
              Standard settlement time is T+1 business days, meaning funds are
              transferred to your bank account the next business day after the
              transaction. Premium partners can opt for same-day or instant
              settlements for an additional fee.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OcsaPartner;
