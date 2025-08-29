import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MobileNavigation from "./components/MobileNavigation";

// Services Pages
import ServicesOverview from "./pages/services/ServicesOverview";
import HomeAppliances from "./pages/services/HomeAppliances";
import AutomobileWorkshop from "./pages/services/AutomobileWorkshop";
import BeautySalon from "./pages/services/BeautySalon";
import Restaurant from "./pages/services/Restaurant";
import HomeDelivery from "./pages/services/HomeDelivery";
import ProfessionalServices from "./pages/services/ProfessionalServices";
// Products Pages
import ProductsOverview from "./pages/products/ProductsOverview";
import HomeAppliancesProduct from "./pages/products/HomeAppliancesProduct";
import OcsaPay from "./pages/products/OcsaPay";
import OcsaPartner from "./pages/products/OcsaPartner";
import OcsaShopKeeper from "./pages/products/OcsaShopKeeper";
// Other Pages
import Career from "./pages/Career";
import Contact from "./pages/Contact";
import HelpCenter from "./pages/HelpCenter";
import MyBookings from "./pages/MyBookings";
import OcsaWallet from "./pages/OcsaWallet";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import Cart from "./pages/Cart";
import TermsConditions from "./pages/Terms&Conditions";
import PrivacyPolicy from "./pages/PravicyPolicy";
import FAQ from "./pages/FAQ";
import ProductServicePage from "./common/ProductServicePage";
import MoreMenu from "./components/More";
import GoMechanicHomepage from "./pages/HomePage";
import HomePage1 from "./pages/HomePage5455";
import HomePage from "./pages/HomePage";

function App() {
  const [isMobile, setIsMobile] = useState(false);

  // Check if the screen is mobile sized
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Initial check
    checkIfMobile();

    // Add event listener for resize
    window.addEventListener("resize", checkIfMobile);

    // Clean up event listener
    return () => window.removeEventListener("resize", checkIfMobile);
  }, []);

  // Component to conditionally render More menu or redirect to home
  const MobileOnlyMoreMenu = () => {
    return isMobile ? <MoreMenu /> : <Navigate to="/" />;
  };

  return (
    <Router>
      <Header />
      <main className="min-h-screen">


        <Routes>
          {/* Main Pages */}
          <Route path="/" element={<HomePage />} />
          <Route path="/:id" element={<ProductServicePage />} />
          {/* Services Pages */}
          <Route path="/services" element={<ServicesOverview />} />
          <Route
            path="/services/home-appliances"
            element={<HomeAppliances />}
          />
          <Route
            path="/services/auto-mobile"
            element={<AutomobileWorkshop />}
          />
          <Route path="/services/beauty" element={<BeautySalon />} />
          <Route path="/services/restaurant" element={<Restaurant />} />
          <Route path="/services/delivery" element={<HomeDelivery />} />
          <Route
            path="/services/professional"
            element={<ProfessionalServices />}
          />
          {/* Products Pages */}
          <Route path="/products" element={<ProductsOverview />} />
          <Route
            path="/products/home-appliances"
            element={<HomeAppliancesProduct />}
          />
          <Route path="/products/ocsapay" element={<OcsaPay />} />
          <Route path="/products/ocsapartner" element={<OcsaPartner />} />
          <Route path="/products/ocsashop" element={<OcsaShopKeeper />} />
          {/* Other Pages */}
          <Route path="/career" element={<Career />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/help" element={<HelpCenter />} />
          <Route path="/bookings" element={<MyBookings />} />
          <Route path="/wallet" element={<OcsaWallet />} />
          <Route path="/auth" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/terms" element={<TermsConditions />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/faq" element={<FAQ />} />
          {/* Mobile-only route - redirects to home on desktop */}
          <Route path="/more" element={<MobileOnlyMoreMenu />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {/* Hide footer on small screens (mobile), display on medium screens and above */}
      <div className="hidden md:block">
        <Footer />
      </div>
      <MobileNavigation />

    </Router>
  );
}

export default App;
