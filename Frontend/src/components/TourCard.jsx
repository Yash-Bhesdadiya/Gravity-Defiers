// src/components/TourCard.jsx
// import React from 'react'
// import { Link } from 'react-router-dom'

// const TourCard = ({ tour }) => {
//   return (
//     <Link to={`/tours/${tour.id}`}>
//       <div className="rounded-lg overflow-hidden shadow-md hover:shadow-lg transition">
//         <img
//           src={`http://localhost:5000/uploads/${tour.coverImage}`}
//           alt={tour.tourName}
//           className="w-full h-52 object-cover"
//         />
//         <div className="p-4 bg-white">
//           <h2 className="text-xl font-semibold">{tour.tourName}</h2>
//         </div>
//       </div>
//     </Link>
//   )
// }

// export default TourCard


// src/components/TourCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const TourCard = ({ tour }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:scale-105">
      <div className="relative h-48 overflow-hidden">
        <img
  src={tour.coverImage ? `http://localhost:5000/uploads/${tour.coverImage}` : '/default-tour.jpg'}
  alt={tour.tourName}
  className="w-full h-48 object-cover"
  onError={(e) => {
    e.target.src = '/default-tour.jpg';
    e.target.alt = 'Default tour image';
  }}
/>
      </div>
      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{tour.tourName}</h3>
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-600">
            Duration: {tour.duration} days
          </span>
          <span className="text-sm font-medium text-cyan-700">
            {tour.difficulty?.level}
          </span>
        </div>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {tour.description || 'Explore this amazing tour'}
        </p>
        <Link 
          to={`/tours/${tour.id}`}
          className="block w-full bg-cyan-700 hover:bg-cyan-800 text-white text-center py-2 rounded-md transition-colors duration-300"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default TourCard;