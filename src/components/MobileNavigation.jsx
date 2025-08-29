import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Search, ShoppingBag, User, Menu } from 'lucide-react';

export default function MobileNavigation() {
  const location = useLocation();
  const [isMobile, setIsMobile] = useState(false);
  
  // Check if current path matches the nav item
  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  // Check if the screen is mobile sized
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    // Initial check
    checkIfMobile();
    
    // Add event listener for resize
    window.addEventListener('resize', checkIfMobile);
    
    // Clean up event listener
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);

  const navItems = [
    { 
      path: '/', 
      label: 'Home', 
      icon: <Home size={20} /> 
    },
    { 
      path: '/services', 
      label: 'Services', 
      icon: <Search size={20} /> 
    },
    { 
      path: '/products', 
      label: 'Products', 
      icon: <ShoppingBag size={20} /> 
    },
    { 
      path: '/auth', 
      label: 'Account', 
      icon: <User size={20} /> 
    },
    { 
      path: '/more', 
      label: 'More', 
      icon: <Menu size={20} /> 
    }
  ];

  // If not mobile, don't render the navigation bar
  if (!isMobile) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-red-600 shadow-lg z-50">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center justify-center w-full h-full ${
              isActive(item.path) 
                ? 'bg-white text-red-600' 
                : 'text-white'
            }`}
          >
            {item.icon}
            <span className="text-xs mt-1">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}