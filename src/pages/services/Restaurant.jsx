import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Twitter, 
  Facebook, 
  Instagram
} from 'lucide-react';
import Contact from '../Contact';

const Restaurant = () => {

  // Dummy data for menu items
  const menuItems = [
    {
      id: 1,
      title: "Classic Margherita Pizza",
      description: "Fresh mozzarella, tomato sauce, and basil on our house-made sourdough crust, baked in a wood-fired oven.",
      image: "https://img.freepik.com/free-vector/set-healthy-dishes_1308-28386.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      price: "$14.99"
    },
    {
      id: 2,
      title: "Grilled Salmon",
      description: "Wild-caught salmon fillet with lemon herb butter, served with seasonal vegetables and garlic mashed potatoes.",
      image: "https://img.freepik.com/free-vector/set-healthy-dishes_1308-28386.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      price: "$24.99"
    },
    {
      id: 3,
      title: "Truffle Mushroom Risotto",
      description: "Creamy Arborio rice with wild mushrooms, white truffle oil, and freshly grated parmesan cheese.",
      image: "https://img.freepik.com/free-vector/set-healthy-dishes_1308-28386.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      price: "$18.99"
    },
    {
      id: 4,
      title: "Signature Burger",
      description: "House-ground prime beef patty with aged cheddar, caramelized onions, and special sauce on a brioche bun.",
      image: "https://img.freepik.com/free-vector/set-healthy-dishes_1308-28386.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      price: "$16.99"
    },
    {
      id: 5,
      title: "Mediterranean Salad",
      description: "Fresh mixed greens with cucumber, cherry tomatoes, olives, feta cheese, and red wine vinaigrette.",
      image: "https://img.freepik.com/free-vector/set-healthy-dishes_1308-28386.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      price: "$12.99"
    },
    {
      id: 6,
      title: "Chocolate Lava Cake",
      description: "Warm chocolate cake with a molten center, served with vanilla bean ice cream and raspberry coulis.",
      image: "https://img.freepik.com/free-vector/set-healthy-dishes_1308-28386.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      price: "$9.99"
    }
  ];

  // Dummy data for ingredient suppliers
  const suppliers = [
    "Farmstead Organics", "Ocean Fresh Seafood", "Artisan Bakery", "Napa Valley Vineyards", 
    "Local Harvest", "Heritage Meats", "Urban Hydroponics", "Mountain Dairy", "Spice Traders", "Sweet Dreams Confections"
  ];

  // Dummy data for testimonials
  const testimonials = [
    {
      id: 1,
      name: "David Williams",
      review: "The truffle risotto is absolutely divine! The atmosphere is cozy yet elegant, and the service was impeccable.",
      rating: 5,
      date: "February 20, 2025",
      dish: "Truffle Mushroom Risotto"
    },
    {
      id: 2,
      name: "Jennifer Lopez",
      review: "We celebrated our anniversary here and couldn't have picked a better place. The salmon was perfectly cooked and the wine pairing recommendation was spot on.",
      rating: 5,
      date: "January 15, 2025",
      dish: "Grilled Salmon"
    },
    {
      id: 3,
      name: "Robert Chen",
      review: "Great ambiance and even better food. The chocolate lava cake is worth saving room for - absolutely decadent!",
      rating: 4,
      date: "February 5, 2025",
      dish: "Chocolate Lava Cake"
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative bg-amber-700 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold mb-4">Fine Dining Experience</h1>
            <p className="text-xl mb-6">Savor the finest culinary creations crafted from locally sourced ingredients by our award-winning chefs in a warm, elegant atmosphere.</p>
            <div className="flex space-x-4">
              <button className="bg-white text-amber-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                Reserve a Table
              </button>
              <button className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-amber-800 transition">
                View Menu
              </button>
            </div>
          </div>
        </div>
        <div className="absolute right-0 bottom-0 hidden lg:block w-1/3 h-full">
          <div className="w-full h-full bg-amber-600 opacity-50"></div>
        </div>
      </div>

      {/* Menu Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Signature Dishes</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our carefully curated menu featuring seasonal ingredients and chef's specialties crafted to delight your palate.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item) => (
            <div key={item.id} className=" rounded-lg overflow-hidden shadow-md transition-transform hover:shadow-lg hover:-translate-y-1">
              <img src={item.image} alt={item.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-amber-700 font-medium">{item.price}</span>
                  <Link to={`/menu/restaurant/${item.id}`} className="text-amber-700 hover:underline">Learn more</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ingredient Suppliers */}
      <div className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Trusted Suppliers</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We partner with local farms and premium suppliers to ensure the freshest, highest quality ingredients for every dish.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {suppliers.map((supplier, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center">
                <span className="font-semibold text-lg">{supplier}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 lg:pr-12 mb-8 lg:mb-0">
            <h2 className="text-3xl font-bold mb-6">Why Dine With Us?</h2>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle size={20} className="text-amber-700" />
                </div>
                <div className="ml-3">
                  <h3 className="font-semibold">Award-Winning Chefs</h3>
                  <p className="text-gray-600">Our culinary team has received recognition for their innovative and exceptional cuisine.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle size={20} className="text-amber-700" />
                </div>
                <div className="ml-3">
                  <h3 className="font-semibold">Farm-to-Table Ingredients</h3>
                  <p className="text-gray-600">We source the freshest seasonal ingredients from local farms and trusted suppliers.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle size={20} className="text-amber-700" />
                </div>
                <div className="ml-3">
                  <h3 className="font-semibold">Handcrafted Cocktails</h3>
                  <p className="text-gray-600">Our mixologists create unique signature drinks using premium spirits and fresh ingredients.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle size={20} className="text-amber-700" />
                </div>
                <div className="ml-3">
                  <h3 className="font-semibold">Elegant Ambiance</h3>
                  <p className="text-gray-600">Enjoy your meal in our thoughtfully designed space with perfect lighting and comfortable seating.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <img src="https://img.freepik.com/free-photo/expressive-young-woman-posing_176474-25703.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid" alt="Restaurant Interior" className="rounded-lg shadow-lg" />
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">What Our Guests Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We strive to create memorable dining experiences for every guest. Here's what some of our patrons have to say.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg 
                      key={i} 
                      xmlns="http://www.w3.org/2000/svg" 
                      className={`h-5 w-5 ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'}`} 
                      viewBox="0 0 20 20" 
                      fill="currentColor"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 mb-4">"{testimonial.review}"</p>
                <div className="border-t pt-4">
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-gray-600 text-sm">{testimonial.dish}</p>
                  <p className="text-gray-500 text-sm">{testimonial.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Contact/>
      {/* Contact & Location Section */}
      <div className="bg-gray-800 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <MapPin size={24} className="text-amber-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="font-semibold text-lg">Address</h3>
                    <p className="text-gray-300">123 Gourmet Avenue</p>
                    <p className="text-gray-300">Culinary District, CD 10001</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <Phone size={24} className="text-amber-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="font-semibold text-lg">Phone</h3>
                    <p className="text-gray-300">(555) 123-4567</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <Mail size={24} className="text-amber-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="font-semibold text-lg">Email</h3>
                    <p className="text-gray-300">reservations@restaurant.com</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <Clock size={24} className="text-amber-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="font-semibold text-lg">Hours of Operation</h3>
                    <p className="text-gray-300">Monday - Thursday: 5:00 PM - 10:00 PM</p>
                    <p className="text-gray-300">Friday - Saturday: 5:00 PM - 11:00 PM</p>
                    <p className="text-gray-300">Sunday: 11:00 AM - 9:00 PM (Brunch until 3 PM)</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <h3 className="font-semibold text-lg mb-4">Follow Us</h3>
                <div className="flex space-x-4">
                  <a href="#" className="text-white hover:text-amber-400 transition">
                    <Twitter size={24} />
                  </a>
                  <a href="#" className="text-white hover:text-amber-400 transition">
                    <Facebook size={24} />
                  </a>
                  <a href="#" className="text-white hover:text-amber-400 transition">
                    <Instagram size={24} />
                  </a>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold mb-6">Find Us</h2>
              <div className="bg-gray-200 w-full h-64 rounded-lg">
                {/* Placeholder for map */}
                <div className="w-full h-full flex items-center justify-center bg-gray-300 text-gray-600 rounded-lg">
                  Map Placeholder
                </div>
              </div>
              
              <div className="mt-6">
                <p className="text-gray-300">
                  Conveniently located in the heart of the Culinary District. Valet parking available.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Restaurant;