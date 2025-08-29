import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle,
  MapPin,
  Phone,
  Mail,
  Clock,
  Twitter,
  Facebook,
  Instagram,
  Truck,
  Package,
  Calendar,
  Shield,
} from "lucide-react";
import Contact from "../Contact";

const HomeDelivery = () => {
  // Dummy data for delivery services
  const deliveryServices = [
    {
      id: 1,
      title: "Standard Delivery",
      description:
        "Reliable same-day or next-day delivery for all your packages within the city limits, with real-time tracking.",
      image:
        "https://img.freepik.com/free-vector/delivery-white_24877-49438.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      price: "From $7.99",
    },
    {
      id: 2,
      title: "Express Delivery",
      description:
        "Urgent delivery within 2 hours for time-sensitive packages with priority handling and dedicated couriers.",
      image:
        "https://img.freepik.com/free-vector/delivery-white_24877-49438.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      price: "From $14.99",
    },
    {
      id: 3,
      title: "Scheduled Delivery",
      description:
        "Plan your deliveries in advance with our scheduled service, perfect for recurring shipments and routine orders.",
      image:
        "https://img.freepik.com/free-vector/delivery-white_24877-49438.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      price: "From $9.99",
    },
    {
      id: 4,
      title: "Specialty Items",
      description:
        "Safe transport for fragile, perishable, or oversized items with specialized handling and protective packaging.",
      image:
        "https://img.freepik.com/free-vector/delivery-white_24877-49438.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      price: "From $12.99",
    },
    {
      id: 5,
      title: "Subscription Box",
      description:
        "Regular delivery of subscription boxes and monthly services, with consistent timing and careful handling.",
      image:
        "https://img.freepik.com/free-vector/delivery-white_24877-49438.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      price: "From $5.99",
    },
    {
      id: 6,
      title: "Furniture & Appliances",
      description:
        "White-glove delivery service for large items including installation, assembly, and packaging removal.",
      image:
        "https://img.freepik.com/free-vector/delivery-white_24877-49438.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      price: "From $24.99",
    },
  ];

  // Dummy data for partner businesses
  const partners = [
    "Fresh Market",
    "Urban Pharmacy",
    "Tech Galaxy",
    "Gourmet Express",
    "Fashion Forward",
    "Green Grocer",
    "Book Haven",
    "Wellness Essentials",
    "Pet Paradise",
    "Home Furnishings",
  ];

  // Dummy data for testimonials
  const testimonials = [
    {
      id: 1,
      name: "James Wilson",
      review:
        "I was amazed by the speed and care of my express delivery. The courier was professional and my fragile package arrived in perfect condition.",
      rating: 5,
      date: "February 18, 2025",
      service: "Express Delivery",
    },
    {
      id: 2,
      name: "Maria Garcia",
      review:
        "The scheduled delivery service has been a game-changer for my small business. Consistent, reliable, and always on time.",
      rating: 5,
      date: "January 25, 2025",
      service: "Scheduled Delivery",
    },
    {
      id: 3,
      name: "Thomas Lee",
      review:
        "I ordered a new sofa and was dreading the delivery process, but the furniture delivery team made it so easy. They set everything up and took away all packaging.",
      rating: 4,
      date: "February 8, 2025",
      service: "Furniture Delivery",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative bg-red-600 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold mb-4">
              Fast & Reliable Home Delivery
            </h1>
            <p className="text-xl mb-6">
              Your trusted partner for seamless deliveries. From everyday
              packages to specialty items, we ensure your items arrive safely
              and on time.
            </p>
            <div className="flex space-x-4">
              <button className="bg-white text-red-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                Schedule Delivery
              </button>
              <button className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition">
                Track Package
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
          <h2 className="text-3xl font-bold mb-4">Our Delivery Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We offer a complete range of delivery options to meet your needs,
            from rapid same-day service to specialized handling for unique
            items.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {deliveryServices.map((service) => (
            <div
              key={service.id}
              className=" rounded-lg overflow-hidden shadow-md transition-transform hover:shadow-lg hover:-translate-y-1"
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-red-600 font-medium">
                    {service.price}
                  </span>
                  <Link
                    to={`/services/home-delivery/${service.id}`}
                    className="text-red-600 hover:underline"
                  >
                    Learn more
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Partners Section */}
      <div className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Business Partners</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We're proud to partner with these trusted local businesses to
              provide seamless delivery services for their customers.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md text-center"
              >
                <span className="font-semibold text-lg">{partner}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 lg:pr-12 mb-8 lg:mb-0">
            <h2 className="text-3xl font-bold mb-6">
              Why Choose Our Delivery Service?
            </h2>

            <div className="space-y-4">
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <Truck size={24} className="text-red-600" />
                </div>
                <div className="ml-3">
                  <h3 className="font-semibold">Fast & Reliable</h3>
                  <p className="text-gray-600">
                    Our couriers are known for punctuality and consistent
                    service that you can depend on.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <Package size={24} className="text-red-600" />
                </div>
                <div className="ml-3">
                  <h3 className="font-semibold">Careful Handling</h3>
                  <p className="text-gray-600">
                    Every package is treated with care, ensuring items arrive in
                    the same condition they were sent.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <Calendar size={24} className="text-red-600" />
                </div>
                <div className="ml-3">
                  <h3 className="font-semibold">Flexible Scheduling</h3>
                  <p className="text-gray-600">
                    Choose delivery times that work with your schedule,
                    including evenings and weekends.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <Shield size={24} className="text-red-600" />
                </div>
                <div className="ml-3">
                  <h3 className="font-semibold">Insurance Included</h3>
                  <p className="text-gray-600">
                    All deliveries are automatically insured against damage or
                    loss for your peace of mind.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2">
            <img
              src="https://img.freepik.com/free-photo/front-view-male-courier-holding-file-note-thinking-yellow-color-worker-uniform-service-bike-work-emotion_179666-22143.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid"
              alt="Delivery Van"
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How It Works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our simple process makes getting your items delivered quick and
              easy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Book Online</h3>
              <p className="text-gray-600">
                Schedule your delivery through our website or mobile app. Choose
                your service and preferred time slot.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Pickup</h3>
              <p className="text-gray-600">
                Our courier will collect your package from your specified
                location. We'll notify you when pickup is complete.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Delivery</h3>
              <p className="text-gray-600">
                Track your package in real-time as we deliver it to the
                destination. Receive confirmation when delivered.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">What Our Customers Say</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We pride ourselves on exceptional service and customer satisfaction.
            Here's what some of our clients have to say.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white p-6 rounded-lg shadow-md"
            >
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    xmlns="http://www.w3.org/2000/svg"
                    className={`h-5 w-5 ${
                      i < testimonial.rating
                        ? "text-yellow-400"
                        : "text-gray-300"
                    }`}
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
                <p className="text-gray-600 text-sm">{testimonial.service}</p>
                <p className="text-gray-500 text-sm">{testimonial.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Coverage Area Map */}
      <div className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Our Delivery Coverage Area
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We currently serve the following areas with plans to expand our
              service region soon.
            </p>
          </div>

          <div className="bg-white  rounded-lg shadow-lg">
            <div className="h-96 bg-gray-200 rounded-lg  relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d14015.190593014791!2d77.32095495000002!3d28.57583845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1740986516532!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Map Location"
                className="rounded-lg"
              ></iframe>
              <div className="absolute inset-0 flex items-center justify-center text-black text-lg font-bold">
                Coverage Map Placeholder
              </div>
            </div>
          </div>
        </div>
      </div>

      <Contact />
      {/* Contact & Information Section */}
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
                    <h3 className="font-semibold text-lg">Headquarters</h3>
                    <p className="text-gray-300">789 Delivery Drive</p>
                    <p className="text-gray-300">Metro Heights, MH 30303</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <Phone size={24} className="text-red-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="font-semibold text-lg">Customer Service</h3>
                    <p className="text-gray-300">(555) 456-7890</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <Mail size={24} className="text-red-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="font-semibold text-lg">Email</h3>
                    <p className="text-gray-300">support@homedelivery.com</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <Clock size={24} className="text-red-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="font-semibold text-lg">Operating Hours</h3>
                    <p className="text-gray-300">
                      Monday - Friday: 7:00 AM - 10:00 PM
                    </p>
                    <p className="text-gray-300">Saturday: 8:00 AM - 8:00 PM</p>
                    <p className="text-gray-300">Sunday: 9:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h3 className="font-semibold text-lg mb-4">Follow Us</h3>
                <div className="flex space-x-4">
                  <a
                    href="#"
                    className="text-white hover:text-red-400 transition"
                  >
                    <Twitter size={24} />
                  </a>
                  <a
                    href="#"
                    className="text-white hover:text-red-400 transition"
                  >
                    <Facebook size={24} />
                  </a>
                  <a
                    href="#"
                    className="text-white hover:text-red-400 transition"
                  >
                    <Instagram size={24} />
                  </a>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-6">Download Our App</h2>
              <p className="text-gray-300 mb-6">
                Get the most out of our delivery service with our mobile app.
                Schedule deliveries, track packages in real-time, and receive
                instant notifications.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-8">
                <button className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-900 transition flex items-center justify-center">
                  <svg
                    className="w-6 h-6 mr-2"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M17.5,2H8.5L3,8L12,22L21,8L17.5,2Z" />
                  </svg>
                  App Store
                </button>
                <button className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-900 transition flex items-center justify-center">
                  <svg
                    className="w-6 h-6 mr-2"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                  </svg>
                  Google Play
                </button>
              </div>
              <div className="bg-gray-700 p-6 rounded-lg">
                <h3 className="font-semibold text-lg mb-4">
                  Newsletter Signup
                </h3>
                <p className="text-gray-300 mb-4">
                  Stay updated with our latest services and delivery options.
                </p>
                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="px-4 py-2 rounded-lg bg-white flex-grow text-gray-800"
                  />
                  <button className="bg-red-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-700 transition">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeDelivery;