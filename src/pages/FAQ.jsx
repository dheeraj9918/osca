import React from 'react';

const FAQ = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-8">Frequently Asked Questions (FAQ)</h1>
      
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
              1. What is OCSA Private Limited?
            </h2>
            <p className="text-gray-600">
              OCSA Private Limited is India's leading provider of home appliance services, offering a range of repair, maintenance, and installation services for various household appliances.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
              2. How can I contact OCSA for service?
            </h2>
            <p className="text-gray-600">
              You can contact us through our website by filling out the contact form, calling our helpline at 1800-XXX-XXXX, or emailing us at info@ocsa.in. Alternatively, you can download our app for quicker access to services.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
              3. What types of appliances do you repair?
            </h2>
            <p className="text-gray-600">
              We offer repair services for a variety of home appliances, including refrigerators, washing machines, microwaves, air conditioners, water purifiers, and many more. For a full list of services, visit our services page.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
              4. How do I book a service appointment?
            </h2>
            <p className="text-gray-600">
              You can book a service appointment by calling our helpline, submitting a request via the OCSA website, or using our mobile app. Simply choose the service type and provide the necessary details.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
              5. Is there a warranty on services provided?
            </h2>
            <p className="text-gray-600">
              Yes, we provide a warranty on the services we perform. The warranty period may vary depending on the type of service, but we ensure that your appliances are covered for a reasonable duration after repairs or installations.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
              6. What payment methods are accepted?
            </h2>
            <p className="text-gray-600">
              We accept a variety of payment methods, including credit/debit cards, net banking, wallets, and cash on service completion.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
              7. How can I track the status of my service request?
            </h2>
            <p className="text-gray-600">
              You can track the status of your service request by logging into your account on our website or app. We provide real-time updates and notifications regarding the progress of your service.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
              8. Can I cancel or reschedule my service appointment?
            </h2>
            <p className="text-gray-600">
              Yes, you can cancel or reschedule your appointment by contacting our customer support team through phone or email. Please inform us at least 24 hours in advance to avoid any cancellation charges.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
