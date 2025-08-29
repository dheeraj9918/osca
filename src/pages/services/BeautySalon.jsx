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

const BeautySalon = () => {

  // Dummy data for services
  const services = [
    {
      id: 1,
      title: "Haircut & Styling",
      description: "Professional haircuts and styling services customized to your preferences and face shape for a stunning look.",
      image: "https://img.freepik.com/free-photo/beautiful-woman-has-cutting-hair-hairdresser_329181-1942.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      price: "From $49.99"
    },
    {
      id: 2,
      title: "Hair Coloring",
      description: "Full color, highlights, balayage, and ombre services using premium products for vibrant, long-lasting results.",
      image: "https://img.freepik.com/free-photo/woman-washing-head-hairsalon_1157-27179.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      price: "From $89.99"
    },
    {
      id: 3,
      title: "Facial Treatments",
      description: "Rejuvenating facials customized to your skin type to cleanse, exfoliate, and nourish for a healthy glow.",
      image: "https://img.freepik.com/free-photo/beautiful-woman-getting-beauty-treatment_329181-18790.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      price: "From $69.99"
    },
    {
      id: 4,
      title: "Manicure & Pedicure",
      description: "Nail care services including shaping, cuticle care, polish, and optional nail art for beautiful hands and feet.",
      image: "https://img.freepik.com/free-photo/close-up-beautician-painting-woman-s-nails-with-brush-nail-salon_1139-1703.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      price: "From $39.99"
    },
    {
      id: 5,
      title: "Massage Therapy",
      description: "Relaxing massage treatments to release tension, reduce stress, and improve circulation for total wellbeing.",
      image: "https://img.freepik.com/free-photo/man-massaging-his-client_23-2148531266.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      price: "From $79.99"
    },
    {
      id: 6,
      title: "Makeup Application",
      description: "Professional makeup services for special occasions, photoshoots, or everyday glam using high-quality products.",
      image: "https://img.freepik.com/free-photo/man-massaging-his-client_23-2148531266.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      price: "From $59.99"
    }
  ];

  // Dummy data for brands we use
  const brands = [
    "L'Oréal", "Redken", "Olaplex", "Wella", "OPI", 
    "Essie", "Dermalogica", "CND", "MAC", "NARS", "Bumble and bumble", "Aveda"
  ];

  // Dummy data for testimonials
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      review: "Absolutely love this salon! My stylist understood exactly what I wanted and gave me the best haircut I've ever had.",
      rating: 5,
      date: "February 15, 2025",
      service: "Haircut & Highlights"
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      review: "The massage therapy here is incredible. The therapist addressed all my problem areas and I left feeling completely relaxed.",
      rating: 5,
      date: "January 28, 2025",
      service: "Deep Tissue Massage"
    },
    {
      id: 3,
      name: "Emma Chen",
      review: "Their facial treatment transformed my skin! The aesthetician was knowledgeable and recommended products perfect for my skin type.",
      rating: 4,
      date: "February 10, 2025",
      service: "Hydrating Facial"
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative bg-red-600 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold mb-4">Luxury Beauty & Wellness Services</h1>
            <p className="text-xl mb-6">Your destination for premium beauty treatments, hair styling, and relaxation services. Our certified professionals help you look and feel your best.</p>
            <div className="flex space-x-4">
              <button className="bg-white text-red-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                Book Appointment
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
          <h2 className="text-3xl font-bold mb-4">Our Beauty Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We offer a complete range of beauty and wellness services to help you look your best and feel rejuvenated.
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
                  <Link to={`/services/beauty-salon/${service.id}`} className="text-red-600 hover:underline">Learn more</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Brands We Use */}
      <div className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Premium Brands We Use</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We use only high-quality, professional-grade products to ensure the best results for our clients.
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
            <h2 className="text-3xl font-bold mb-6">Why Choose Our Beauty Salon?</h2>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle size={20} className="text-red-600" />
                </div>
                <div className="ml-3">
                  <h3 className="font-semibold">Licensed Beauty Professionals</h3>
                  <p className="text-gray-600">Our stylists and aestheticians are fully licensed with extensive training and experience.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle size={20} className="text-red-600" />
                </div>
                <div className="ml-3">
                  <h3 className="font-semibold">Premium Products</h3>
                  <p className="text-gray-600">We use only high-quality, professional-grade products for all our services.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle size={20} className="text-red-600" />
                </div>
                <div className="ml-3">
                  <h3 className="font-semibold">Satisfaction Guarantee</h3>
                  <p className="text-gray-600">We're committed to your happiness and will ensure you're thrilled with your results.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle size={20} className="text-red-600" />
                </div>
                <div className="ml-3">
                  <h3 className="font-semibold">Relaxing Environment</h3>
                  <p className="text-gray-600">Our salon is designed to provide a peaceful escape from the stresses of everyday life.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <img src="https://img.freepik.com/free-vector/curiosity-people-concept-illustration_114360-14303.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid" alt="Salon Interior" className="rounded-lg shadow-lg" />
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We pride ourselves on exceptional service and client satisfaction. Here's what some of our clients have to say.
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
                  <p className="text-gray-600 text-sm">{testimonial.service}</p>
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
                    <p className="text-gray-300">456 Beauty Boulevard</p>
                    <p className="text-gray-300">Glamour City, GC 20002</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <Phone size={24} className="text-red-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="font-semibold text-lg">Phone</h3>
                    <p className="text-gray-300">(555) 789-1234</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <Mail size={24} className="text-red-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="font-semibold text-lg">Email</h3>
                    <p className="text-gray-300">appointments@beautysalon.com</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <Clock size={24} className="text-red-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="font-semibold text-lg">Hours of Operation</h3>
                    <p className="text-gray-300">Monday - Friday: 9:00 AM - 8:00 PM</p>
                    <p className="text-gray-300">Saturday: 9:00 AM - 6:00 PM</p>
                    <p className="text-gray-300">Sunday: 10:00 AM - 4:00 PM</p>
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
                  Conveniently located in downtown Glamour City. Free parking available for clients.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BeautySalon;



// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { 
//   CheckCircle, 
//   MapPin, 
//   Phone, 
//   Mail, 
//   Clock, 
//   Twitter, 
//   Facebook, 
//   Instagram
// } from 'lucide-react';
// import Contact from '../Contact';

// const BeautySalon = () => {

//   // Dummy data for services
//   const services = [
//     {
//       id: 1,
//       title: "Haircut & Styling",
//       description: "Professional haircuts and styling services customized to your preferences and face shape for a stunning look.",
//       image: "https://img.freepik.com/free-photo/beautiful-woman-has-cutting-hair-hairdresser_329181-1942.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
//       price: "From $49.99"
//     },
//     {
//       id: 2,
//       title: "Hair Coloring",
//       description: "Full color, highlights, balayage, and ombre services using premium products for vibrant, long-lasting results.",
//       image: "https://img.freepik.com/free-photo/woman-washing-head-hairsalon_1157-27179.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
//       price: "From $89.99"
//     },
//     {
//       id: 3,
//       title: "Facial Treatments",
//       description: "Rejuvenating facials customized to your skin type to cleanse, exfoliate, and nourish for a healthy glow.",
//       image: "https://img.freepik.com/free-photo/beautiful-woman-getting-beauty-treatment_329181-18790.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
//       price: "From $69.99"
//     },
//     {
//       id: 4,
//       title: "Manicure & Pedicure",
//       description: "Nail care services including shaping, cuticle care, polish, and optional nail art for beautiful hands and feet.",
//       image: "https://img.freepik.com/free-photo/close-up-beautician-painting-woman-s-nails-with-brush-nail-salon_1139-1703.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
//       price: "From $39.99"
//     },
//     {
//       id: 5,
//       title: "Massage Therapy",
//       description: "Relaxing massage treatments to release tension, reduce stress, and improve circulation for total wellbeing.",
//       image: "https://img.freepik.com/free-photo/man-massaging-his-client_23-2148531266.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
//       price: "From $79.99"
//     },
//     {
//       id: 6,
//       title: "Makeup Application",
//       description: "Professional makeup services for special occasions, photoshoots, or everyday glam using high-quality products.",
//       image: "https://img.freepik.com/free-photo/man-massaging-his-client_23-2148531266.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
//       price: "From $59.99"
//     }
//   ];

//   // Dummy data for brands we use
//   const brands = [
//     "L'Oréal", "Redken", "Olaplex", "Wella", "OPI", 
//     "Essie", "Dermalogica", "CND", "MAC", "NARS", "Bumble and bumble", "Aveda"
//   ];

//   // Dummy data for testimonials
//   const testimonials = [
//     {
//       id: 1,
//       name: "Sarah Johnson",
//       review: "Absolutely love this salon! My stylist understood exactly what I wanted and gave me the best haircut I've ever had.",
//       rating: 5,
//       date: "February 15, 2025",
//       service: "Haircut & Highlights"
//     },
//     {
//       id: 2,
//       name: "Michael Rodriguez",
//       review: "The massage therapy here is incredible. The therapist addressed all my problem areas and I left feeling completely relaxed.",
//       rating: 5,
//       date: "January 28, 2025",
//       service: "Deep Tissue Massage"
//     },
//     {
//       id: 3,
//       name: "Emma Chen",
//       review: "Their facial treatment transformed my skin! The aesthetician was knowledgeable and recommended products perfect for my skin type.",
//       rating: 4,
//       date: "February 10, 2025",
//       service: "Hydrating Facial"
//     }
//   ];

