import React , { useEffect, useRef, useState } from "react";

export default function CustomLocationSelector({
  initialLocation,
  onLocationSelect,
}) {
  // This component wraps the existing LocationSelector to connect it to parent state
  const [currentLocation, setCurrentLocation] = useState(initialLocation || "Delhi");


  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Update both local and parent state when location changes
  const updateLocation = (newLocation) => {
    setCurrentLocation(newLocation);
    onLocationSelect(newLocation); // Inform parent component
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownRef]);

  // Get current location using Geolocation API
  const getCurrentLocation = () => {
    setIsLoading(true);
    setError(null);

    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      setIsLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        handleLocationSuccess(latitude, longitude);
      },
      (error) => {
        console.error("Geolocation error:", error);
        setError(
          "Unable to retrieve your location: " +
            getGeolocationErrorMessage(error)
        );
        setIsLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 30000,
      }
    );
  };

  // User-friendly error messages for geolocation errors
  const getGeolocationErrorMessage = (error) => {
    switch (error.code) {
      case error.PERMISSION_DENIED:
        return "Location permission denied.";
      case error.POSITION_UNAVAILABLE:
        return "Location information is unavailable.";
      case error.TIMEOUT:
        return "Request timed out.";
      default:
        return "An unknown error occurred.";
    }
  };

  // Handle successful location retrieval with modified behavior
  const handleLocationSuccess = (latitude, longitude) => {
    // Simulate getting a location name based on coordinates
    simulateGeocodingResult(latitude, longitude)
      .then((locationName) => {
        updateLocation(locationName); // Update both local and parent state
        setIsLoading(false);
        setIsDropdownOpen(false);
      })
      .catch((err) => {
        updateLocation(
          `Location: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`
        );
        setIsLoading(false);
        setIsDropdownOpen(false);
      });
  };

  // Simulate geocoding - identical to original component
  const simulateGeocodingResult = (latitude, longitude) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const sampleLocations = [
          { lat: 28.6139, lng: 77.209, name: "Central Delhi" },
          { lat: 28.5355, lng: 77.391, name: "Noida, Uttar Pradesh" },
          { lat: 28.4595, lng: 77.0266, name: "Gurugram, Haryana" },
          { lat: 28.7041, lng: 77.1025, name: "North Delhi" },
          { lat: 19.076, lng: 72.8777, name: "Mumbai, Maharashtra" },
          { lat: 12.9716, lng: 77.5946, name: "Bangalore, Karnataka" },
          { lat: 22.5726, lng: 88.3639, name: "Kolkata, West Bengal" },
          { lat: 13.0827, lng: 80.2707, name: "Chennai, Tamil Nadu" },
          { lat: 17.385, lng: 78.4867, name: "Hyderabad, Telangana" },
        ];

        let nearestLocation = sampleLocations[0];
        let shortestDistance = calculateDistance(
          latitude,
          longitude,
          sampleLocations[0].lat,
          sampleLocations[0].lng
        );

        sampleLocations.forEach((loc) => {
          const distance = calculateDistance(
            latitude,
            longitude,
            loc.lat,
            loc.lng
          );
          if (distance < shortestDistance) {
            shortestDistance = distance;
            nearestLocation = loc;
          }
        });

        if (shortestDistance < 0.1) {
          resolve(nearestLocation.name);
        } else {
          resolve(
            `Near ${nearestLocation.name} (${shortestDistance.toFixed(
              1
            )}km away)`
          );
        }
      }, 1000);
    });
  };

  // Calculate distance between two points using Haversine formula
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(deg2rad(lat1)) *
        Math.cos(deg2rad(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c;
    return d;
  };

  const deg2rad = (deg) => {
    return deg * (Math.PI / 180);
  };

  // Handle selecting a predefined location with modified behavior
  const selectLocation = (loc) => {
    updateLocation(loc); // Update both local and parent state
    setIsDropdownOpen(false);
  };

  // Common locations for quick selection
  const commonLocations = [
    "I.P.Extension, Patparganj-Delhi",
    "Connaught Place, New Delhi",
    "Lajpat Nagar, Delhi",
    "Noida Sector 62, UP",
    "Gurugram Sector 29, Haryana",
  ];

  return (
    <div className="relative" ref={dropdownRef}>
      <div
        className="flex w-full p-3 border rounded-md justify-between items-center cursor-pointer"
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
      >
        <span className="ml-1 text-sm truncate max-w-xs">
          {isLoading ? "Getting location..." : currentLocation}
        </span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={`h-4 w-4 ml-1 text-gray-500 transform transition-transform ${
            isDropdownOpen ? "rotate-180" : ""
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
      </div>

      {isDropdownOpen && (
        <div className="absolute left-0 mt-2 bg-white rounded-md shadow-lg py-1 z-20 w-full p-3 border justify-between items-center cursor-pointer">
          <div className="px-4 py-2 border-b">
            <button
              onClick={getCurrentLocation}
              disabled={isLoading}
              className="w-full flex items-center justify-center bg-red-600 text-white py-2 rounded hover:bg-red-700 transition"
            >
              {isLoading ? (
                <span className="flex items-center">
                  <svg
                    className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Locating...
                </span>
              ) : (
                <>
                  <svg
                    className="h-4 w-4 mr-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  Use my current location
                </>
              )}
            </button>
            {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
          </div>

          <div className="py-1">
            <p className="px-4 py-1 text-xs text-gray-500 font-medium">
              POPULAR LOCATIONS
            </p>
            {commonLocations.map((loc, index) => (
              <button
                key={index}
                onClick={() => selectLocation(loc)}
                className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                {loc}
              </button>
            ))}
          </div>

          <div className="px-4 py-2 border-t">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for area, street name..."
                className="w-full px-3 py-2 border rounded text-sm focus:outline-none focus:ring-1 focus:ring-red-500"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

