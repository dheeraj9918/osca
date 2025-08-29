import React, { useState } from 'react';

const HelpCenter = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('getting-started');
  const [expandedFaqs, setExpandedFaqs] = useState([]);

  // Categories for help topics
  const categories = [
    { id: 'getting-started', name: 'Getting Started' },
    { id: 'services', name: 'Our Services' },
    { id: 'booking', name: 'Booking Process' },
    { id: 'payment', name: 'Payments & Billing' },
    { id: 'technical', name: 'Technical Support' },
    { id: 'account', name: 'Account Management' },
  ];

  // FAQ data
  const faqs = {
    'getting-started': [
      {
        id: 'gs1',
        question: 'How do I register for OCSA services?',
        answer: 'To register for OCSA services, download the OCSA app from the Play Store or App Store, then click on "Register" and follow the simple sign-up process. Alternatively, you can register on our website by clicking the "Sign Up" button in the top right corner.'
      },
      {
        id: 'gs2',
        question: 'What areas does OCSA currently service?',
        answer: 'OCSA currently provides services in major metropolitan cities across India including Delhi NCR, Mumbai, Bangalore, Hyderabad, Chennai, Kolkata, Pune, and Ahmedabad. We are continuously expanding to new locations.'
      },
      {
        id: 'gs3',
        question: 'What is the OCSA Wallet?',
        answer: 'OCSA Wallet is our in-app payment system that allows you to store money for quick and easy payments. You can add money to your wallet using UPI, credit/debit cards, or net banking. Using the wallet for payments often provides additional discounts on services.'
      }
    ],
    'services': [
      {
        id: 'sv1',
        question: 'What appliances does OCSA service?',
        answer: 'OCSA services a wide range of home appliances including air conditioners, refrigerators, washing machines, LED TVs, microwave ovens, fans, coolers, water heaters, inverters, chimney, mixers, irons, and many more electronic and electrical appliances.'
      },
      {
        id: 'sv2', 
        question: 'Do you offer warranty on your services?',
        answer: "Yes, all our repair services come with a standard 30-day service warranty. For part replacements, the warranty period depends on the manufacturer's warranty for that specific part, typically ranging from 3 months to 1 year."
      },
      {
        id: 'sv3',
        question: 'How do I book an emergency service?',
        answer: 'For emergency services, you can use our app or website and select the "Emergency Service" option while booking. Alternatively, you can call our 24/7 customer support number for immediate assistance. Emergency services typically have a higher priority and may include an additional service charge.'
      }
    ],
    'booking': [
      {
        id: 'bk1',
        question: 'How can I schedule a service appointment?',
        answer: 'You can schedule a service appointment through our mobile app, website, or by calling our customer service number. Select the required service, choose your preferred date and time slot, and confirm your booking. You will receive a confirmation message with your booking details.'
      },
      {
        id: 'bk2',
        question: 'Can I reschedule or cancel my booking?',
        answer: 'Yes, you can reschedule or cancel your booking through the app or website up to 2 hours before the scheduled service time without any charges. For cancellations made less than 2 hours before the appointment, a nominal cancellation fee may apply.'
      },
      {
        id: 'bk3',
        question: 'How do I track my service technician?',
        answer: "Once your service technician is assigned and on the way, you can track their location in real-time through our app. You will also receive SMS notifications with the estimated arrival time and the technician's contact details."
      }
    ],
    'payment': [
      {
        id: 'py1',
        question: 'What payment methods do you accept?',
        answer: 'We accept multiple payment methods including OCSA Wallet, UPI, credit/debit cards, net banking, and cash on delivery. For regular customers, we also offer the option to pay later for trusted customers based on their service history.'
      },
      {
        id: 'py2',
        question: 'How do I get an invoice for my service?',
        answer: 'An electronic invoice is automatically generated and sent to your registered email address after the service is completed and payment is processed. You can also download your invoice from the "My Bookings" section in the app or website.'
      },
      {
        id: 'py3',
        question: 'Do you offer any membership plans or discounts?',
        answer: 'Yes, we offer several membership plans like OCSA Premium and OCSA Pro that provide discounted rates, priority scheduling, and free services. We also run seasonal promotions and special discounts for first-time users. Check the "Offers" section in our app for current deals.'
      }
    ],
    'technical': [
      {
        id: 'tc1',
        question: 'My appliance is still not working after the service. What should I do?',
        answer: 'If your appliance is not working properly after service, please report the issue immediately through our app/website under "My Bookings" or call our customer support. We will arrange for a follow-up service at no additional cost within our warranty period.'
      },
      {
        id: 'tc2',
        question: 'How can I check if spare parts are available for my appliance?',
        answer: 'Our technicians carry common spare parts with them. For specific or rare parts, you can check availability by entering your appliance model number in our app or website under "Spare Parts" section. If parts are not immediately available, we will inform you about the estimated time for procurement.'
      },
      {
        id: 'tc3',
        question: 'Do you provide installation services for new appliances?',
        answer: 'Yes, we provide professional installation services for new appliances. You can book an installation service through our app or website by selecting "New Installation" under the specific appliance category. We also offer combo packages if you purchase appliances through our partnered retailers.'
      }
    ],
    'account': [
      {
        id: 'ac1',
        question: 'How do I update my contact information?',
        answer: 'You can update your contact information by logging into your account on the app or website, then navigating to "My Profile" or "Account Settings." From there, you can edit your phone number, email, and address details.'
      },
      {
        id: 'ac2',
        question: 'How can I see my service history?',
        answer: 'Your complete service history is available in the "My Bookings" or "Service History" section of your account. This includes details of past services, technician information, payments made, and warranty information for each service.'
      },
      {
        id: 'ac3',
        question: 'How do I delete my account?',
        answer: 'To delete your account, please go to "Account Settings" and select "Delete Account." Alternatively, you can contact our customer support for assistance. Please note that deleting your account will remove all your personal information and service history from our system.'
      }
    ]
  };

  // Toggle FAQ expansion
  const toggleFaq = (faqId) => {
    if (expandedFaqs.includes(faqId)) {
      setExpandedFaqs(expandedFaqs.filter(id => id !== faqId));
    } else {
      setExpandedFaqs([...expandedFaqs, faqId]);
    }
  };

  // Filter FAQs based on search query
  const filteredFaqs = searchQuery.trim() !== '' 
    ? Object.values(faqs).flat().filter(faq => 
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : faqs[activeCategory];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-700 to-red-900 text-white py-12 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">OCSA Help Center</h1>
          <p className="text-lg mb-8">Find answers to your questions about our services</p>
          <div className="relative max-w-2xl mx-auto">
            <input
              type="text"
              placeholder="Search for help..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full p-4 pl-12 bg-white rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <div className="absolute left-4 top-4 text-gray-400">
              {/* Search icon would go here */}
              🔍
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Category Sidebar */}
          <div className="md:w-1/4">
            <div className="bg-white rounded-lg shadow-md p-4 sticky top-4">
              <h2 className="text-xl font-bold mb-4 text-gray-800">Help Categories</h2>
              <nav>
                <ul className="space-y-2">
                  {categories.map(category => (
                    <li key={category.id}>
                      <button
                        className={`w-full text-left px-4 py-2 rounded-md ${
                          activeCategory === category.id
                            ? 'bg-red-100 text-red-700 font-medium'
                            : 'hover:bg-gray-100'
                        }`}
                        onClick={() => {
                          setActiveCategory(category.id);
                          setSearchQuery('');
                        }}
                      >
                        {category.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
              
              <div className="mt-8 p-4 bg-red-50 rounded-lg">
                <h3 className="font-bold text-gray-800 mb-2">Need more help?</h3>
                <p className="text-sm text-gray-600 mb-4">Our customer support team is available 24/7 to assist you.</p>
                <button className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700">
                  Contact Support
                </button>
              </div>
            </div>
          </div>
          
          {/* FAQ Content */}
          <div className="md:w-3/4">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold mb-6 text-gray-800">
                {searchQuery.trim() !== '' 
                  ? 'Search Results' 
                  : categories.find(cat => cat.id === activeCategory)?.name || 'FAQs'}
              </h2>
              
              {filteredFaqs.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-500 mb-4">No results found for "{searchQuery}"</p>
                  <p className="text-sm">Try a different search term or browse our help categories</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredFaqs.map(faq => (
                    <div 
                      key={faq.id} 
                      className="border border-gray-200 rounded-lg overflow-hidden"
                    >
                      <button
                        className="w-full text-left p-4 flex justify-between items-center bg-gray-50 hover:bg-gray-100"
                        onClick={() => toggleFaq(faq.id)}
                      >
                        <span className="font-medium">{faq.question}</span>
                        <span>{expandedFaqs.includes(faq.id) ? '−' : '+'}</span>
                      </button>
                      {expandedFaqs.includes(faq.id) && (
                        <div className="p-4 bg-white">
                          <p className="text-gray-700">{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
              
              {/* Contact Card */}
              <div className="mt-12 bg-gray-50 rounded-lg p-6 border border-gray-200">
                <h3 className="text-xl font-bold mb-2">Still have questions?</h3>
                <p className="mb-4">Our customer service team is ready to help you with any queries.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center p-3 bg-white rounded border border-gray-200">
                    <div className="mr-3 text-2xl">📱</div>
                    <div>
                      <p className="text-sm text-gray-500">Call us at</p>
                      <p className="font-medium">1800-XXX-XXXX</p>
                    </div>
                  </div>
                  <div className="flex items-center p-3 bg-white rounded border border-gray-200">
                    <div className="mr-3 text-2xl">✉️</div>
                    <div>
                      <p className="text-sm text-gray-500">Email us at</p>
                      <p className="font-medium">support@ocsa.in</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Quick Help Guides */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold mb-4 text-gray-800">Video Tutorials</h3>
                <p className="text-gray-600 mb-4">Watch helpful guides on how to use our services</p>
                <ul className="space-y-3">
                  <li className="flex items-center text-red-600 hover:underline">
                    <span className="mr-2">▶️</span>
                    How to book a service
                  </li>
                  <li className="flex items-center text-red-600 hover:underline">
                    <span className="mr-2">▶️</span>
                    Using OCSA Pay wallet
                  </li>
                  <li className="flex items-center text-red-600 hover:underline">
                    <span className="mr-2">▶️</span>
                    Tracking your technician
                  </li>
                </ul>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold mb-4 text-gray-800">Popular Articles</h3>
                <p className="text-gray-600 mb-4">Most frequently read help articles</p>
                <ul className="space-y-3">
                  <li className="flex items-center text-red-600 hover:underline">
                    <span className="mr-2">📄</span>
                    Appliance maintenance tips
                  </li>
                  <li className="flex items-center text-red-600 hover:underline">
                    <span className="mr-2">📄</span>
                    Choosing the right service plan
                  </li>
                  <li className="flex items-center text-red-600 hover:underline">
                    <span className="mr-2">📄</span>
                    Understanding your invoice
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer
      <footer className="bg-red-800 text-white py-8 px-4 mt-12">
        <div className="container mx-auto max-w-6xl text-center">
          <p className="mb-2">www.ocsa.in</p>
          <p className="font-medium mb-4">Save ur money save ur time</p>
          <p className="text-sm opacity-75">© 2025 OCSA PRIVATE LIMITED - All Rights Reserved</p>
        </div>
      </footer> */}
    </div>
  );
};

export default HelpCenter;