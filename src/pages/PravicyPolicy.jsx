import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-8">Privacy Policy</h1>
      
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold mb-4">Introduction</h2>
        <p className="text-gray-600 mb-4">
          At OCSA Private Limited, we respect your privacy and are committed to protecting the personal information you share with us. This Privacy Policy explains how we collect, use, and protect your data.
        </p>

        <h2 className="text-2xl font-semibold mb-4">Information We Collect</h2>
        <p className="text-gray-600 mb-4">
          We may collect the following types of personal information:
        </p>
        <ul className="list-disc pl-6 text-gray-600 mb-4">
          <li>Contact information (e.g., name, email address, phone number)</li>
          <li>Device information (e.g., IP address, browser type)</li>
          <li>Usage data (e.g., pages visited, time spent on our site)</li>
        </ul>

        <h2 className="text-2xl font-semibold mb-4">How We Use Your Information</h2>
        <p className="text-gray-600 mb-4">
          The personal information we collect is used for:
        </p>
        <ul className="list-disc pl-6 text-gray-600 mb-4">
          <li>Providing our services and products</li>
          <li>Improving the user experience</li>
          <li>Communicating with you regarding your inquiries or services</li>
          <li>Marketing and promotional purposes (with your consent)</li>
        </ul>

        <h2 className="text-2xl font-semibold mb-4">Data Protection</h2>
        <p className="text-gray-600 mb-4">
          We implement security measures to protect your personal data from unauthorized access, alteration, disclosure, or destruction. However, please note that no method of transmission over the internet or electronic storage is 100% secure.
        </p>

        <h2 className="text-2xl font-semibold mb-4">Third-Party Services</h2>
        <p className="text-gray-600 mb-4">
          We may use third-party services, such as analytics or payment processors, to help us operate our services. These third parties may have access to your personal information to perform their functions but are not permitted to use it for other purposes.
        </p>

        <h2 className="text-2xl font-semibold mb-4">Your Rights</h2>
        <p className="text-gray-600 mb-4">
          You have the right to access, update, or delete your personal information. You can also withdraw your consent for us to use your information for marketing purposes at any time.
        </p>

        <h2 className="text-2xl font-semibold mb-4">Changes to This Privacy Policy</h2>
        <p className="text-gray-600 mb-4">
          We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated "Effective Date" at the top.
        </p>

        <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
        <p className="text-gray-600 mb-4">
          If you have any questions or concerns about this Privacy Policy, please contact us at:
        </p>
        <p className="text-gray-600">
          <strong>Email:</strong> info@ocsa.in
        </p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
