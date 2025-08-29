import React from "react";
import { Wallet, CreditCard, DollarSign, Send, ArrowDownToLine, HistoryIcon, Shield } from "lucide-react";

const WalletPage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <header className="bg-red-600 text-white p-6 shadow-lg">
        <div className="container mx-auto flex items-center space-x-3">
          <Wallet className="h-7 w-7" />
          <h1 className="text-2xl font-bold tracking-tight">OCSA Wallet</h1>
        </div>
      </header>

      <main className="container mx-auto p-6 flex-1">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Manage your digital wallet with ease</h2>
            <p className="text-gray-600 text-lg">All your transactions in one secure place</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 mb-8 border border-gray-100">
            <div className="flex items-center justify-between border-b pb-6 mb-6">
              <div className="flex items-center space-x-3">
                <DollarSign className="h-6 w-6 text-red-600" />
                <h3 className="text-xl font-medium text-gray-700">Wallet Balance</h3>
              </div>
              <span className="text-3xl font-bold text-red-700">₹ 5,000</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 rounded-xl p-5 hover:bg-gray-100 transition cursor-pointer border border-gray-200 hover:border-red-200 hover:shadow-md">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="bg-red-100 p-3 rounded-full">
                      <CreditCard className="h-6 w-6 text-red-600" />
                    </div>
                    <span className="font-medium text-lg">Add Money</span>
                  </div>
                  <button className="bg-red-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition shadow-sm">
                    Add
                  </button>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-5 hover:bg-gray-100 transition cursor-pointer border border-gray-200 hover:border-red-200 hover:shadow-md">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="bg-red-100 p-3 rounded-full">
                      <Send className="h-6 w-6 text-red-600" />
                    </div>
                    <span className="font-medium text-lg">Send Money</span>
                  </div>
                  <button className="bg-red-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition shadow-sm">
                    Send
                  </button>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-5 hover:bg-gray-100 transition cursor-pointer border border-gray-200 hover:border-red-200 hover:shadow-md">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="bg-red-100 p-3 rounded-full">
                      <HistoryIcon className="h-6 w-6 text-red-600" />
                    </div>
                    <span className="font-medium text-lg">Transaction History</span>
                  </div>
                  <button className="bg-red-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition shadow-sm">
                    View
                  </button>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-5 hover:bg-gray-100 transition cursor-pointer border border-gray-200 hover:border-red-200 hover:shadow-md">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="bg-red-100 p-3 rounded-full">
                      <ArrowDownToLine className="h-6 w-6 text-red-600" />
                    </div>
                    <span className="font-medium text-lg">Withdraw</span>
                  </div>
                  <button className="bg-red-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition shadow-sm">
                    Withdraw
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-red-50 rounded-xl p-6 text-center border border-red-100 shadow-md">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <Shield className="h-6 w-6 text-red-600" />
              <span className="font-semibold text-xl text-red-800">OCSA Wallet - Secure & Fast Digital Payments</span>
            </div>
            <p className="text-md text-red-600">Protected with bank-grade encryption and 24/7 monitoring</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default WalletPage;