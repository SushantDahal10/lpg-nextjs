// Card.jsx
import React from "react";

const Card = ({ image, title, description, price, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-xl transition-transform duration-300 hover:-translate-y-1 cursor-pointer"
    >
      {image && (
        <img src={image} alt={title} className="h-48 w-full object-cover" />
      )}
      <div className="p-4">
        <h3 className="font-semibold text-lg text-gray-800">{title}</h3>
        <p className="text-gray-500 text-sm mt-1">{description}</p>
        {price && (
          <p className="text-blue-600 font-bold mt-3 text-md">${price}</p>
        )}
      </div>
    </div>
  );
};

export default Card;
