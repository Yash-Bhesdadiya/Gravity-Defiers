import React, { useContext, useEffect, useState } from 'react'
import AdminNavbar from '../components/AdminNavbar'
import AdminSidebar from '../components/AdminSidebar'
import { AppContent } from '../context/AppContext';
import axios from 'axios';
import { assets } from '../assets/assets';


const ToursSettings = () => {

    const { backendUrl } = useContext(AppContent);
    const API_URL_PICKUP_CITY = `${backendUrl}/api/pickup-cities`;
    const [pickupCities, setPickupCities] = useState([]);
    const [pickupCitiesForm, setPickupCitiesForm] = useState({ cityName: "" });
    const [editingId, setEditingId] = useState(null);


    // Fetch PickupCities
    const fetchPickupCities = async () => {
        try {
          const res = await axios.get(API_URL_PICKUP_CITY);
          setPickupCities(res.data);
        } catch (err) {
          console.error("Error fetching pickupCities:", err);
        }
      };
    
      useEffect(() => {
        fetchPickupCities();
      }, []);
    
      // Handle input change
    const handleChange = (e) => {
        setPickupCitiesForm({ ...pickupCitiesForm, [e.target.name]: e.target.value });
      };
    
    // Add or Update pickupCities
    const handleSubmitPickupCities = async (e) => {
        e.preventDefault();
        try {
          if (editingId) {
            await axios.patch(`${API_URL_TRANSPORTATION}/${editingIdTransportation}`, payload);
          } else {
            await axios.post(API_URL_PICKUP_CITY, pickupCitiesForm);
          }
          fetchPickupCities();
          setPickupCitiesForm({cityName: ""  });
          setEditingId(null);
        } catch (err) {
          console.error("Error saving Pickup Cities:", err);
        }
      }; 
    
      // Edit pickupCities
      const handleEditPickupCities = (pickupCities) => {
        setPickupCitiesForm(pickupCities);
        setEditingId(pickupCities.id);
      };
    
      // Delete pickupCities
      const handleDeletePickupCities = async (id) => {
        try {
          await axios.delete(`${API_URL_PICKUP_CITY}/${id}`);
          fetchPickupCities();
        } catch (err) {
          console.error("Error deleting pickupCities:", err);
        }
      };



  //------------------------------------------------------------------------------------------------------------------------
  // Difficulty
const API_URL_DIFFICULTY = `${backendUrl}/api/difficulty`;
    const [difficulty, setDifficulty] = useState([]);
    const [difficultyForm, setDifficultyForm] = useState({ level: "" });
    const [editingIdDifficulty, setEditingIdDifficulty] = useState(null);


    // Fetch Difficulty
    const fetchDifficulty = async () => {
        try {
          const res = await axios.get(API_URL_DIFFICULTY);
          setDifficulty(res.data);
        } catch (err) {
          console.error("Error fetching Difficulty:", err);
        }
      };
    
      useEffect(() => {
        fetchDifficulty();
      }, []);
    
      // Handle input change
    const handleChangeDifficulty = (e) => {
        setDifficultyForm({ ...difficultyForm, [e.target.name]: e.target.value });
      };
    
    // Add or Update Difficulty
    const handleSubmitDifficulty = async (e) => {
        e.preventDefault();
        try {
          if (editingIdDifficulty) {
            await axios.put(`${API_URL_DIFFICULTY}/${editingIdDifficulty}`, difficultyForm);
          } else {
            await axios.post(API_URL_DIFFICULTY, difficultyForm);
          }
          fetchDifficulty();
          setDifficultyForm({level: ""  });
          setEditingIdDifficulty(null);
        } catch (err) {
          console.error("Error saving Difficulty :", err);
        }
      }; 
    
      // Edit Difficulty
      const handleEditDifficulty = (difficulty) => {
        setDifficultyForm(difficulty);
        setEditingIdDifficulty(difficulty.id);
      };
    
      // Delete Difficulty
      const handleDeleteDifficulty = async (id) => {
        try {
          await axios.delete(`${API_URL_DIFFICULTY}/${id}`);
          fetchDifficulty();
        } catch (err) {
          console.error("Error deleting Difficulty:", err);
        }
      };




// --------------------------------------------------------------------------------------------------------------------------------------

      const API_URL_TRANSPORTATION = `${backendUrl}/api/transportation`;
      const [transportations, setTransportations] = useState([]);
      const [transportationForm, setTransportationForm] = useState({type: "", priceAdjustment: "", pickupCityId: ""});
      const [editingIdTransportation, setEditingIdTransportation] = useState(null);


      // fetch transportation
      const fetchTransportations = async () => {
        try {
          const res = await axios.get(API_URL_TRANSPORTATION);
          setTransportations(res.data);
        } catch (err) {
          console.error("Error fetching Transportation:", err);
        }
      };

      useEffect(() => {
        fetchTransportations();
      }, []);

      //handle input changes
      const handleChangeTransportation = (e) => {
        setTransportationForm({ ...transportationForm, [e.target.name]: e.target.value });
      };

      // Add or Update Transportation
          const handleSubmitTransportation = async (e) => {
        e.preventDefault();
        try {
          if (editingIdTransportation) {
            await axios.put(`${API_URL_TRANSPORTATION}/${editingIdTransportation}`, transportationForm);
          } else {
            await axios.post(API_URL_TRANSPORTATION, transportationForm);
          }
          fetchTransportations();
          setTransportationForm({ type: "", priceAdjustment: "", pickupCityId: "" });
          setEditingIdTransportation(null);
        } catch (err) {
          console.error("Error saving Transportation:", err);
        }
      };
      //edit Transportation
      const handleEditTransportation = (item) => {
        setTransportationForm({
          type: item.type,
          priceAdjustment: item.priceAdjustment,
          pickupCityId: item.pickupCityId
        });
        setEditingIdTransportation(item.id);
      };

      // delete  Transportation
      const handleDeleteTransportation = async (id) => {
        try {
          await axios.delete(`${API_URL_TRANSPORTATION}/${id}`);
          fetchTransportations();
        } catch (err) {
          console.error("Error deleting Transportation:", err);
        }
      };

// ---------------------------------------------------------------------------------------------------------------------------

const API_URL_PICKUP_PRICE = `${backendUrl}/api/tourPickupPrice`;
    const [pickupPrices, setPickupPrices] = useState([]);
    const [pickupPriceForm, setPickupPriceForm] = useState({
        tourId: "",
        pickupCityId: "",
        transportationId: "",
        price: ""
    });
    const [editingIdPickupPrice, setEditingIdPickupPrice] = useState(null);

    // Fetch Pickup Prices
    const fetchPickupPrices = async () => {
      try {
          const res = await axios.get(API_URL_PICKUP_PRICE);
          setPickupPrices(res.data);
      } catch (err) {
          console.error("Error fetching pickup prices:", err);
      }
  };

  useEffect(() => {
      fetchPickupPrices();
  }, []);

  // Handle input change
  const handleChangePickupPrice = (e) => {
      setPickupPriceForm({ ...pickupPriceForm, [e.target.name]: e.target.value });
  };

  // Add or Update Pickup Price
  const handleSubmitPickupPrice = async (e) => {
      e.preventDefault();
      try {
          if (editingIdPickupPrice) {
              await axios.put(`${API_URL_PICKUP_PRICE}/${editingIdPickupPrice}`, pickupPriceForm);
          } else {
              await axios.post(API_URL_PICKUP_PRICE, pickupPriceForm);
          }
          fetchPickupPrices();
          setPickupPriceForm({ tourId: "", pickupCityId: "", transportationId: "", price: "" });
          setEditingIdPickupPrice(null);
      } catch (err) {
          console.error("Error saving pickup price:", err);
      }
  };

  // Edit Pickup Price
  const handleEditPickupPrice = (pickupPrice) => {
      setPickupPriceForm(pickupPrice);
      setEditingIdPickupPrice(pickupPrice.id);
  };

  // Delete Pickup Price
  const handleDeletePickupPrice = async (id) => {
      try {
          await axios.delete(`${API_URL_PICKUP_PRICE}/${id}`);
          fetchPickupPrices();
      } catch (err) {
          console.error("Error deleting pickup price:", err);
      }
  };



  // ----------------------------------------------------------------------------------------------------------------------

  const [tours, setTours] = useState([]);
const API_URL_TOURS = `${backendUrl}/api/tours`;

const fetchTours = async () => {
  try {
    const res = await axios.get(API_URL_TOURS);
    setTours(res.data);
  } catch (err) {
    console.error("Error fetching tours:", err);
  }
};

useEffect(() => {
  fetchTours();
}, []);


  return (
    <div className='flex flex-col min-h-screen overflow-x-hidden'>
        <AdminNavbar/>
        <div className='flex'>
        <AdminSidebar/>
        
        <div className="p-6 w-full grid gap-10 grid-cols-1 lg:grid-cols-2">

        <div className='p-4 w-full'>

        <form onSubmit={handleSubmitPickupCities} className="flex flex-col gap-4 bg-slate-100 mt-5 p-6 rounded-lg shadow-md w-full max-w-xl max-h-fit  mb-6">
      <h1 className="text-3xl max-sm:text-xl md:text-2xl font-bold mb-6">Add Pickup Cities</h1>

        <input type="text" name="cityName" value={pickupCitiesForm.cityName} onChange={handleChange} placeholder="Add Pickup City" className="input-field border border-cyan-900 p-2 " required />
        <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 transition duration-200 text-white p-2 rounded-md mt-4">
          {editingId ? "Update Details" : "Add City"}
        </button>
      </form>

      <div className="w-full mt-5 max-w-xl">

            {pickupCities.length === 0 ? (
                    <p className="text-center text-gray-500">No Cities found.</p>
                    ) : (
                        pickupCities.map((pickupCities) => (
                        <div key={pickupCities.id} className="bg-white p-4 mb-2 rounded-lg shadow flex justify-between items-center">
                        <div className='max-w-[70%] flex flex-col gap-2 '>
                            <p className="text-gray-600">{pickupCities.cityName}</p>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => handleEditPickupCities(pickupCities)} className="px-3 py-1 ">
                                        <img src={assets.edit_icon} className='h-4 w-4' alt="" />
                            
                            </button>
                            <button onClick={() => handleDeletePickupCities(pickupCities.id)} className="px-3 py-1 ">
                            <img src={assets.delete_icon} className='h-4 w-4' alt="" />

                            </button>
                        </div>
                        </div>
                    ))
                    )}

      </div>

        </div>


        <div className='p-4 w-full'>

          <form onSubmit={handleSubmitDifficulty} className="flex flex-col gap-4 bg-slate-100 mt-5 p-6 rounded-lg shadow-md w-full max-w-xl max-h-fit  mb-6">
          <h1 className="text-3xl max-sm:text-xl md:text-2xl font-bold mb-6">Add Difficulty Level</h1>

          <input type="text" name="level" value={difficultyForm.level} onChange={handleChangeDifficulty} placeholder="Add Difficulty Level" className="input-field border border-cyan-900 p-2 " required />
          <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 transition duration-200 text-white p-2 rounded-md mt-4">
            {editingIdDifficulty ? "Update Details" : "Add Difficuty Level"}
          </button>
          </form>

      <div className="w-full mt-5 max-w-xl">

        {difficulty.length === 0 ? (
                <p className="text-center text-gray-500">No Levels found.</p>
                ) : (
                    difficulty.map((difficulty) => (
                    <div key={difficulty.id} className="bg-white p-4 mb-2 rounded-lg shadow flex justify-between items-center">
                    <div className='max-w-[70%] flex flex-col gap-2 '>
                        <p className="text-gray-600">{difficulty.level}</p>
                    </div>
                    <div className="flex gap-2">
                        <button onClick={() => handleEditDifficulty(difficulty)} className="px-3 py-1 ">
                                    <img src={assets.edit_icon} className='h-4 w-4' alt="" />
                        
                        </button>
                        <button onClick={() => handleDeleteDifficulty(difficulty.id)} className="px-3 py-1 ">
                        <img src={assets.delete_icon} className='h-4 w-4' alt="" />

                        </button>
                    </div>
                    </div>
                ))
                )}

</div>

        </div>

        
        <div className='p-4 w-full'>
                        <form onSubmit={handleSubmitPickupPrice} className="flex flex-col gap-4 bg-slate-100 mt-5 p-6 rounded-lg shadow-md w-full max-w-xl max-h-fit  mb-6">
                            <h1 className="text-3xl max-sm:text-xl md:text-2xl font-bold mb-6">Add Pickup Price</h1>

                            {/* <input type="number" name="tourId" value={pickupPriceForm.tourId} onChange={handleChangePickupPrice} placeholder="Tour ID" className="input-field border border-cyan-900 p-2 " required /> */}
                            <select
                                name="tourId"
                                value={pickupPriceForm.tourId}
                                onChange={handleChangePickupPrice}
                                className="border border-cyan-900 p-2"
                                required
                              >
                                <option value="">Select Tour</option>
                                {tours.map((tour) => (
                                  <option key={tour.id} value={tour.id}>
                                    {tour.tourName}
                                  </option>
                                ))}
                              </select>
                            {/* <input type="number" name="pickupCityId" value={pickupPriceForm.pickupCityId} onChange={handleChangePickupPrice} placeholder="Pickup City ID" className="input-field border border-cyan-900 p-2 " required /> */}
                            <select name="pickupCityId" value={pickupPriceForm.pickupCityId} onChange={handleChangePickupPrice} className="border border-cyan-900 p-2" required>
                                <option value="">Select Pickup City</option>
                                {pickupCities.map(city => (
                                  <option key={city.id} value={city.id}>{city.cityName}</option>
                                ))}
                              </select>
                            {/* <input type="number" name="transportationId" value={pickupPriceForm.transportationId} onChange={handleChangePickupPrice} placeholder="Transportation ID" className="input-field border border-cyan-900 p-2 " required /> */}
                            <select name="transportationId" value={pickupPriceForm.transportationId} onChange={handleChangePickupPrice} className="border border-cyan-900 p-2" required>
                            <option value="">Select Transportation</option>
                              {transportations.map((t) => (
                                <option key={t.id} value={t.id}>
                                  {t.type}
                                </option>
                              ))}
                                </select>
                            <input type="number" name="price" value={pickupPriceForm.price} onChange={handleChangePickupPrice} placeholder="Price" className="input-field border border-cyan-900 p-2 " required />
                            <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 transition duration-200 text-white p-2 rounded-md mt-4">
                                {editingIdPickupPrice ? "Update Price" : "Add Pickup Price"}
                            </button>
                        </form>

                        <div className="w-full mt-5 max-w-xl">
                            {pickupPrices.length === 0 ? (
                                <p className="text-center text-gray-500">No pickup prices found.</p>
                            ) : (
                                pickupPrices.map((pickupPrice) => (
                                    <div key={pickupPrice.id} className="bg-white p-4 mb-2 rounded-lg shadow flex justify-between items-center">
                                        <div className='max-w-[70%] flex flex-col gap-2 '>
                                            <p className="text-gray-600">Tour: {pickupPrice.tour.tourName} | City: {pickupPrice.pickupCity.cityName} | Transportation: {pickupPrice.transportation.type}</p>
                                            <p className="text-gray-600">Price: {pickupPrice.price}</p>
                                        </div>
                                        <div className="flex gap-2">
                                            <button onClick={() => handleEditPickupPrice(pickupPrice)} className="px-3 py-1 ">
                                                <img src={assets.edit_icon} className='h-4 w-4' alt="" />
                                            </button>
                                            <button onClick={() => handleDeletePickupPrice(pickupPrice.id)} className="px-3 py-1 ">
                                                <img src={assets.delete_icon} className='h-4 w-4' alt="" />
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
        </div>

        <div className='p-4 w-full'>
        <form onSubmit={handleSubmitTransportation} className="flex flex-col gap-4 bg-slate-100 mt-5 p-6 rounded-lg shadow-md w-full max-w-xl max-h-fit  mb-6">
  <h1 className="text-3xl max-sm:text-xl md:text-2xl font-bold mb-6">Add Transportation</h1>

  {/* Type */}
  <input 
    type="text" 
    name="type" 
    value={transportationForm.type} 
    onChange={handleChangeTransportation} 
    placeholder="Transportation Type" 
    className="input-field border border-cyan-900 p-2" 
    required 
  />

  {/* Price Adjustment */}
  <input 
    type="number" 
    name="priceAdjustment" 
    value={transportationForm.priceAdjustment} 
    onChange={handleChangeTransportation} 
    placeholder="Price Adjustment" 
    className="input-field border border-cyan-900 p-2" 
    required 
  />

  {/* Pickup City */}
  <select 
    name="pickupCityId" 
    value={transportationForm.pickupCityId} 
    onChange={handleChangeTransportation} 
    className="border border-cyan-900 p-2" 
    required
  >
    <option value="">Select Pickup City</option>
    {pickupCities.map((city) => (
      <option key={city.id} value={city.id}>
        {city.cityName}
      </option>
    ))}
  </select>

  <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 transition duration-200 text-white p-2 rounded-md mt-4">
    {editingIdTransportation ? "Update Transportation" : "Add Transportation"}
  </button>
</form>


  <div className="mt-5 max-w-xl">
    {transportations.length === 0 ? (
      <p className="text-center text-gray-500">No transportation options found.</p>
    ) : (
      transportations.map((item) => (
        <div key={item.id} className="bg-white p-4 mb-2 rounded-lg shadow flex justify-between items-center">
          <div>
            <p className="font-semibold">{item.type}</p>
            <p className="text-gray-600">Adjustment: ₹{item.priceAdjustment}</p>
            <p className="text-sm text-gray-400">City: {item.pickupCity?.cityName}</p>
            </div>
          <div className="flex gap-2">
            <button onClick={() => handleEditTransportation(item)} className="px-3 py-1">
              <img src={assets.edit_icon} className='h-4 w-4' alt="edit" />
            </button>
            <button onClick={() => handleDeleteTransportation(item.id)} className="px-3 py-1">
              <img src={assets.delete_icon} className='h-4 w-4' alt="delete" />
            </button>
          </div>
        </div>
      ))
    )}
  </div>
        </div>




</div>







        </div> 
    </div>
  )
}

export default ToursSettings
