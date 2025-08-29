import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Search } from "lucide-react";

const ApplianceSelector = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedAppliance, setSelectedAppliance] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownRef]);

  const appliances = [
    {
      name: "Refrigerator",
      icon: "/api/placeholder/48/48"
    },
    {
      name: "Washing Machine",
      icon: "/api/placeholder/48/48"
    },
    {
      name: "Air Conditioner",
      icon: "/api/placeholder/48/48"
    },
    {
      name: "Microwave",
      icon: "/api/placeholder/48/48"
    },
    {
      name: "Water Purifier",
      icon: "/api/placeholder/48/48"
    },
    {
      name: "Television",
      icon: "/api/placeholder/48/48"
    }
  ];

  const filteredAppliances = appliances.filter(appliance => 
    appliance.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelect = (appliance) => {
    setSelectedAppliance(appliance);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <div 
        className="w-full p-3 border rounded-md flex justify-between items-center cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{selectedAppliance || "SELECT APPLIANCE"}</span>
        <ChevronDown size={20} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </div>
      
      {isOpen && (
        <div className="absolute left-0 right-0 mt-1 bg-white border rounded-md shadow-lg z-10">
          <div className="p-3 border-b">
            <h2 className="text-lg font-medium mb-3">Select Appliance</h2>
            <div className="relative">
              <input
                type="text"
                placeholder="Search Appliances"
                className="w-full pl-9 pr-4 py-2 border rounded-md"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4 p-4">
            {filteredAppliances.map((appliance, index) => (
              <div 
                key={index}
                className="flex flex-col items-center justify-center p-2 cursor-pointer hover:bg-gray-100 rounded-md"
                onClick={() => handleSelect(appliance.name)}
              >
                <img src={appliance.icon} alt={appliance.name} className="w-12 h-12 mb-2" />
                <span className="text-center text-sm">{appliance.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ApplianceSelector;