import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Contact from '../Contact';

const HomeAppliances = () => {


  // Dummy data for services
  const services = [
    {
      id: 1,
      title: "Refrigerator Repair",
      description: "Expert repairs for all refrigerator brands. We fix cooling issues, ice makers, water dispensers, and more.",
      image: "https://img.freepik.com/free-vector/urban-real-estate-searching-concept-illustrated_23-2148651960.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      price: "$75 - $150"
    },
    {
      id: 2,
      title: "Washer & Dryer Service",
      description: "Solutions for washing machines and dryers that won't start, leak, make noise, or have performance issues.",
      image: "https://img.freepik.com/free-vector/urban-real-estate-searching-concept-illustrated_23-2148651960.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      price: "$65 - $120"
    },
    {
      id: 3,
      title: "Dishwasher Repair",
      description: "We repair water leaks, drainage problems, cleaning issues, and electrical faults in all dishwasher models.",
      image: "https://img.freepik.com/free-vector/urban-real-estate-searching-concept-illustrated_23-2148651960.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      price: "$70 - $130"
    },
    {
      id: 4,
      title: "Oven/Stove Repair",
      description: "Get your cooking appliances back to perfect condition. We fix heating elements, controls, and more.",
      image: "https://img.freepik.com/free-vector/urban-real-estate-searching-concept-illustrated_23-2148651960.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      price: "$80 - $160"
    },
    {
      id: 5,
      title: "Microwave Repair",
      description: "Fast and effective repairs for all types of microwaves, from countertop to built-in models.",
      image: "https://img.freepik.com/free-vector/urban-real-estate-searching-concept-illustrated_23-2148651960.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      price: "$60 - $100"
    },
    {
      id: 6,
      title: "AC & Heating Service",
      description: "Comprehensive repair and maintenance for all home heating and cooling systems.",
      image: "https://img.freepik.com/free-vector/urban-real-estate-searching-concept-illustrated_23-2148651960.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid",
      price: "$90 - $200"
    }
  ];

  // Dummy data for testimonials
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      review: "The technician fixed my refrigerator quickly and for a reasonable price. Very professional service!",
      rating: 5,
      date: "February 15, 2025"
    },
    {
      id: 2,
      name: "Michael Thompson",
      review: "I've used their services for both my washer and dishwasher. Always reliable and honest about what needs to be fixed.",
      rating: 5,
      date: "January 28, 2025"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      review: "Great same-day service for my broken oven. The technician was knowledgeable and courteous.",
      rating: 4,
      date: "February 22, 2025"
    }
  ];

  // Dummy data for technicians
  const technicians = [
    {
      id: 1,
      name: "John Davis",
      specialty: "Refrigeration Specialist",
      experience: "15 years",
      image: "https://img.freepik.com/free-photo/smiling-auto-mechanic-with-wrench-standing-hands-folded-white-background_662251-2939.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid"
    },
    {
      id: 2,
      name: "Maria Garcia",
      specialty: "Laundry Appliance Expert",
      experience: "12 years",
      image: "https://img.freepik.com/free-photo/smiling-auto-mechanic-with-wrench-standing-hands-folded-white-background_662251-2939.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid"
    },
    {
      id: 3,
      name: "Robert Wilson",
      specialty: "HVAC Technician",
      experience: "10 years",
      image: "https://img.freepik.com/free-photo/smiling-auto-mechanic-with-wrench-standing-hands-folded-white-background_662251-2939.jpg?ga=GA1.1.1460921148.1740985002&semt=ais_hybrid"
    }
  ];

  

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative bg-red-600 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold mb-4">Professional Home Appliance Repairs</h1>
            <p className="text-xl mb-6">Fast, reliable repair services for all major home appliances with a 90-day warranty</p>
            <div className="flex space-x-4">
              <button className="bg-white text-red-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                Book a Service
              </button>
              <button className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition">
                See Services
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
          <h2 className="text-3xl font-bold mb-4">Our Repair Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We offer comprehensive repair services for all major home appliances from all brands. Our certified technicians can handle any issue quickly and efficiently.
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
                  <Link to={`/services/home-appliances/${service.id}`} className="text-red-600 hover:underline">Learn more</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose Our Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We take pride in offering the highest quality appliance repair services in the area, backed by our satisfaction guarantee.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 text-center lg:grid-cols-4 gap-6">
            <div className="bg-white p-6  items-center text-center flex flex-col justify-center  rounded-lg shadow-md">
              <div className="w-12 h-12 text-center  bg-red-100 rounded-full flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">90-Day Warranty</h3>
              <p className="text-gray-600">All our repairs come with a 90-day warranty on both parts and labor.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md items-center text-center flex flex-col justify-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Same-Day Service</h3>
              <p className="text-gray-600">We offer same-day service for most appliance repairs on request.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md items-center text-center flex flex-col justify-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Certified Technicians</h3>
              <p className="text-gray-600">Our technicians are factory-trained and certified for all major brands.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md items-center text-center flex flex-col justify-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Upfront Pricing</h3>
              <p className="text-gray-600">We provide detailed estimates before beginning any work, with no hidden fees.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Technicians Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Meet Our Expert Technicians</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our team of experienced and certified technicians are ready to solve your appliance problems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {technicians.map((tech) => (
            <div key={tech.id} className="text-center">
              <img src={tech.image} alt={tech.name} className="w-40 h-40 rounded-full mx-auto mb-4 object-cover" />
              <h3 className="text-xl font-semibold mb-1">{tech.name}</h3>
              <p className="text-red-600 mb-2">{tech.specialty}</p>
              <p className="text-gray-600">{tech.experience} of experience</p>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">What Our Customers Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Don't just take our word for it. Here's what our satisfied customers have to say about our services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center mb-4">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <svg 
                      key={index}
                      xmlns="http://www.w3.org/2000/svg" 
                      className={`h-5 w-5 ${index < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'}`} 
                      viewBox="0 0 20 20" 
                      fill="currentColor"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 mb-4">"{testimonial.review}"</p>
                <div className="flex justify-between items-center">
                  <span className="font-semibold">{testimonial.name}</span>
                  <span className="text-gray-500 text-sm">{testimonial.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Contact/>
    </div>
  );
};

export default HomeAppliances;