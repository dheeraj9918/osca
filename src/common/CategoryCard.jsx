import React from "react";

const CategoryCard = ({homeAppliances}) => {
  return (
    <div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {homeAppliances.map((appliance, index) => (
          <div
            key={index}
            className="bg-red-50 p-4 rounded-2xl text-center hover:bg-red-100 transition duration-300 cursor-pointer shadow-md flex flex-col items-center justify-between h-48"
          >
            <img
              src={appliance.image}
              alt={appliance.name}
              className="w-20 h-20 object-contain mb-4"
            />
            <span className="font-medium text-sm">{appliance.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryCard;