//   return (
//     <div className="bg-white">
//       {/* Hero Section */}
//       <div className="relative bg-pink-600 text-white">
//         <div className="container mx-auto px-4 py-16">
//           <div className="max-w-2xl">
//             <h1 className="text-4xl font-bold mb-4">Luxury Beauty & Wellness Services</h1>
//             <p className="text-xl mb-6">Your destination for premium beauty treatments, hair styling, and relaxation services. Our certified professionals help you look and feel your best.</p>
//             <div className="flex space-x-4">
//               <button className="bg-white text-pink-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
//                 Book Appointment
//               </button>
//               <button className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-pink-700 transition">
//                 View Services
//               </button>
//             </div>
//           </div>
//         </div>
//         <div className="absolute right-0 bottom-0 hidden lg:block w-1/3 h-full">
//           <div className="w-full h-full bg-pink-500 opacity-50"></div>
//         </div>
//       </div>

//       {/* Services Section */}
//       <div className="container mx-auto px-4 py-16">
//         <div className="text-center mb-12">
//           <h2 className="text-3xl font-bold mb-4">Our Beauty Services</h2>
//           <p className="text-gray-600 max-w-2xl mx-auto">
//             We offer a complete range of beauty and wellness services to help you look your best and feel rejuvenated.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {services.map((service) => (
//             <div key={service.id} className=" rounded-lg overflow-hidden shadow-md transition-transform hover:shadow-lg hover:-translate-y-1">
//               <img src={service.image} alt={service.title} className="w-full h-48 object-cover" />
//               <div className="p-6">
//                 <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
//                 <p className="text-gray-600 mb-4">{service.description}</p>
//                 <div className="flex justify-between items-center">
//                   <span className="text-pink-600 font-medium">{service.price}</span>
//                   <Link to={`/services/beauty-salon/${service.id}`} className="text-pink-600 hover:underline">Learn more</Link>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Brands We Use */}
//       <div className="bg-gray-100 py-16">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-12">
//             <h2 className="text-3xl font-bold mb-4">Premium Brands We Use</h2>
//             <p className="text-gray-600 max-w-2xl mx-auto">
//               We use only high-quality, professional-grade products to ensure the best results for our clients.
//             </p>
//           </div>

//           <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
//             {brands.map((brand, index) => (
//               <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center">
//                 <span className="font-semibold text-lg">{brand}</span>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Why Choose Us Section */}
//       <div className="container mx-auto px-4 py-16">
//         <div className="flex flex-col lg:flex-row items-center">
//           <div className="lg:w-1/2 lg:pr-12 mb-8 lg:mb-0">
//             <h2 className="text-3xl font-bold mb-6">Why Choose Our Beauty Salon?</h2>
            
//             <div className="space-y-4">
//               <div className="flex items-start">
//                 <div className="flex-shrink-0 mt-1">
//                   <CheckCircle size={20} className="text-pink-600" />
//                 </div>
//                 <div className="ml-3">
//                   <h3 className="font-semibold">Licensed Beauty Professionals</h3>
//                   <p className="text-gray-600">Our stylists and aestheticians are fully licensed with extensive training and experience.</p>
//                 </div>
//               </div>
              
//               <div className="flex items-start">
//                 <div className="flex-shrink-0 mt-1">
//                   <CheckCircle size={20} className="text-pink-600" />
//                 </div>
//                 <div className="ml-3">
//                   <h3 className="font-semibold">Premium Products</h3>
//                   <p className="text-gray-600">We use only high-quality, professional-grade products for all our services.</p>
//                 </div>
//               </div>
              
//               <div className="flex items-start">
//                 <div className="flex-shrink-0 mt-1">
//                   <CheckCircle size={20} className="text-pink-600" />
//                 </div>
//                 <div className="ml-3">
//                   <h3 className="font-semibold">Satisfaction Guarantee</h3>
//                   <p className="text-gray-600">We're committed to your happiness and will ensure you're thrilled with your results.</p>
//                 </div>
//               </div>
              
//               <div className="flex items-start">
//                 <div className="flex-shrink-0 mt-1">
//                   <CheckCircle size={20} className="text-pink-600" />
//                 </div>
//                 <div className="ml-3">
//                   <h3 className="font-semibold">Relaxing Environment</h3>
//                   <p className="text-gray-600">Our salon is designed to provide a peaceful escape from the stresses of everyday life.</p>
//                 </div>
//               </div>
//             </div>
//           </div>
          
