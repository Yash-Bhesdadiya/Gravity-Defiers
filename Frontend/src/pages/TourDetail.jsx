import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { AppContent } from "../context/appContext";

const TourDetail = () => {
  const { id } = useParams();
  const { userData: user } = useContext(AppContent);
  const navigate = useNavigate();
  const [tour, setTour] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedPickup, setSelectedPickup] = useState(null);
  const [selectedTransport, setSelectedTransport] = useState(null);
  const [travelers, setTravelers] = useState([{ name: '', age: '', contactNo: '' }]);
  const [currentStep, setCurrentStep] = useState(1);
  const [pickupCities, setPickupCities] = useState([]);
  const [transportOptions, setTransportOptions] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [tourRes, citiesRes, transportRes] = await Promise.all([
          axios.get(`http://localhost:5000/api/tours/${id}`),
          axios.get('http://localhost:5000/api/pickup-cities'),
          axios.get('http://localhost:5000/api/transportation')
        ]);
        
        setTour(tourRes.data);
        setPickupCities(citiesRes.data);
        setTransportOptions(transportRes.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const getImageUrl = (filename) => {
    if (!filename) return '/default-tour.jpg';
    return `http://localhost:5000/uploads/${filename}`;
  };

  const groupDatesByMonth = () => {
    if (!tour?.availability) return {};
    
    return tour.availability.reduce((acc, avail) => {
      const date = new Date(avail.date);
      const monthYear = date.toLocaleString('default', { month: 'long', year: 'numeric' });
      
      if (!acc[monthYear]) {
        acc[monthYear] = [];
      }
      
      acc[monthYear].push({
        date: avail.date,
        day: date.getDate(),
        availabilityId: avail.id
      });
      
      return acc;
    }, {});
  };

  const calculateTotalPrice = () => {
    const basePrice = tour?.basePrice ? Number(tour.basePrice) : 0;
    const transportAdjustment = selectedTransport 
      ? Number(transportOptions.find(t => t.id === selectedTransport)?.priceAdjustment) || 0
      : 0;
    
    return (basePrice + transportAdjustment) * travelers.length;
  };

  const handleAddTraveler = () => {
    setTravelers([...travelers, { name: '', age: '', contactNo: '' }]);
  };

  const handleTravelerChange = (index, field, value) => {
    const updated = [...travelers];
    updated[index][field] = value;
    setTravelers(updated);
  };

const handleBookNow = async () => {
  try {
    if (!user) {
      alert('Please login to book a tour');
      navigate('/login');
      return;
    }

    const bookingData = {
      userId: user.id,
      tourId: tour.id,
      pickupCityId: selectedPickup,
      transportationId: selectedTransport,
      tourAvailabilityId: selectedDate.availabilityId,
      numberOfTravelers: travelers.length,
      totalPrice: calculateTotalPrice(),
      travelers: travelers.map(t => ({
        name: t.name,
        age: Number(t.age),
        contactNo: t.contactNo
      }))
    };

    const response = await axios.post(
      'http://localhost:5000/api/bookings',
      bookingData,
      {
        withCredentials: true,
        headers: { 'Content-Type': 'application/json' }
      }
    );

    navigate(`/booking-confirmation/${response.data.id}`);
  } catch (err) {
    console.error('Booking failed:', err);
    alert(`Booking failed: ${err.response?.data?.message || err.message}`);
  }
};


  const dateGroups = groupDatesByMonth();
  const allImages = [
    tour?.coverImage,
    tour?.image1,
    tour?.image2,
    tour?.image3
  ].filter(img => img);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-700"></div>
      </div>
    );
  }

  if (error) {
    return <div className="text-center text-red-500 py-8">{error}</div>;
  }

  if (!tour) {
    return <div className="text-center py-8">Tour not found</div>;
  }

  return (
    <div className="overscroll-none min-h-screen flex flex-col">
      <div className="bg-cyan-800 lg:px-[7vw] max-sm:px-[5vw] md:px-[7vw]">
        <Navbar />
      </div>

      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="mb-4">
          <Link to="/" className="text-cyan-700 hover:text-cyan-800">
            &larr; Back to Tours
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <Carousel
              showArrows={true}
              showThumbs={false}
              infiniteLoop={true}
              autoPlay={true}
              interval={5000}
              className="rounded-lg overflow-hidden shadow-lg"
            >
              {allImages.map((img, index) => (
                <div key={index} className="h-96">
                  <img
                    src={getImageUrl(img)}
                    alt={`${tour.tourName} ${index + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = '/default-tour.jpg';
                      e.target.alt = 'Default tour image';
                    }}
                  />
                </div>
              ))}
            </Carousel>
          </div>

          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{tour.tourName}</h1>
            
            <div className="flex items-center mb-4">
              <span className="bg-cyan-100 text-cyan-800 px-3 py-1 rounded-full text-sm font-medium mr-3">
                {tour.difficulty?.level}
              </span>
              <span className="text-gray-600">
                Duration: {tour.duration} days | Max Altitude: {tour.maxAltitude}m
              </span>
            </div>

            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">Description</h2>
              <p className="text-gray-700">{tour.description}</p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="flex mb-6">
                <div className={`flex-1 text-center border-b-2 ${currentStep >= 1 ? 'border-cyan-600' : 'border-gray-300'} pb-2`}>
                  <span className={`inline-block w-8 h-8 rounded-full ${currentStep >= 1 ? 'bg-cyan-600 text-white' : 'bg-gray-200'} flex items-center justify-center`}>1</span>
                  <p className="mt-2 text-sm">Select Date</p>
                </div>
                <div className={`flex-1 text-center border-b-2 ${currentStep >= 2 ? 'border-cyan-600' : 'border-gray-300'} pb-2`}>
                  <span className={`inline-block w-8 h-8 rounded-full ${currentStep >= 2 ? 'bg-cyan-600 text-white' : 'bg-gray-200'} flex items-center justify-center`}>2</span>
                  <p className="mt-2 text-sm">Options</p>
                </div>
                <div className={`flex-1 text-center border-b-2 ${currentStep >= 3 ? 'border-cyan-600' : 'border-gray-300'} pb-2`}>
                  <span className={`inline-block w-8 h-8 rounded-full ${currentStep >= 3 ? 'bg-cyan-600 text-white' : 'bg-gray-200'} flex items-center justify-center`}>3</span>
                  <p className="mt-2 text-sm">Traveler Info</p>
                </div>
              </div>

              {currentStep === 1 && (
                <div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-4">Select Your Date</h2>
                  {Object.entries(dateGroups).map(([monthYear, dates]) => (
                    <div key={monthYear} className="mb-6">
                      <h3 className="text-lg font-medium text-gray-700 mb-3">{monthYear}</h3>
                      <div className="flex flex-wrap gap-3">
                        {dates.map((date) => (
                          <button
                            key={date.date}
                            onClick={() => {
                              setSelectedDate(date);
                              setCurrentStep(2);
                            }}
                            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all
                              ${selectedDate?.date === date.date 
                                ? 'bg-cyan-700 text-white' 
                                : 'bg-white text-gray-700 border border-gray-300 hover:border-cyan-500'
                              }`}
                          >
                            {date.day}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {currentStep === 2 && (
                <div>
                  <div className="flex items-center mb-4">
                    <button 
                      onClick={() => setCurrentStep(1)}
                      className="text-cyan-700 hover:text-cyan-800 mr-2"
                    >
                      ← Back
                    </button>
                    <h2 className="text-xl font-semibold text-gray-800">Booking Options</h2>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-lg font-medium text-gray-700 mb-3">Join us from</h3>
                    <div className="flex flex-wrap gap-3">
                      {pickupCities.map(city => (
                        <button
                          key={city.id}
                          onClick={() => setSelectedPickup(city.id)}
                          className={`px-4 py-2 rounded-full transition-all
                            ${selectedPickup === city.id 
                              ? 'bg-cyan-700 text-white' 
                              : 'bg-white text-gray-700 border border-gray-300 hover:border-cyan-500'
                            }`}
                        >
                          {city.cityName}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-lg font-medium text-gray-700 mb-3">Transportation</h3>
                    <div className="flex flex-wrap gap-3">
                      {transportOptions.map(transport => (
                        <button
                          key={transport.id}
                          onClick={() => setSelectedTransport(transport.id)}
                          className={`px-4 py-2 rounded-full transition-all
                            ${selectedTransport === transport.id 
                              ? 'bg-cyan-700 text-white' 
                              : 'bg-white text-gray-700 border border-gray-300 hover:border-cyan-500'
                            }`}
                        >
                          {transport.type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {selectedPickup && selectedTransport && (
                    <button
                      onClick={() => setCurrentStep(3)}
                      className="w-full mt-4 py-2 px-4 rounded-md bg-cyan-700 text-white font-medium hover:bg-cyan-800"
                    >
                      Continue to Traveler Info
                    </button>
                  )}
                </div>
              )}

              {currentStep === 3 && (
                <div>
                  <div className="flex items-center mb-4">
                    <button 
                      onClick={() => setCurrentStep(2)}
                      className="text-cyan-700 hover:text-cyan-800 mr-2"
                    >
                      ← Back
                    </button>
                    <h2 className="text-xl font-semibold text-gray-800">Traveler Information</h2>
                  </div>

                  {travelers.map((traveler, index) => (
                    <div key={index} className="mb-6 p-4 bg-white rounded-lg shadow-sm">
                      <h3 className="text-lg font-medium text-gray-700 mb-3">Traveler {index + 1}</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm text-gray-600 mb-1">Full Name</label>
                          <input
                            type="text"
                            value={traveler.name}
                            onChange={(e) => handleTravelerChange(index, 'name', e.target.value)}
                            className="w-full p-2 border border-gray-300 rounded-md"
                            placeholder="John Doe"
                          />
                        </div>
                        <div>
                          <label className="block text-sm text-gray-600 mb-1">Age</label>
                          <input
                            type="number"
                            value={traveler.age}
                            onChange={(e) => handleTravelerChange(index, 'age', e.target.value)}
                            className="w-full p-2 border border-gray-300 rounded-md"
                            placeholder="25"
                            min="1"
                          />
                        </div>
                        <div>
                          <label className="block text-sm text-gray-600 mb-1">Contact No</label>
                          <input
                            type="tel"
                            value={traveler.contactNo}
                            onChange={(e) => handleTravelerChange(index, 'contactNo', e.target.value)}
                            className="w-full p-2 border border-gray-300 rounded-md"
                            placeholder="+1234567890"
                          />
                        </div>
                      </div>
                    </div>
                  ))}

                  <button
                    onClick={handleAddTraveler}
                    className="w-full py-2 px-4 rounded-md border border-cyan-700 text-cyan-700 font-medium hover:bg-cyan-50 mb-4"
                  >
                    + Add Another Traveler
                  </button>

                  <div className="bg-white p-4 rounded-lg shadow-sm mb-4">
                    <h3 className="text-lg font-medium text-gray-700 mb-2">Booking Summary</h3>
                    
                    <div className="flex justify-between mb-1">
                      <span>Tour Base Price:</span>
                      <span>₹{tour?.basePrice ? Number(tour.basePrice).toLocaleString() : 'N/A'}</span>
                    </div>
                    
                    {selectedTransport && (
                      <div className="flex justify-between mb-1">
                        <span>Transport ({transportOptions.find(t => t.id === selectedTransport)?.type}):</span>
                        <span>
                          ₹{Number(transportOptions.find(t => t.id === selectedTransport)?.priceAdjustment || 0).toLocaleString()}
                        </span>
                      </div>
                    )}
                    
                    <div className="flex justify-between mb-1 border-t border-gray-200 pt-1">
                      <span className="font-medium">Price per person:</span>
                      <span className="font-medium">
                        ₹{(
                          (tour?.basePrice ? Number(tour.basePrice) : 0) + 
                          (transportOptions.find(t => t.id === selectedTransport)?.priceAdjustment || 0
                        ).toLocaleString())}
                      </span>
                    </div>
                    
                    <div className="flex justify-between mb-1">
                      <span>Number of Travelers:</span>
                      <span>{travelers.length}</span>
                    </div>
                    
                    <div className="flex justify-between font-semibold text-lg border-t border-gray-200 pt-2">
                      <span>Total Price:</span>
                      <span>₹{calculateTotalPrice().toLocaleString()}</span>
                    </div>
                  </div>

                  <button
                    // onClick={handleBookNow}
                    disabled={!travelers.every(t => t.name && t.age && t.contactNo)}
                    className={`w-full py-2 px-4 rounded-md text-white font-medium ${
                      !travelers.every(t => t.name && t.age && t.contactNo) 
                        ? 'bg-gray-400 cursor-not-allowed' 
                        : 'bg-cyan-700 hover:bg-cyan-800'
                    }`}
                  >
                    Complete Booking
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default TourDetail;