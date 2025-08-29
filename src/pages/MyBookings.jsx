import React, { useState } from "react";
import { Calendar, CheckCircle, Clock, XCircle, Search, Filter, ChevronLeft, ChevronRight, MapPin, Star, Phone, Info } from "lucide-react";

const MyBooking = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const bookingsPerPage = 6;

  // Enhanced booking data with more details
  const allBookings = [
    { 
      id: 1, 
      service: "Air Conditioner Repair", 
      date: "2025-03-05", 
      time: "10:00 AM", 
      status: "Completed", 
      technician: "John Smith",
      location: "123 Main Street",
      rating: 4.8,
      price: "$120",
      contactNo: "+1 234-567-8901",
      imageUrl: "https://img.freepik.com/free-photo/young-indian-man-with-laptop-gray-wall_231208-2622.jpg?t=st=1743488869~exp=1743492469~hmac=f8f7293101aeaff648db268aee6a70e20b3d9420319ae8097223e5a81509d9d3&w=1380"
    },
    { 
      id: 2, 
      service: "Washing Machine Repair", 
      date: "2025-03-06", 
      time: "12:00 PM", 
      status: "Pending", 
      technician: "Emma Davis",
      location: "456 Oak Avenue",
      rating: 4.5,
      price: "$85",
      contactNo: "+1 345-678-9012",
      imageUrl: "https://img.freepik.com/free-photo/young-indian-man-with-laptop-gray-wall_231208-2622.jpg?t=st=1743488869~exp=1743492469~hmac=f8f7293101aeaff648db268aee6a70e20b3d9420319ae8097223e5a81509d9d3&w=1380"
    },
    { 
      id: 3, 
      service: "Refrigerator Repair", 
      date: "2025-03-07", 
      time: "3:00 PM", 
      status: "Cancelled", 
      technician: "Michael Brown",
      location: "789 Pine Boulevard",
      rating: 4.2,
      price: "$95",
      contactNo: "+1 456-789-0123",
      imageUrl: "https://img.freepik.com/free-photo/young-indian-man-with-laptop-gray-wall_231208-2622.jpg?t=st=1743488869~exp=1743492469~hmac=f8f7293101aeaff648db268aee6a70e20b3d9420319ae8097223e5a81509d9d3&w=1380"
    },
    { 
      id: 4, 
      service: "Microwave Repair", 
      date: "2025-03-08", 
      time: "11:00 AM", 
      status: "Completed", 
      technician: "Sarah Wilson",
      location: "321 Elm Street",
      rating: 4.9,
      price: "$65",
      contactNo: "+1 567-890-1234",
      imageUrl: "https://img.freepik.com/free-photo/young-indian-man-with-laptop-gray-wall_231208-2622.jpg?t=st=1743488869~exp=1743492469~hmac=f8f7293101aeaff648db268aee6a70e20b3d9420319ae8097223e5a81509d9d3&w=1380"
    },
    { 
      id: 5, 
      service: "Dishwasher Installation", 
      date: "2025-03-09", 
      time: "2:00 PM", 
      status: "Pending", 
      technician: "David Martinez",
      location: "654 Maple Road",
      rating: 4.7,
      price: "$150",
      contactNo: "+1 678-901-2345",
      imageUrl: "https://img.freepik.com/free-photo/young-indian-man-with-laptop-gray-wall_231208-2622.jpg?t=st=1743488869~exp=1743492469~hmac=f8f7293101aeaff648db268aee6a70e20b3d9420319ae8097223e5a81509d9d3&w=1380"
    },
    { 
      id: 6, 
      service: "TV Mounting", 
      date: "2025-03-10", 
      time: "9:00 AM", 
      status: "Pending", 
      technician: "Lisa Johnson",
      location: "987 Cedar Lane",
      rating: 4.4,
      price: "$110",
      contactNo: "+1 789-012-3456",
      imageUrl: "https://img.freepik.com/free-photo/young-indian-man-with-laptop-gray-wall_231208-2622.jpg?t=st=1743488869~exp=1743492469~hmac=f8f7293101aeaff648db268aee6a70e20b3d9420319ae8097223e5a81509d9d3&w=1380"
    },
    { 
      id: 7, 
      service: "Plumbing Service", 
      date: "2025-03-11", 
      time: "4:00 PM", 
      status: "Completed", 
      technician: "Robert Taylor",
      location: "135 Birch Street",
      rating: 4.6,
      price: "$130",
      contactNo: "+1 890-123-4567",
      imageUrl: "https://img.freepik.com/free-photo/young-indian-man-with-laptop-gray-wall_231208-2622.jpg?t=st=1743488869~exp=1743492469~hmac=f8f7293101aeaff648db268aee6a70e20b3d9420319ae8097223e5a81509d9d3&w=1380"
    },
    { 
      id: 8, 
      service: "Electrical Repair", 
      date: "2025-03-12", 
      time: "1:00 PM", 
      status: "Cancelled", 
      technician: "Jennifer Garcia",
      location: "246 Willow Avenue",
      rating: 4.3,
      price: "$90",
      contactNo: "+1 901-234-5678",
      imageUrl: "https://img.freepik.com/free-photo/young-indian-man-with-laptop-gray-wall_231208-2622.jpg?t=st=1743488869~exp=1743492469~hmac=f8f7293101aeaff648db268aee6a70e20b3d9420319ae8097223e5a81509d9d3&w=1380"
    },
  ];

  // Filter bookings based on search term and status
  const filteredBookings = allBookings.filter(booking => {
    const matchesSearch = booking.service.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          booking.technician.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "All" || booking.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Pagination logic
  const indexOfLastBooking = currentPage * bookingsPerPage;
  const indexOfFirstBooking = indexOfLastBooking - bookingsPerPage;
  const currentBookings = filteredBookings.slice(indexOfFirstBooking, indexOfLastBooking);
  const totalPages = Math.ceil(filteredBookings.length / bookingsPerPage);

  const getStatusIcon = (status) => {
    switch (status) {
      case "Completed":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "Pending":
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case "Cancelled":
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-800";
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "Cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "";
    }
  };

  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header with statistics */}
        <div className="bg-gradient-to-r from-red-600 to-red-500 rounded-lg shadow-xl p-4 md:p-6 mb-8 text-white">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-2">My Bookings</h1>
              <p className="text-red-100 text-sm md:text-base">Manage all your service appointments in one place</p>
            </div>
            
            <div className="mt-4 md:mt-0 grid grid-cols-3 gap-3 md:gap-6 w-full md:w-auto">
              <div className="text-center bg-black bg-opacity-20 p-2 md:p-3 rounded-lg backdrop-blur-sm">
                <p className="text-xl md:text-2xl font-bold">{allBookings.length}</p>
                <p className="text-xs md:text-sm">Total</p>
              </div>
              <div className="text-center bg-green-500 bg-opacity-20 p-2 md:p-3 rounded-lg backdrop-blur-sm">
                <p className="text-xl md:text-2xl font-bold">{allBookings.filter(b => b.status === "Completed").length}</p>
                <p className="text-xs md:text-sm">Completed</p>
              </div>
              <div className="text-center bg-yellow-500 bg-opacity-20 p-2 md:p-3 rounded-lg backdrop-blur-sm">
                <p className="text-xl md:text-2xl font-bold">{allBookings.filter(b => b.status === "Pending").length}</p>
                <p className="text-xs md:text-sm">Pending</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Main content */}
        <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 mb-8">
          {/* Search and Filter Section */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 md:py-3 border border-gray-200 rounded-xl focus:ring-red-500 focus:border-red-500 bg-gray-50"
                placeholder="Search by service or technician..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="md:w-64">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <Filter className="h-5 w-5 text-gray-400" />
                </div>
                <select
                  className="block w-full pl-10 pr-3 py-2 md:py-3 border border-gray-200 rounded-xl focus:ring-red-500 focus:border-red-500 bg-gray-50 appearance-none"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="All">All Status</option>
                  <option value="Completed">Completed</option>
                  <option value="Pending">Pending</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>
          </div>
          
          {/* Bookings Grid */}
          {currentBookings.length > 0 ? (
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {currentBookings.map((booking) => (
                <div key={booking.id} className="border border-gray-200 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 flex flex-col">
                  {/* Service Header */}
                  <div className="bg-gradient-to-r from-red-600 to-red-500 p-4 text-white relative">
                    <div className="flex justify-between items-start">
                      <div>
                        <h2 className="text-lg md:text-xl font-semibold mb-1 pr-16">{booking.service}</h2>
                        <p className="text-red-100 text-sm">{booking.price}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusClass(booking.status)} flex items-center gap-1 whitespace-nowrap`}>
                        {getStatusIcon(booking.status)}
                        <span className="hidden sm:inline">{booking.status}</span>
                      </span>
                    </div>
                  </div>
                  
                  {/* Booking Details */}
                  <div className="p-4 flex-grow">
                    {/* Technician Info */}
                    <div className="flex items-center mb-4 pb-4 border-b border-gray-100">
                      <img 
                        src={booking.imageUrl} 
                        alt={booking.technician} 
                        className="w-10 h-10 md:w-12 md:h-12 rounded-full mr-3 object-cover"
                      />
                      <div className="min-w-0"> {/* Prevent flex items from growing beyond container */}
                        <p className="font-medium text-gray-800 truncate">{booking.technician}</p>
                        <div className="flex items-center text-sm text-gray-500">
                          <Star className="h-4 w-4 text-yellow-400 mr-1 flex-shrink-0" />
                          <span>{booking.rating}</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Booking Details */}
                    <div className="space-y-3 text-sm">
                      <div className="flex items-start">
                        <Calendar className="h-4 w-4 mr-3 text-red-500 flex-shrink-0 mt-1" />
                        <span className="text-gray-600 break-words">{booking.date}</span>
                      </div>
                      
                      <div className="flex items-start">
                        <Clock className="h-4 w-4 mr-3 text-red-500 flex-shrink-0 mt-1" />
                        <span className="text-gray-600 break-words">{booking.time}</span>
                      </div>
                      
                      <div className="flex items-start">
                        <MapPin className="h-4 w-4 mr-3 text-red-500 flex-shrink-0 mt-1" />
                        <span className="text-gray-600 break-words">{booking.location}</span>
                      </div>
                      
                      <div className="flex items-start">
                        <Phone className="h-4 w-4 mr-3 text-red-500 flex-shrink-0 mt-1" />
                        <span className="text-gray-600 break-words">{booking.contactNo}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="bg-gray-50 px-4 py-3 border-t flex justify-between items-center">
                    <button className="text-gray-600 hover:text-gray-800 font-medium text-sm flex items-center">
                      <Info className="h-4 w-4 mr-1" />
                      <span className="hidden sm:inline">Details</span>
                    </button>
                    
                    <button className="px-3 py-1 sm:px-4 sm:py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-colors truncate">
                      {booking.status === "Completed" ? "Rebook" : booking.status === "Cancelled" ? "Book Again" : "Manage"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-gray-50 rounded-xl">
              <XCircle className="h-12 w-12 mx-auto text-gray-400 mb-3" />
              <p className="text-lg text-gray-500">No bookings found matching your criteria.</p>
              <button className="mt-4 px-6 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors">
                Book a New Service
              </button>
            </div>
          )}
          
          {/* Pagination */}
          {filteredBookings.length > bookingsPerPage && (
            <div className="flex justify-center mt-8 gap-1 md:gap-2">
              <button 
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-2 py-1 md:px-3 md:py-2 rounded-lg border border-gray-200 bg-white text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                <ChevronLeft className="h-4 w-4 md:h-5 md:w-5" />
              </button>
              
              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-3 py-1 md:px-4 md:py-2 rounded-lg ${
                      currentPage === page
                        ? "bg-red-600 text-white"
                        : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
              
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-2 py-1 md:px-3 md:py-2 rounded-lg border border-gray-200 bg-white text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                <ChevronRight className="h-4 w-4 md:h-5 md:w-5" />
              </button>
            </div>
          )}
          
          {/* Upcoming Services */}
          <div className="mt-12 pt-6 border-t border-gray-200">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Upcoming Services</h2>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Service</th>
                    <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date & Time</th>
                    <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">Technician</th>
                    <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-3 md:px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {allBookings
                    .filter(booking => booking.status === "Pending")
                    .slice(0, 3)
                    .map(booking => (
                      <tr key={booking.id} className="hover:bg-gray-50">
                        <td className="px-3 md:px-6 py-4 whitespace-nowrap">
                          <div className="font-medium text-gray-900 text-sm md:text-base truncate max-w-xs">{booking.service}</div>
                          <div className="text-xs md:text-sm text-gray-500 truncate max-w-xs">{booking.location}</div>
                        </td>
                        <td className="px-3 md:px-6 py-4 whitespace-nowrap">
                          <div className="text-xs md:text-sm text-gray-900">{booking.date}</div>
                          <div className="text-xs md:text-sm text-gray-500">{booking.time}</div>
                        </td>
                        <td className="px-3 md:px-6 py-4 whitespace-nowrap text-xs md:text-sm text-gray-500 hidden md:table-cell">
                          {booking.technician}
                        </td>
                        <td className="px-3 md:px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(booking.status)}`}>
                            {booking.status}
                          </span>
                        </td>
                        <td className="px-3 md:px-6 py-4 whitespace-nowrap text-right text-xs md:text-sm font-medium">
                          <button className="text-red-600 hover:text-red-900">Reschedule</button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        
        {/* Action Button */}
        <div className="fixed bottom-6 right-6">
          <button className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-red-600 text-white shadow-lg flex items-center justify-center hover:bg-red-700 transition-colors">
            <Calendar className="h-5 w-5 md:h-6 md:w-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MyBooking;