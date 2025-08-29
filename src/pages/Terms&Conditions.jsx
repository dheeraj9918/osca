import React from 'react';

const TermsConditions = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="max-w-5xl bg-white shadow-lg rounded-2xl p-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">Terms & Conditions</h1>
        <p className="text-gray-600 mb-4 text-lg">
          Welcome to our website. By accessing or using our service, you agree to be bound by the following terms and conditions.
        </p>
        
        <section className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">1. Introduction</h2>
          <p className="text-gray-600">
            These terms and conditions govern your use of our website and services. Please read them carefully before using our platform.
          </p>
        </section>
        
        <section className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">2. User Obligations</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>You must be at least 18 years old to use our services.</li>
            <li>You agree not to use the website for any illegal activities.</li>
            <li>Your account must be kept secure, and you are responsible for any activity under your account.</li>
          </ul>
        </section>
        
        <section className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">3. Privacy Policy</h2>
          <p className="text-gray-600">
            Your privacy is important to us. Please review our privacy policy to understand how we collect, use, and protect your data.
          </p>
        </section>
        
        <section className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">4. Limitation of Liability</h2>
          <p className="text-gray-600">
            We are not responsible for any damages or losses resulting from your use of our services. Use at your own risk.
          </p>
        </section>
        
        <section className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">5. Changes to Terms</h2>
          <p className="text-gray-600">
            We reserve the right to modify these terms at any time. Any changes will be updated on this page.
          </p>
        </section>
        
        <p className="text-gray-600 mt-6 text-center">
          If you do not agree to any part of these terms, please do not use our services.
        </p>
      </div>
    </div>
  );
};

export default TermsConditions;