//           <div className="lg:w-1/2">
//             <img src="https://img.freepik.com/free-vector/curiosity-people-concept-illustration_114360-14303.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid" alt="Salon Interior" className="rounded-lg shadow-lg" />
//           </div>
//         </div>
//       </div>

//       {/* Testimonials Section */}
//       <div className="bg-gray-100 py-16">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-12">
//             <h2 className="text-3xl font-bold mb-4">What Our Clients Say</h2>
//             <p className="text-gray-600 max-w-2xl mx-auto">
//               We pride ourselves on exceptional service and client satisfaction. Here's what some of our clients have to say.
//             </p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {testimonials.map((testimonial) => (
//               <div key={testimonial.id} className="bg-white p-6 rounded-lg shadow-md">
//                 <div className="flex items-center mb-4">
//                   {[...Array(5)].map((_, i) => (
//                     <svg 
//                       key={i} 
//                       xmlns="http://www.w3.org/2000/svg" 
//                       className={`h-5 w-5 ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'}`} 
//                       viewBox="0 0 20 20" 
//                       fill="currentColor"
//                     >
//                       <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                     </svg>
//                   ))}
//                 </div>
//                 <p className="text-gray-700 mb-4">"{testimonial.review}"</p>
//                 <div className="border-t pt-4">
//                   <p className="font-semibold">{testimonial.name}</p>
//                   <p className="text-gray-600 text-sm">{testimonial.service}</p>
//                   <p className="text-gray-500 text-sm">{testimonial.date}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       <Contact/>
//       {/* Contact & Location Section */}
//       <div className="bg-gray-800 text-white py-16">
//         <div className="container mx-auto px-4">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
//             <div>
//               <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
              
//               <div className="space-y-4">
//                 <div className="flex items-start">
//                   <div className="flex-shrink-0 mt-1">
//                     <MapPin size={24} className="text-pink-400" />
//                   </div>
//                   <div className="ml-3">
//                     <h3 className="font-semibold text-lg">Address</h3>
//                     <p className="text-gray-300">456 Beauty Boulevard</p>
//                     <p className="text-gray-300">Glamour City, GC 20002</p>
//                   </div>
//                 </div>
                
//                 <div className="flex items-start">
//                   <div className="flex-shrink-0 mt-1">
//                     <Phone size={24} className="text-pink-400" />
//                   </div>
//                   <div className="ml-3">
//                     <h3 className="font-semibold text-lg">Phone</h3>
//                     <p className="text-gray-300">(555) 789-1234</p>
//                   </div>
//                 </div>
                
//                 <div className="flex items-start">
//                   <div className="flex-shrink-0 mt-1">
//                     <Mail size={24} className="text-pink-400" />
//                   </div>
//                   <div className="ml-3">
//                     <h3 className="font-semibold text-lg">Email</h3>
//                     <p className="text-gray-300">appointments@beautysalon.com</p>
//                   </div>
//                 </div>
                
//                 <div className="flex items-start">
//                   <div className="flex-shrink-0 mt-1">
//                     <Clock size={24} className="text-pink-400" />
//                   </div>
//                   <div className="ml-3">
//                     <h3 className="font-semibold text-lg">Hours of Operation</h3>
//                     <p className="text-gray-300">Monday - Friday: 9:00 AM - 8:00 PM</p>
//                     <p className="text-gray-300">Saturday: 9:00 AM - 6:00 PM</p>
//                     <p className="text-gray-300">Sunday: 10:00 AM - 4:00 PM</p>
//                   </div>
//                 </div>
//               </div>
              
//               <div className="mt-8">
//                 <h3 className="font-semibold text-lg mb-4">Follow Us</h3>
//                 <div className="flex space-x-4">
//                   <a href="#" className="text-white hover:text-pink-400 transition">
//                     <Twitter size={24} />
//                   </a>
//                   <a href="#" className="text-white hover:text-pink-400 transition">
//                     <Facebook size={24} />
//                   </a>
//                   <a href="#" className="text-white hover:text-pink-400 transition">
//                     <Instagram size={24} />
//                   </a>
//                 </div>
//               </div>
//             </div>
            
//             <div>
//               <h2 className="text-3xl font-bold mb-6">Find Us</h2>
//               <div className="bg-gray-200 w-full h-64 rounded-lg">
//                 {/* Placeholder for map */}
//                 <div className="w-full h-full flex items-center justify-center bg-gray-300 text-gray-600 rounded-lg">
//                   Map Placeholder
//                 </div>
//               </div>
              
//               <div className="mt-6">
//                 <p className="text-gray-300">
//                   Conveniently located in downtown Glamour City. Free parking available for clients.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BeautySalon;