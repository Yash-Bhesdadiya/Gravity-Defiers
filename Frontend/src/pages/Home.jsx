// // src/pages/Home.jsx
// import React, { useEffect, useState } from 'react'
// import Navbar from '../components/Navbar'
// import Footer from '../components/Footer'
// import TourCard from '../components/TourCard'
// import axios from 'axios'

// const Home = () => {
//   const [tours, setTours] = useState([])

//   useEffect(() => {
//     const fetchTours = async () => {
//       try {
//         const res = await axios.get('http://localhost:5000/api/tours')
//         setTours(res.data)
//       } catch (err) {
//         console.error('Error fetching tours:', err)
//       }
//     }
//     fetchTours()
//   }, [])

//   return (
//     <div className="overscroll-none">
//       <div className="bg-cyan-800 lg:px-[7vw] max-sm:px-[5vw] md:px-[7vw]">
//         <Navbar />
//       </div>

//       <div className="p-6 lg:px-[7vw] grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
//         {tours.map((tour) => (
//           <TourCard key={tour.id} tour={tour} />
//         ))}
//       </div>

//       <Footer />
//     </div>
//   )
// }

// export default Home
// src/pages/Home.jsx
// src/pages/Home.jsx
import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import TourCard from '../components/TourCard';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Home = () => {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTours = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/tours');
        // Ensure we're working with an array
        const toursData = Array.isArray(response.data) ? response.data : [];
        setTours(toursData);
      } catch (err) {
        setError(err.message || 'Failed to fetch tours');
        setTours([]); // Ensure tours is always an array
      } finally {
        setLoading(false);
      }
    };

    fetchTours();
  }, []);

  return (
    <div className="overscroll-none min-h-screen flex flex-col">
      <div className="bg-cyan-800 lg:px-[7vw] max-sm:px-[5vw] md:px-[7vw]">
        <Navbar />
      </div>

      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Discover Amazing Tours</h1>
          <p className="text-gray-600">Explore our collection of exciting adventures</p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-700"></div>
          </div>
        ) : error ? (
          <div className="text-center text-red-500">{error}</div>
        ) : tours.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            No tours available at the moment. Please check back later.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {tours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Home;