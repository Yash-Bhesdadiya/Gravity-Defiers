import React, { useContext, useEffect, useState } from 'react';
import AdminNavbar from '../components/AdminNavbar';
import AdminSidebar from '../components/AdminSidebar';
import { AppContent } from '../context/AppContext';
import axios from 'axios';
import { assets } from '../assets/assets';

const Booking = () => {
  const { backendUrl } = useContext(AppContent);
  const API_URL_BOOKINGS = `${backendUrl}/api/bookings`;

  const [bookings, setBookings] = useState([]);

  // Fetch bookings
  const fetchBookings = async () => {
    try {
      const res = await axios.get(API_URL_BOOKINGS);
      setBookings(res.data);
    } catch (err) {
      console.error('Error fetching bookings:', err);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div className='flex flex-col min-h-screen overflow-x-hidden'>
      <AdminNavbar />
      <div className='flex'>
        <AdminSidebar />

        <div className='p-6 w-full'>
          <h1 className='text-3xl max-sm:text-xl md:text-2xl font-bold mb-6'>All Bookings</h1>

          {bookings.length === 0 ? (
            <p className='text-center text-gray-500'>No bookings found.</p>
          ) : (
            bookings.map((booking) => (
              <div key={booking.id} className='bg-white p-4 mb-4 rounded-lg shadow flex flex-col gap-2'>

                {/* User */}
                <p className='text-gray-800 font-semibold'>
                  {booking.user?.name || 'Unknown User'}
                </p>

                {/* Tour */}
                <p className='text-sm text-gray-500'>
                  Tour: {booking.tour?.tourName || 'Unknown Tour'}
                </p>

                {/* City & Transport */}
                <p className='text-sm text-gray-500'>
                  City: {booking.pickupCity?.cityName || 'Unknown City'} | Transport: {booking.transportation?.type || 'Unknown'}
                </p>

                {/* Travelers */}
                <p className='text-sm text-gray-500'>
                  Travelers: {booking.numberOfTravelers} | Price: ₹{booking.totalPrice}
                </p>

                {/* Date */}
                <p className='text-sm text-gray-500'>
                  Date: {new Date(booking.tourAvailability?.date).toLocaleDateString()}
                </p>

                {/* Booking Created At */}
                <p className='text-xs text-gray-400'>
                  Booked on: {new Date(booking.createdAt).toLocaleString()}
                </p>

                {/* Travelers Info */}
                <div className='mt-2'>
                  <p className='font-semibold'>Travelers:</p>
                  {booking.travelers && booking.travelers.length > 0 ? (
                    booking.travelers.map((traveler) => (
                      <div key={traveler.id} className='ml-4 text-sm text-gray-600'>
                        • {traveler.name}, Age: {traveler.age}, Contact: {traveler.contactNo}
                      </div>
                    ))
                  ) : (
                    <p className='ml-4 text-sm text-gray-400'>No traveler details</p>
                  )}
                </div>

              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Booking;
