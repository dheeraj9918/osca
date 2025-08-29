// AutomobileWorkshop.jsx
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

const AutomobileWorkshop = () => {

  // Dummy data for services
  const services = [
    {
      id: 1,
      title: "Oil Change & Maintenance",
      description: "Regular maintenance including oil changes, filter replacements, and fluid checks to keep your vehicle running smoothly.",
      image: "https://media.istockphoto.com/id/1325588832/photo/pouring-motor-oil-for-motor-vehicles-from-a-gray-bottle-into-the-engine.jpg?s=612x612&w=0&k=20&c=8El-cOoOpGSDz-dOjozJn5ijlFOuE1WGQA1hsZvyyMk=",
      price: "From $49.99"
    },
    {
      id: 2,
      title: "Brake Service",
      description: "Complete brake inspections, repairs and replacements to ensure your vehicle stops safely every time.",
      image: "https://media.istockphoto.com/id/1193247877/photo/handsome-mechanic-in-uniform.jpg?s=612x612&w=0&k=20&c=ZDIuniZcHY0McW4Zc654glUrtTGa8A7U2X2enGM7_60=",
      price: "From $99.99"
    },
    {
      id: 3,
      title: "Engine Diagnostics & Repair",
      description: "State-of-the-art diagnostic equipment to identify and resolve engine problems with precision.",
      image: "https://media.istockphoto.com/id/1325588832/photo/pouring-motor-oil-for-motor-vehicles-from-a-gray-bottle-into-the-engine.jpg?s=612x612&w=0&k=20&c=8El-cOoOpGSDz-dOjozJn5ijlFOuE1WGQA1hsZvyyMk=",
      price: "From $89.99"
    },
    {
      id: 4,
      title: "Transmission Service",
      description: "Complete transmission maintenance, fluid changes, and repair services for all vehicle types.",
      image: "https://media.istockphoto.com/id/1325588832/photo/pouring-motor-oil-for-motor-vehicles-from-a-gray-bottle-into-the-engine.jpg?s=612x612&w=0&k=20&c=8El-cOoOpGSDz-dOjozJn5ijlFOuE1WGQA1hsZvyyMk=",
      price: "From $149.99"
    },
    {
      id: 5,
      title: "Air Conditioning Service",
      description: "Keep your vehicle cool with our comprehensive A/C system inspection, recharge, and repair services.",
      image: "https://media.istockphoto.com/id/1325588832/photo/pouring-motor-oil-for-motor-vehicles-from-a-gray-bottle-into-the-engine.jpg?s=612x612&w=0&k=20&c=8El-cOoOpGSDz-dOjozJn5ijlFOuE1WGQA1hsZvyyMk=",
      price: "From $79.99"
    },
    {
      id: 6,
      title: "Wheel Alignment & Tire Services",
      description: "Tire rotation, balancing, alignment, and replacement services to ensure safe and smooth driving.",
      image: "https://media.istockphoto.com/id/1325588832/photo/pouring-motor-oil-for-motor-vehicles-from-a-gray-bottle-into-the-engine.jpg?s=612x612&w=0&k=20&c=8El-cOoOpGSDz-dOjozJn5ijlFOuE1WGQA1hsZvyyMk=",
      price: "From $69.99"
    }
  ];

  // Dummy data for brands we service
  const brands = [
    "Toyota", "Honda", "Ford", "Chevrolet", "Nissan", "BMW", 
    "Mercedes-Benz", "Audi", "Hyundai", "Kia", "Subaru", "Volkswagen"
  ];

  // Dummy data for testimonials
  const testimonials = [
    {
      id: 1,
      name: "David Anderson",
      review: "The best auto shop in town! They diagnosed and fixed my engine issue when two other shops couldn't figure it out.",
      rating: 5,
      date: "February 12, 2025",
      vehicle: "2022 Ford F-150"
    },
    {
      id: 2,
      name: "Jennifer Martinez",
      review: "Fair prices and excellent service. They explained everything clearly and finished the work ahead of schedule.",
      rating: 5,
      date: "January 30, 2025",
      vehicle: "2020 Toyota Camry"
    },
    {
      id: 3,
      name: "Robert Chen",
      review: "I've been bringing my vehicles here for years. Their attention to detail and honest service keeps me coming back.",
      rating: 4,
      date: "February 18, 2025",
      vehicle: "2021 Honda Civic"
    }
  ];



  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative bg-red-600 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold mb-4">Professional Auto Repair & Maintenance Services</h1>
            <p className="text-xl mb-6">Your one-stop shop for all your vehicle maintenance and repair needs. ASE-certified technicians for all makes and models.</p>
            <div className="flex space-x-4">
              <button className="bg-white text-red-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                Schedule Service
              </button>
              <button className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition">
                View Services
              </button>
            </div>
          </div>
        </div>
        <div className="absolute right-0 bottom-0 hidden lg:block w-1/3 h-full">
          <div className="w-full h-full bg-red-500 opacity-50"></div>
        </div>
      </div>

      {/* Services Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Auto Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We offer a complete range of automotive repair and maintenance services to keep your vehicle running at its best.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.id} className=" rounded-lg overflow-hidden shadow-md transition-transform hover:shadow-lg hover:-translate-y-1">
              <img src={service.image} alt={service.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-red-600 font-medium">{service.price}</span>
                  <Link to={`/services/auto-mobile/${service.id}`} className="text-red-600 hover:underline">Learn more</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Brands We Service */}
      <div className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Brands We Service</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our mechanics are trained to work on all major vehicle brands, both domestic and imported.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {brands.map((brand, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center">
                <span className="font-semibold text-lg">{brand}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 lg:pr-12 mb-8 lg:mb-0">
            <h2 className="text-3xl font-bold mb-6">Why Choose Our Auto Workshop?</h2>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle size={20} className="text-red-600" />
                </div>
                <div className="ml-3">
                  <h3 className="font-semibold">ASE-Certified Technicians</h3>
                  <p className="text-gray-600">Our mechanics are ASE-certified with years of experience working on all vehicle types.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle size={20} className="text-red-600" />
                </div>
                <div className="ml-3">
                  <h3 className="font-semibold">State-of-the-Art Equipment</h3>
                  <p className="text-gray-600">We use the latest diagnostic and repair equipment to ensure accurate and efficient service.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle size={20} className="text-red-600" />
                </div>
                <div className="ml-3">
                  <h3 className="font-semibold">Warranty on Parts and Labor</h3>
                  <p className="text-gray-600">We stand behind our work with comprehensive warranties on all parts and services.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle size={20} className="text-red-600" />
                </div>
                <div className="ml-3">
                  <h3 className="font-semibold">Transparent Pricing</h3>
                  <p className="text-gray-600">No hidden fees or surprises. We provide clear estimates before starting any work.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <img src="https://media.istockphoto.com/id/1470916554/photo/salesman-mechanics-of-tires-talking-about-characteristic-of-product-to-customer-came-to-look.jpg?s=612x612&w=0&k=20&c=QR2jA5O8iZrhT9P263Ze4BKR8SJ3a-H8Cn1cYZw0X-c=" alt="Workshop Interior" className="rounded-lg shadow-lg" />
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">What Our Customers Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We take pride in our work and our customer satisfaction. Here's what some of our clients have to say about us.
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
                  <p className="text-gray-600 text-sm">{testimonial.vehicle}</p>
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
                    <MapPin size={24} className="text-red-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="font-semibold text-lg">Address</h3>
                    <p className="text-gray-300">123 Auto Service Lane</p>
                    <p className="text-gray-300">Cartown, CT 10001</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <Phone size={24} className="text-red-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="font-semibold text-lg">Phone</h3>
                    <p className="text-gray-300">(555) 123-4567</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <Mail size={24} className="text-red-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="font-semibold text-lg">Email</h3>
                    <p className="text-gray-300">service@autoworkshop.com</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <Clock size={24} className="text-red-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="font-semibold text-lg">Hours of Operation</h3>
                    <p className="text-gray-300">Monday - Friday: 8:00 AM - 6:00 PM</p>
                    <p className="text-gray-300">Saturday: 9:00 AM - 4:00 PM</p>
                    <p className="text-gray-300">Sunday: Closed</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <h3 className="font-semibold text-lg mb-4">Follow Us</h3>
                <div className="flex space-x-4">
                  <a href="#" className="text-white hover:text-red-400 transition">
                    <Twitter size={24} />
                  </a>
                  <a href="#" className="text-white hover:text-red-400 transition">
                    <Facebook size={24} />
                  </a>
                  <a href="#" className="text-white hover:text-red-400 transition">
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
                  Conveniently located in the heart of Cartown. Free parking available on site.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      
    </div>
  );
};

export default AutomobileWorkshop;