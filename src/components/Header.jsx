import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import CustomLocationSelector from "./HomePageComponent/CustomLocationSelector";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);

  const userDropdownRef = useRef(null);
  const servicesDropdownRef = useRef(null);
  const productsDropdownRef = useRef(null);
  const mobileMenuRef = useRef(null);

  // Close user dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        userDropdownRef.current &&
        !userDropdownRef.current.contains(event.target)
      ) {
        setUserDropdownOpen(false);
      }
      if (
        servicesDropdownRef.current &&
        !servicesDropdownRef.current.contains(event.target) &&
        !event.target.closest(".services-menu-item")
      ) {
        setServicesDropdownOpen(false);
      }
      if (
        productsDropdownRef.current &&
        !productsDropdownRef.current.contains(event.target) &&
        !event.target.closest(".products-menu-item")
      ) {
        setProductsDropdownOpen(false);
      }
      // Don't close mobile menu when clicking inside it
      if (
        menuOpen &&
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target) &&
        !event.target.closest(".mobile-menu-toggle")
      ) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [userDropdownRef, servicesDropdownRef, productsDropdownRef, menuOpen]);

  // Prevent body scrolling when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Services menu items data
  const servicesItems = [
    { path: "/services/home-appliances", label: "Home Appliances" },
    { path: "/services/auto-mobile", label: "Automobile Workshop" },
    { path: "/services/beauty", label: "Beauty & Salon" },
    { path: "/services/restaurant", label: "Restaurant & Fast Food" },
    { path: "/services/delivery", label: "Home Delivery Services" },
    { path: "/services/professional", label: "Professional Services" },
  ];

  // Products menu items data
  const productsItems = [
    { path: "/products/home-appliances", label: "Home Appliances Service" },
    { path: "/products/ocsapay", label: "OCSA Pay (Wallet)" },
    { path: "/products/ocsapartner", label: "OCSA Partner (Mechanic)" },
    { path: "/products/ocsashop", label: "OCSA Shop Keeper (Shopping)" },
  ];

  // User profile menu items data
  const userMenuItems = [
    { path: "/help", label: "Help Center" },
    { path: "/bookings", label: "My Bookings" },
    { path: "/wallet", label: "OCSA Wallet" },
    { path: "/logout", label: "Log out", divider: true },
  ];

  // Close menus for desktop only
  const closeDesktopMenus = () => {
    setUserDropdownOpen(false);
    setServicesDropdownOpen(false);
    setProductsDropdownOpen(false);
  };

  // Handle mobile menu item click
  const handleMobileItemClick = () => {
    // Use setTimeout to allow navigation to happen before closing the menu
    setTimeout(() => {
      setMenuOpen(false);
    }, 300);
  };

  return (
    <header className="bg-white text-gray-800 py-3 px-4 shadow-sm border-b relative z-30">
      <div className="container mx-auto flex items-center justify-between">
        {/* Logo section */}
        <div className="flex items-center">
          <Link
            to="/"
            className="flex items-center"
            onClick={closeDesktopMenus}
          >
            <div className="bg-red-600 text-white p-1 rounded">
              <span className="font-bold text-lg">OC</span>
            </div>
            <div className="ml-2">
              <span className="font-bold text-sm block leading-tight">
                OCSA
              </span>
              <span className="font-bold text-sm block leading-tight">
                PRIVATE LIMITED
              </span>
            </div>
          </Link>

          {/* Main navigation */}
          <nav className="hidden md:flex ml-8">
            <ul className="flex space-x-6">
              <li className="relative services-menu-item">
                <Link to={"/services"}>
                  {" "}
                  <button
                    onClick={() =>
                      setServicesDropdownOpen(!servicesDropdownOpen)
                    }
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    className="text-gray-600 cursor-pointer hover:text-gray-900 flex items-center focus:outline-none"
                  >
                    Services
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 ml-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                </Link>
                {servicesDropdownOpen && (
                  <ul
                    ref={servicesDropdownRef}
                    className="absolute left-0 mt-2 space-y-0 bg-white shadow-lg text-gray-800 rounded z-10 w-60"
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    {servicesItems.map((item) => (
                      <li key={item.path}>
                        <Link
                          to={item.path}
                          onClick={closeDesktopMenus}
                          className="block px-4 py-2 hover:bg-gray-100"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>

              <li className="relative products-menu-item">
                <Link to={"/products"}>
                  <button
                    onClick={() =>
                      setProductsDropdownOpen(!productsDropdownOpen)
                    }
                    onMouseEnter={() => setProductsDropdownOpen(true)}
                    className="text-gray-600 cursor-pointer hover:text-gray-900 flex items-center focus:outline-none"
                  >
                    Products
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 ml-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                </Link>
                {productsDropdownOpen && (
                  <ul
                    ref={productsDropdownRef}
                    className="absolute left-0 mt-2 space-y-0 bg-white shadow-lg text-gray-800 rounded z-10 w-60"
                    onMouseLeave={() => setProductsDropdownOpen(false)}
                  >
                    {productsItems.map((item) => (
                      <li key={item.path}>
                        <Link
                          to={item.path}
                          onClick={closeDesktopMenus}
                          className="block px-4 py-2 hover:bg-gray-100"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>

              <li>
                <Link
                  to="/career"
                  onClick={closeDesktopMenus}
                  className="text-gray-600 hover:text-gray-900"
                >
                  Career
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  onClick={closeDesktopMenus}
                  className="text-gray-600 hover:text-gray-900"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* Right section with location, search, cart and profile */}
        <div className="flex items-center space-x-4">
          <div className="hidden md:block w-64">
            <CustomLocationSelector />
          </div>

          <Link to={'/register'}>
            <button className="hidden md:block whitespace-nowrap bg-red-600 p-1.5 text-white rounded-md">Beacome a Partner</button>
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            onClick={closeDesktopMenus}
            className="text-gray-600 hover:text-gray-900"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
          </Link>

          {/* Profile with dropdown */}
          <div className="relative" ref={userDropdownRef}>
            <button
              onClick={() => setUserDropdownOpen(!userDropdownOpen)}
              className="text-gray-600 hover:text-gray-900 focus:outline-none"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </button>

            {/* User dropdown menu */}
            {userDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10">
                {userMenuItems.map((item, index) => (
                  <React.Fragment key={item.path}>
                    {item.divider && index > 0 && <hr className="my-1" />}
                    <Link
                      to={item.path}
                      onClick={closeDesktopMenus}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      {item.label}
                    </Link>
                  </React.Fragment>
                ))}
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded focus:outline-none text-gray-600 mobile-menu-toggle z-50"
            aria-label="Toggle mobile menu"
          >
            {menuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                ></path>
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 ${
          menuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMenuOpen(false)}
      ></div>

      {/* Mobile menu slide from right */}
      <div
        ref={mobileMenuRef}
        className={`fixed top-0 right-0 w-80 h-full bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        } md:hidden overflow-y-auto`}
      >
        <div className="p-4 bg-gray-50 flex items-center justify-between">
          <div className="flex items-center">
            <div className="bg-red-600 text-white p-1 rounded">
              <span className="font-bold text-lg">OC</span>
            </div>
            <div className="ml-2">
              <span className="font-bold text-sm block leading-tight">
                OCSA
              </span>
              <span className="font-bold text-sm block leading-tight">
                PRIVATE LIMITED
              </span>
            </div>
          </div>
          <button
            onClick={() => setMenuOpen(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              ></path>
            </svg>
          </button>
        </div>

        <ul className="flex flex-col p-4">
          <li className="py-2 border-b">
            <button
              onClick={() => {
                setServicesDropdownOpen(!servicesDropdownOpen);
              }}
              className="font-medium mb-1 flex items-center w-full justify-between"
            >
              Services
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`h-4 w-4 ml-1 transition-transform duration-300 ${
                  servicesDropdownOpen ? "rotate-180" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            <ul
              className={`pl-4 space-y-2 mt-2 transition-all duration-300 ${
                servicesDropdownOpen
                  ? "max-h-96 opacity-100"
                  : "max-h-0 opacity-0 overflow-hidden"
              }`}
            >
              {servicesItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={handleMobileItemClick}
                    className="block text-gray-600 hover:text-gray-900 text-sm text-left w-full py-1"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
          <li className="py-2 border-b">
            <button
              onClick={() => setProductsDropdownOpen(!productsDropdownOpen)}
              className="font-medium mb-1 flex items-center w-full justify-between"
            >
              Products
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`h-4 w-4 ml-1 transition-transform duration-300 ${
                  productsDropdownOpen ? "rotate-180" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            <ul
              className={`pl-4 space-y-2 mt-2 transition-all duration-300 ${
                productsDropdownOpen
                  ? "max-h-96 opacity-100"
                  : "max-h-0 opacity-0 overflow-hidden"
              }`}
            >
              {productsItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={handleMobileItemClick}
                    className="block text-gray-600 hover:text-gray-900 text-sm text-left w-full py-1"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
          <li className="py-2 border-b">
            <Link
              to="/career"
              onClick={handleMobileItemClick}
              className="block text-gray-600 hover:text-gray-900 text-left w-full"
            >
              Career
            </Link>
          </li>
          <li className="py-2 border-b">
            <Link
              to="/contact"
              onClick={handleMobileItemClick}
              className="block text-gray-600 hover:text-gray-900 text-left w-full"
            >
              Contact
            </Link>
          </li>
          <li className="pt-4 mt-2 border-t">
            <Link
              to="/help"
              onClick={handleMobileItemClick}
              className="block text-gray-600 hover:text-gray-900 py-2 text-left w-full"
            >
              Help Center
            </Link>
          </li>
          <li>
            <Link
              to="/bookings"
              onClick={handleMobileItemClick}
              className="block text-gray-600 hover:text-gray-900 py-2 text-left w-full"
            >
              My Bookings
            </Link>
          </li>
          <li>
            <Link
              to="/wallet"
              onClick={handleMobileItemClick}
              className="block text-gray-600 hover:text-gray-900 py-2 text-left w-full"
            >
              OCSA Wallet
            </Link>
          </li>
          <li>
            <Link
              to="/logout"
              onClick={handleMobileItemClick}
              className="block text-gray-600 hover:text-gray-900 py-2 text-left w-full"
            >
              Log out
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;
