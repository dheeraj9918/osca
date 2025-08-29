import React from 'react';

function AppDownload() {
  return (
    <div className="py-12 bg-red-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/3">
            <img
              src="/api/placeholder/300/500"
              alt="OCSA App Screenshot"
              className="max-w-full rounded-lg shadow-md border-2 border-red-200"
            />
          </div>
          <div className="md:w-2/3 md:pl-8 mt-6 md:mt-0">
            <h3 className="text-xl font-bold mb-4 text-black">
              Choose and book a seamless home appliance service experience and
              get up to ₹1500 off with the OCSA App
            </h3>

            <div className="flex space-x-4 mb-6">
              <a href="https://play.google.com/store" target="_blank" rel="noopener noreferrer">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                  alt="Get it on Google Play"
                  className="h-12 rounded-md hover:shadow-md transition-all duration-300"
                />
              </a>
              <a href="https://www.apple.com/in/app-store/" target="_blank" rel="noopener noreferrer">
                <img
                  src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                  alt="Download on the App Store"
                  className="h-12 rounded-md hover:shadow-md transition-all duration-300"
                />
              </a>
            </div>

            <div className="flex space-x-4 items-center">
              <div className="flex items-center bg-white rounded-md border border-red-200 px-3 py-2">
                <span className="text-gray-500 mr-2">🇮🇳</span>
                <input 
                  type="text" 
                  placeholder="Mobile Number"
                  className="outline-none text-gray-800" 
                />
              </div>
              <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md transition-all duration-300">
                GET APP LINK
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t-2 border-red-100 pt-8">
          <h3 className="text-2xl font-bold mb-4 text-red-800">Original Spare Parts</h3>
          <p className="text-red-600">Extended Warranty with OCSA</p>
        </div>
      </div>
    </div>
  );
}

export default AppDownload;
