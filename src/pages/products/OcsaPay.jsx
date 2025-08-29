// OCSAPay.jsx
import React from "react";
import {
  FaWallet,
  FaCreditCard,
  FaMobileAlt,
  FaShieldAlt,
  FaHistory,
  FaMoneyBillWave,
} from "react-icons/fa";
import Contact from "../Contact";

const OCSAPay = () => {
  // Features list
  const features = [
    {
      id: 1,
      title: "Secure Payments",
      description:
        "End-to-end encryption for all transactions with multi-factor authentication.",
      icon: <FaShieldAlt className="h-8 w-8 text-pink-600" />,
    },
    {
      id: 2,
      title: "Instant Transfers",
      description:
        "Send money instantly to friends, family, or merchants with zero fees.",
      icon: <FaMobileAlt className="h-8 w-8 text-pink-600" />,
    },
    {
      id: 3,
      title: "Bill Payments",
      description:
        "Pay all your utility bills, recharges, and subscriptions in one place.",
      icon: <FaMoneyBillWave className="h-8 w-8 text-pink-600" />,
    },
    {
      id: 4,
      title: "Rewards & Cashback",
      description:
        "Earn points and cashback on every transaction you make through OCSA Pay.",
      icon: <FaCreditCard className="h-8 w-8 text-pink-600" />,
    },
  ];

  // Transaction types
  const transactionTypes = [
    {
      id: 1,
      title: "Mobile Recharge",
      description: "Recharge prepaid mobile across all operators",
      image: "https://img.freepik.com/free-photo/man-wearing-t-shirt-gesturing_23-2149393662.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
    },
    {
      id: 2,
      title: "Utility Bills",
      description: "Pay electricity, water, gas and other utility bills",
      image: "https://img.freepik.com/free-photo/asian-woman-working-through-paperwork_53876-138148.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
    },
    {
      id: 3,
      title: "Merchant Payments",
      description: "Pay at stores and online with OCSA Pay QR",
      image: "https://img.freepik.com/free-vector/credit-card-landing-page-payment-concept_23-2148298750.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
    },
    {
      id: 4,
      title: "Money Transfer",
      description: "Send money instantly to any bank account",
      image: "https://img.freepik.com/free-vector/payment-transfer-mobile-phones_1133-384.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
    },
  ];

  // Testimonials
  const testimonials = [
    {
      id: 1,
      name: "Priya Sharma",
      review:
        "Using OCSA Pay has made managing my monthly bills so much easier. The reminders and automatic payments save me time and late fees!",
      avatar: "https://img.freepik.com/free-photo/brunette-girl-walking-through-park-autumn_1157-17764.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      rating: 5,
    },
    {
      id: 2,
      name: "Rahul Patel",
      review:
        "I love the cashback rewards on OCSA Pay. I've earned back significant amounts just by paying my regular bills through the app.",
      avatar: "https://img.freepik.com/free-photo/business-man-curly-cute-handsome-guy-black-suit-close-up-smiling_140725-162638.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      rating: 5,
    },
    {
      id: 3,
      name: "Neha Singh",
      review:
        "The interface is intuitive and transfers are truly instant. Customer support resolved my one issue within minutes.",
      avatar: "https://img.freepik.com/free-photo/business-man-curly-cute-handsome-guy-black-suit-close-up-smiling_140725-162638.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      rating: 4,
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-pink-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <h1 className="text-4xl font-bold mb-4">OCSA Pay Wallet</h1>
              <p className="text-xl mb-6">
                The secure, fast, and rewarding way to manage all your payments
                in one place
              </p>
              <div className="flex space-x-4">
                <button className="bg-white text-pink-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                  Download App
                </button>
                <button className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-pink-500 transition">
                  Learn More
                </button>
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <div className="relative w-64 h-96 bg-white rounded-3xl shadow-xl overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-16 bg-pink-600"></div>
                <div className="absolute top-20 left-4 right-4 bottom-4 bg-gray-100 rounded-lg p-4">
                  <div className="flex justify-between mb-6">
                    <div>
                      <p className="text-gray-500 text-xs">Wallet Balance</p>
                      <p className="text-black font-bold text-2xl">₹12,580</p>
                    </div>
                    <FaWallet className="h-8 w-8 text-pink-600" />
                  </div>
                  <div className="space-y-3">
                    <div className="bg-white p-3 rounded-lg flex justify-between items-center">
                      <span className="text-gray-800 font-medium">
                        Add Money
                      </span>
                      <span className="text-pink-600">+</span>
                    </div>
                    <div className="bg-white p-3 rounded-lg flex justify-between items-center">
                      <span className="text-gray-800 font-medium">
                        Pay Bills
                      </span>
                      <span className="text-pink-600">→</span>
                    </div>
                    <div className="bg-white p-3 rounded-lg flex justify-between items-center">
                      <span className="text-gray-800 font-medium">
                        Send Money
                      </span>
                      <span className="text-pink-600">→</span>
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-pink-600 text-white text-center py-3 rounded-lg font-medium">
                      Scan & Pay
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">
            Features That Make Your Life Easier
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            OCSA Pay combines security, convenience, and rewards to offer you
            the best digital payment experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="bg-white p-6 text-center items-center flex flex-col justify-center rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How OCSA Pay Works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Get started with OCSA Pay in three simple steps and enjoy seamless
              digital payments.
            </p>
          </div>

          <div className="flex flex-col md:flex-row justify-center items-center space-y-8 md:space-y-0 md:space-x-12">
            <div className="flex flex-col items-center max-w-xs text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-pink-600 font-bold text-xl">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Download the App</h3>
              <p className="text-gray-600">
                Get the OCSA Pay app from Google Play or App Store
              </p>
            </div>

            <div className="flex flex-col items-center max-w-xs text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-pink-600 font-bold text-xl">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Link Your Account</h3>
              <p className="text-gray-600">
                Connect your bank account or cards securely
              </p>
            </div>

            <div className="flex flex-col items-center max-w-xs text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-pink-600 font-bold text-xl">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Start Transacting</h3>
              <p className="text-gray-600">
                Pay bills, send money, and earn rewards instantly
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Transaction Types */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">
            Everything You Can Pay For
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            From bill payments to money transfers, OCSA Pay handles all your
            transaction needs in one secure platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {transactionTypes.map((type) => (
            <div
              key={type.id}
              className="rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
            >
              <img
                src={type.image}
                alt={type.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-2">{type.title}</h3>
                <p className="text-gray-600">{type.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">What Our Users Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Join thousands of satisfied users who have made OCSA Pay their
              preferred payment solution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white p-6 rounded-lg shadow-md"
              >
                <div className="flex items-center mb-4">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <svg
                      key={index}
                      xmlns="http://www.w3.org/2000/svg"
                      className={`h-5 w-5 ${
                        index < testimonial.rating
                          ? "text-yellow-400"
                          : "text-gray-300"
                      }`}
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 mb-4">"{testimonial.review}"</p>
                <div className="flex items-center">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full mr-3"
                  />
                  <span className="font-semibold">{testimonial.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Download CTA */}
      <div className="bg-gradient-to-r from-pink-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Download the OCSA Pay app now and experience the future of digital
            payments.
          </p>
          <div className="flex justify-center space-x-4">
            <button className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 mr-2"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M17.5639 12.0898C17.5467 9.32104 19.8397 7.86314 19.931 7.80617C18.4791 5.61516 16.1745 5.3 15.3722 5.28273C13.4282 5.08338 11.55 6.42881 10.5614 6.42881C9.55227 6.42881 8.0164 5.30242 6.3693 5.33807C4.25273 5.37276 2.2975 6.51687 1.22785 8.27768C-0.984977 11.8685 0.699099 17.1293 2.8081 19.8411C3.86345 21.166 5.09308 22.6531 6.68729 22.5881C8.23945 22.5184 8.83484 21.5834 10.6982 21.5834C12.5461 21.5834 13.1024 22.5881 14.7254 22.5456C16.3945 22.5174 17.4443 21.1864 18.4618 19.8506C19.6811 18.3163 20.1667 16.8142 20.1829 16.7407C20.1454 16.7286 17.5834 15.6854 17.5639 12.0898Z" />
                <path d="M14.6183 3.63498C15.4693 2.60535 16.0345 1.19877 15.8733 0C14.6417 0.0539209 13.118 0.810947 12.2331 1.81772C11.4518 2.71246 10.7662 4.16744 10.9461 5.32958C12.3394 5.43396 13.7335 4.64608 14.6183 3.63498Z" />
              </svg>
              App Store
            </button>
            <button className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 mr-2"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M3.18727 20.5132C2.88536 20.1145 2.6662 19.6629 2.53631 19.1823C2.40641 18.7018 2.3678 18.2008 2.42288 17.7057C2.47797 17.2106 2.62547 16.7309 2.8575 16.2923C3.08953 15.8537 3.40125 15.4642 3.77568 15.146C4.15011 14.8278 4.58035 14.5856 5.04403 14.4332C5.50771 14.2809 5.99727 14.2214 6.4863 14.258C6.97533 14.2947 7.45047 14.4268 7.88713 14.6463C8.32379 14.8659 8.71358 15.1685 9.03461 15.5371L7.63461 16.9371C7.46054 16.7528 7.24951 16.6043 7.01577 16.5009C6.78204 16.3975 6.53033 16.3411 6.27461 16.3352C6.01889 16.3293 5.76471 16.374 5.52637 16.4666C5.28802 16.5591 5.07026 16.6976 4.88777 16.8734C4.70527 17.0493 4.56091 17.2593 4.46317 17.4916C4.36543 17.7239 4.31655 17.9741 4.32002 18.2265C4.32349 18.4789 4.37924 18.7273 4.48306 18.9566C4.58689 19.1859 4.73663 19.3917 4.92367 19.5622C5.11071 19.7326 5.33302 19.8646 5.57637 19.9509C5.81971 20.0372 6.0789 20.0761 6.33647 20.0648C6.59405 20.0535 6.84753 19.9924 7.08158 19.8851C7.31564 19.7778 7.5268 19.6264 7.70294 19.4402L9.10294 20.8402C8.76903 21.1869 8.3708 21.4668 7.93162 21.6657C7.49243 21.8646 7.0199 21.9791 6.54228 22.002C6.06465 22.0249 5.58649 21.9557 5.13631 21.799C4.68613 21.6422 4.27169 21.4005 3.9151 21.0867C3.55851 20.773 3.26436 20.3936 3.04727 19.9725L3.18727 20.5132ZM13.9373 20.5132C13.6351 20.1152 13.4155 19.6639 13.2852 19.1837C13.1549 18.7034 13.1158 18.2027 13.1705 17.7079C13.2251 17.213 13.372 16.7335 13.6036 16.295C13.8352 15.8565 14.1464 15.467 14.5204 15.1486C14.8944 14.8302 15.3242 14.5877 15.7876 14.4349C16.251 14.2822 16.7403 14.2222 17.2292 14.2584C17.718 14.2946 18.193 14.4261 18.6296 14.6452C19.0662 14.8642 19.456 15.1663 19.7773 15.5342L18.3773 16.9342C18.2027 16.7504 17.9914 16.6023 17.7575 16.4991C17.5236 16.396 17.2719 16.3396 17.0161 16.3337C16.7604 16.3278 16.5062 16.3723 16.2677 16.4647C16.0293 16.557 15.8114 16.6953 15.6287 16.871C15.446 17.0467 15.3014 17.2566 15.2034 17.4887C15.1055 17.7209 15.0564 17.971 15.0595 18.2233C15.0627 18.4756 15.1182 18.724 15.2217 18.9533C15.3253 19.1825 15.4747 19.3884 15.6615 19.559C15.8483 19.7296 16.0704 19.8617 16.3136 19.9481C16.5568 20.0346 16.8159 20.0737 17.0735 20.0626C17.3311 20.0516 17.5846 19.9907 17.8187 19.8837C18.0528 19.7766 18.264 19.6256 18.4403 19.4396L19.8373 20.8396C19.5049 21.1856 19.1083 21.4652 18.6709 21.6643C18.2336 21.8633 17.763 21.9783 17.2872 22.0022C16.8115 22.0261 16.3351 21.9583 15.8863 21.8033C15.4375 21.6482 15.0241 21.4084 14.6681 21.0969C14.3121 20.7853 14.0181 20.4083 13.8003 19.9895L13.9373 20.5132ZM18.1973 3.3202C18.8863 3.5372 19.5023 3.9362 19.9803 4.4732C20.0203 4.5132 20.0603 4.5532 20.0973 4.5932L10.7273 13.9632L6.72727 9.9632C8.20494 8.4892 11.8193 4.8786 13.2973 3.4032C14.6973 1.9972 16.4973 2.7502 17.2703 3.0962C17.5691 3.1418 17.8578 3.2186 18.1273 3.3252L18.1973 3.3202Z" />
              </svg>
              Google Play
            </button>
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
            Find answers to common questions about OCSA Pay and how it works.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-6">
          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-3">Is OCSA Pay secure?</h3>
            <p className="text-gray-600">
              Yes, OCSA Pay uses bank-grade security with end-to-end encryption
              for all transactions. We also implement multi-factor
              authentication and real-time fraud monitoring to keep your money
              safe.
            </p>
          </div>

          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-3">
              Are there any fees for using OCSA Pay?
            </h3>
            <p className="text-gray-600">
              OCSA Pay offers zero fees on peer-to-peer transfers and most bill
              payments. Certain premium services may have nominal charges which
              are always displayed before confirmation.
            </p>
          </div>

          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-3">
              How do I add money to my OCSA Pay wallet?
            </h3>
            <p className="text-gray-600">
              You can add money to your wallet using UPI, debit/credit cards,
              net banking, or through cash deposit at our partner outlets. The
              funds are instantly credited to your wallet.
            </p>
          </div>

          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-3">
              Can I transfer money from OCSA Pay to my bank account?
            </h3>
            <p className="text-gray-600">
              Absolutely! You can withdraw funds from your OCSA Pay wallet to
              any bank account instantly. The transfer happens within seconds
              for most banks.
            </p>
          </div>
        </div>
      </div>

      <Contact/> 
    </div>
  );
};

export default OCSAPay;