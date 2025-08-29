import React from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle,
  MapPin,
  Phone,
  Mail,
  Clock,
  Twitter,
  Facebook,
  Linkedin,
} from "lucide-react";
import Contact from "../Contact";

const ProfessionalServices = () => {
  // Dummy data for services
  const services = [
    {
      id: 1,
      title: "Business Consulting",
      description:
        "Strategic business planning, process optimization, and market analysis to help your business grow and succeed in today's competitive landscape.",
      image:
        "https://img.freepik.com/free-vector/communication-flat-icon_1262-18771.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      price: "From $1,500",
    },
    {
      id: 2,
      title: "Financial Advisory",
      description:
        "Comprehensive financial planning, investment strategies, and risk management solutions tailored to your business needs.",
      image:
        "https://img.freepik.com/free-vector/communication-flat-icon_1262-18771.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      price: "From $1,200",
    },
    {
      id: 3,
      title: "Tax Planning & Preparation",
      description:
        "Expert tax strategies, compliance assistance, and preparation services to minimize liabilities and maximize returns.",
      image:
        "https://img.freepik.com/free-vector/communication-flat-icon_1262-18771.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      price: "From $800",
    },
    {
      id: 4,
      title: "Legal Services",
      description:
        "Corporate legal support including contract drafting, regulatory compliance, and business transaction guidance.",
      image:
        "https://img.freepik.com/free-vector/communication-flat-icon_1262-18771.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      price: "From $1,800",
    },
    {
      id: 5,
      title: "Digital Transformation",
      description:
        "Technology integration, digital strategy development, and implementation services to modernize your business operations.",
      image:
        "https://img.freepik.com/free-vector/communication-flat-icon_1262-18771.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      price: "From $2,500",
    },
    {
      id: 6,
      title: "Human Resources Management",
      description:
        "Talent acquisition, employee development, performance management, and HR policy implementation services.",
      image:
        "https://img.freepik.com/free-vector/communication-flat-icon_1262-18771.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      price: "From $950",
    },
  ];

  // Dummy data for industries we serve
  const industries = [
    "Healthcare",
    "Finance",
    "Technology",
    "Manufacturing",
    "Retail",
    "Education",
    "Hospitality",
    "Non-profit",
    "Real Estate",
    "Energy",
    "Construction",
    "Media",
  ];

  // Dummy data for testimonials
  const testimonials = [
    {
      id: 1,
      name: "Emily Johnson",
      review:
        "Their team provided exceptional strategic guidance that helped us navigate a challenging market transition. The ROI on their services has been remarkable.",
      rating: 5,
      date: "February 8, 2025",
      company: "TechGrowth Solutions",
    },
    {
      id: 2,
      name: "Michael Chang",
      review:
        "The tax planning services saved our company significant money while ensuring complete compliance. Their attention to detail and expertise is unmatched.",
      rating: 5,
      date: "January 25, 2025",
      company: "Meridian Healthcare",
    },
    {
      id: 3,
      name: "Sarah Williams",
      review:
        "Working with their consulting team transformed our operational efficiency. They truly understood our business challenges and provided practical solutions.",
      rating: 4,
      date: "February 15, 2025",
      company: "Alpine Manufacturing",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative bg-red-700 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold mb-4">
              Premier Professional Services
            </h1>
            <p className="text-xl mb-6">
              Comprehensive business solutions designed to drive growth,
              efficiency, and success for organizations of all sizes.
            </p>
            <div className="flex space-x-4">
              <button className="bg-white text-red-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                Schedule Consultation
              </button>
              <button className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-red-800 transition">
                View Services
              </button>
            </div>
          </div>
        </div>
        <div className="absolute right-0 bottom-0 hidden lg:block w-1/3 h-full">
          <div className="w-full h-full bg-red-600 opacity-50"></div>
        </div>
      </div>

      {/* Services Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Professional Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We offer a comprehensive range of professional services tailored to
            meet the unique needs of your business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="border rounded-lg overflow-hidden shadow-md transition-transform hover:shadow-lg hover:-translate-y-1"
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
                  <span className="text-red-700 font-medium">
                    {service.price}
                  </span>
                  <Link
                    to={`/services/professional/${service.id}`}
                    className="text-red-700 hover:underline"
                  >
                    Learn more
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Industries We Serve */}
      <div className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Industries We Serve</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our expertise spans across multiple industries, delivering
              tailored solutions for each sector's unique challenges.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md text-center"
              >
                <span className="font-semibold text-lg">{industry}</span>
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
              Why Choose Our Professional Services?
            </h2>

            <div className="space-y-4">
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle size={20} className="text-red-700" />
                </div>
                <div className="ml-3">
                  <h3 className="font-semibold">Experienced Professionals</h3>
                  <p className="text-gray-600">
                    Our team consists of industry-certified experts with decades
                    of combined experience across multiple sectors.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle size={20} className="text-red-700" />
                </div>
                <div className="ml-3">
                  <h3 className="font-semibold">Tailored Solutions</h3>
                  <p className="text-gray-600">
                    We develop customized strategies and solutions designed
                    specifically for your business needs and goals.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle size={20} className="text-red-700" />
                </div>
                <div className="ml-3">
                  <h3 className="font-semibold">Proven Results</h3>
                  <p className="text-gray-600">
                    Our track record demonstrates consistent success in helping
                    clients achieve measurable business outcomes.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle size={20} className="text-red-700" />
                </div>
                <div className="ml-3">
                  <h3 className="font-semibold">Transparent Communication</h3>
                  <p className="text-gray-600">
                    We maintain clear, open communication throughout the
                    engagement with detailed reporting and updates.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2">
            <img
              src="https://img.freepik.com/free-photo/business-man-holding-paper-with-why-choose-us-question_23-2148932312.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid"
              alt="Professional Team Meeting"
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Client Success Stories</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We measure our success by the results we deliver for our clients.
              Here's what some of them have to say.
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
                  <p className="text-gray-600 text-sm">{testimonial.company}</p>
                  <p className="text-gray-500 text-sm">{testimonial.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Contact />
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
                    <p className="text-gray-300">
                      123 Business Avenue, Suite 400
                    </p>
                    <p className="text-gray-300">Metropolis, MP 10001</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <Phone size={24} className="text-red-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="font-semibold text-lg">Phone</h3>
                    <p className="text-gray-300">(555) 789-0123</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <Mail size={24} className="text-red-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="font-semibold text-lg">Email</h3>
                    <p className="text-gray-300">
                      info@professionalservices.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <Clock size={24} className="text-red-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="font-semibold text-lg">
                      Hours of Operation
                    </h3>
                    <p className="text-gray-300">
                      Monday - Friday: 9:00 AM - 5:30 PM
                    </p>
                    <p className="text-gray-300">Saturday - Sunday: Closed</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h3 className="font-semibold text-lg mb-4">Connect With Us</h3>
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
                    <Linkedin size={24} />
                  </a>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-6">Our Location</h2>
              <div className="bg-gray-200 w-full h-64 rounded-lg">
                {/* Placeholder for map */}
                <div className="w-full h-full flex items-center justify-center bg-gray-300 text-gray-600 rounded-lg">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d14015.190593014791!2d77.32095495000002!3d28.57583845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1740986516532!5m2!1sen!2sin"
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Google Map Location"
                    className="py-2"
                  ></iframe>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-gray-300">
                  Centrally located in the downtown business district with
                  convenient access to parking and public transportation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalServices;