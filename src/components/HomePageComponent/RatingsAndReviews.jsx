import { Star } from "lucide-react";

export default function RatingsAndReviews() {
  const stats = [
    { value: "3 Million+", label: "Appliances Serviced" },
    { value: "25 Lacs+", label: "Happy Customers" },
    { value: "4.0 ★", label: "Average Rating" },
    { value: "1000+", label: "Touch Points In India" },
  ];

  const reviews = [
    {
      title: "Fantastic Service and Prompt Repair",
      text: "My AC stopped working during summer. OCSA technician came within hours and fixed it perfectly. Very professional service and reasonable price. Highly recommended!",
      name: "Karan Arora",
      platform: "Facebook",
      rating: 5,
    },
    {
      title: "Same Day Repair",
      text: "My refrigerator broke down suddenly. I called OCSA and they sent a technician the same day. The repair was quick and efficient. Great experience with professional service!",
      name: "Aman Malhotra",
      platform: "Twitter",
      rating: 4,
    },
    {
      title: "Excellent Customer Support",
      text: "Had an issue with my washing machine. The customer service was very responsive and the technician fixed it in no time. Will definitely use their services again!",
      name: "Priya Sharma",
      platform: "Google",
      rating: 5,
    },
  ];

  return (
    <div className="py-16 bg-gradient-to-b from-red-50 to-white">
      <div className="container mx-auto px-4">
        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="bg-white p-6 rounded-xl shadow-sm border border-red-100 text-center hover:shadow-md transition-shadow duration-300"
            >
              <div className="text-3xl font-bold text-red-600 mb-2">{stat.value}</div>
              <div className="text-sm font-medium text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">What Our Customers Say</h2>
          <div className="w-24 h-1 bg-red-500 mx-auto"></div>
        </div>

        {/* Reviews Section */}
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border-t-4 border-red-500"
            >
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className={i < review.rating ? "text-red-500 fill-red-500" : "text-gray-300"}
                  />
                ))}
              </div>
              
              <h3 className="text-xl font-bold mb-3 text-gray-800">{review.title}</h3>
              
              <p className="text-gray-600 mb-6 italic">"{review.text}"</p>
              
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full flex items-center justify-center mr-3 text-white font-medium bg-red-500">
                  {review.platform === "Facebook" ? "F" : 
                   review.platform === "Twitter" ? "T" : "G"}
                </div>
                <div>
                  <div className="font-semibold text-gray-800">{review.name}</div>
                  <div className="text-sm text-gray-500">via {review.platform}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300">
            Read More Reviews
          </button>
        </div>
      </div>
    </div>
  );
}