import React from "react";
import { Link } from "react-router-dom";
import { 
  ShoppingCart, Bookmark, Wallet, HelpCircle, 
  PhoneCall, Briefcase, FileText, BookOpen, 
  MessageSquare, ChevronRight
} from "lucide-react";

function MoreMenu() {
  const menuItems = [
    { path: "/cart", icon: <ShoppingCart size={20} />, label: "Cart" },
    { path: "/bookings", icon: <Bookmark size={20} />, label: "My Bookings" },
    { path: "/wallet", icon: <Wallet size={20} />, label: "OCSA Wallet" },
    { path: "/help", icon: <HelpCircle size={20} />, label: "Help Center" },
    { path: "/contact", icon: <PhoneCall size={20} />, label: "Contact Us" },
    { path: "/career", icon: <Briefcase size={20} />, label: "Career" },
    { path: "/terms", icon: <FileText size={20} />, label: "Terms & Conditions" },
    { path: "/privacy", icon: <FileText size={20} />, label: "Privacy Policy" },
    { path: "/faq", icon: <BookOpen size={20} />, label: "FAQ" },
  ];

  return (
    <div className="p-6 bg-red-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-red-800 flex items-center">
        <MessageSquare className="mr-2" size={24} />
        More Options
      </h1>
      <div className="grid grid-cols-1 gap-3">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className="flex items-center justify-between p-4 bg-white rounded-lg shadow-md hover:bg-red-50 transition-colors duration-200 border-l-4 border-red-600"
          >
            <div className="flex items-center">
              <span className="mr-4 text-red-600 bg-red-100 p-2 rounded-full">{item.icon}</span>
              <span className="font-medium text-gray-800">{item.label}</span>
            </div>
            <ChevronRight size={18} className="text-red-400" />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default MoreMenu;