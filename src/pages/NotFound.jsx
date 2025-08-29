import React from 'react';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center p-10 bg-white rounded-lg shadow-lg max-w-sm">
        <h1 className="text-6xl font-bold text-red-500 mb-4">404</h1>
        <h2 className="text-2xl font-semibold mb-4">Page Not Found</h2>
        <p className="text-gray-600 mb-6">The page you're looking for doesn't exist or has been moved.</p>
        <a href="/" className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition">Go to Home</a>
      </div>
    </div>
  );
};

export default NotFound;