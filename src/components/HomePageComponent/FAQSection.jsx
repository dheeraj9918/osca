import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "What is included in a general appliance service at OCSA?",
      answer:
        "Our general service includes a thorough inspection of your appliance, cleaning, part replacement if needed, and performance optimization to ensure your appliance works efficiently.",
    },
    {
      question: "How do I book a service with OCSA?",
      answer:
        "You can book through our website, mobile app, or call our customer care number.",
    },
    {
      question: "Do you offer free home visits?",
      answer: "Yes, we offer free home visits for all services booked.",
    },
    {
      question: "How do you ensure the use of genuine parts for replacements?",
      answer:
        "We source parts directly from authorized dealers and provide warranty on all parts.",
    },
    {
      question: "What is the OCSA SOS helpline number for emergencies?",
      answer:
        "You can call our 24/7 emergency helpline at 1800-XXX-XXXX for immediate assistance.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-red-700">
          Common Home Appliance Service Questions
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-red-200 rounded-lg overflow-hidden">
              <button 
                onClick={() => toggleFAQ(index)}
                className={`p-4 w-full flex justify-between items-center font-medium text-left ${
                  openIndex === index ? 'bg-red-600 text-white' : 'bg-red-100 text-red-900'
                }`}
              >
                {faq.question}
                {openIndex === index ? 
                  <ChevronUp size={20} className="text-white" /> : 
                  <ChevronDown size={20} className="text-red-700" />
                }
              </button>
              {openIndex === index && (
                <div className="bg-white p-4 border-t border-red-200">
                  <p className="text-red-900">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-6 text-red-700">Download OCSA App</h3>
      </div>
    </div>
  );
}