import React, { useContext, useEffect, useState } from 'react';
import AdminNavbar from '../components/AdminNavbar';
import AdminSidebar from '../components/AdminSidebar';
import { AppContent } from '../context/AppContext';
import axios from 'axios';
import { assets } from '../assets/assets';

const ToursSettings = () => {
  const { backendUrl } = useContext(AppContent);
  const API_URL_TOUR = `${backendUrl}/api/tours`;
  const API_URL_DIFFICULTY = `${backendUrl}/api/difficulty`;

  const [tours, setTours] = useState([]);
  const [difficulties, setDifficulties] = useState([]);

  const [formData, setFormData] = useState({
    tourName: '',
    duration: '',
    difficultyId: '',
    ageGroup: '',
    maxAltitude: ''
  });

  const [editingId, setEditingId] = useState(null);

  // Fetch Tours
  const fetchTours = async () => {
    try {
      const res = await axios.get(API_URL_TOUR);
      setTours(res.data);
    } catch (err) {
      console.error('Error fetching tours:', err);
    }
  };

  // Fetch Difficulties
  const fetchDifficulties = async () => {
    try {
      const res = await axios.get(API_URL_DIFFICULTY);
      setDifficulties(res.data);
    } catch (err) {
      console.error('Error fetching difficulties:', err);
    }
  };

  useEffect(() => {
    fetchTours();
    fetchDifficulties();
  }, []);

  // Input handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Submit handler
  const handleSubmitTour = async (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      duration: parseInt(formData.duration),
      difficultyId: parseInt(formData.difficultyId),
      maxAltitude: parseInt(formData.maxAltitude)
    };

    try {
      if (editingId) {
        await axios.put(`${API_URL_TOUR}/${editingId}`, payload);
      } else {
        await axios.post(API_URL_TOUR, payload);
      }
      fetchTours();
      setFormData({ tourName: '', duration: '', difficultyId: '', ageGroup: '', maxAltitude: '' });
      setEditingId(null);
    } catch (err) {
      console.error('Error saving tour:', err);
    }
  };

  // Edit handler
  const handleEditTour = (tour) => {
    setFormData({
      tourName: tour.tourName,
      duration: tour.duration,
      difficultyId: tour.difficultyId,
      ageGroup: tour.ageGroup,
      maxAltitude: tour.maxAltitude
    });
    setEditingId(tour.id);
  };

  // Delete handler
  const handleDeleteTour = async (id) => {
    try {
      await axios.delete(`${API_URL_TOUR}/${id}`);
      fetchTours();
    } catch (err) {
      console.error('Error deleting tour:', err);
    }
  };

  // Find difficulty name by id
  const getDifficultyName = (id) => {
    const diff = difficulties.find((d) => d.id === id);
    return diff ? diff.name : 'Unknown';
  };

  return (
    <div className='flex flex-col min-h-screen overflow-x-hidden'>
      <AdminNavbar />
      <div className='flex'>
        <AdminSidebar /> 

        <div className='p-6 w-full grid gap-10 grid-cols-1 lg:grid-cols-2'>
          <div className='p-4 w-full'>
            <form onSubmit={handleSubmitTour} className='flex flex-col gap-4 bg-slate-100 mt-5 p-6 rounded-lg shadow-md w-full mb-6'>
              <h1 className='text-3xl max-sm:text-xl md:text-2xl font-bold mb-6'>{editingId ? 'Edit Tour' : 'Add New Tour'}</h1>

              <input type='text' name='tourName' value={formData.tourName} onChange={handleChange} placeholder='Tour Name' className='border border-cyan-900 p-2' required />
              <input type='number' name='duration' value={formData.duration} onChange={handleChange} placeholder='Duration (in days)' className='border border-cyan-900 p-2' required />

              <select name='difficultyId' value={formData.difficultyId} onChange={handleChange} className='border border-cyan-900 p-2' required>
                <option value=''>Select Difficulty</option>
                {difficulties.map((diff) => (
                  <option key={diff.id} value={diff.id}>{diff.level}</option>
                ))}
              </select>

              <input type='text' name='ageGroup' value={formData.ageGroup} onChange={handleChange} placeholder='Age Group (e.g. 18-35)' className='border border-cyan-900 p-2' required />
              <input type='number' name='maxAltitude' value={formData.maxAltitude} onChange={handleChange} placeholder='Max Altitude (m)' className='border border-cyan-900 p-2' required />

              <button type='submit' className='w-full bg-cyan-600 hover:bg-cyan-700 transition duration-200 text-white p-2 rounded-md mt-4'>
                {editingId ? 'Update Tour' : 'Add Tour'}
              </button>
            </form>

            <div className='w-full mt-5 max-w-xl'>
              {tours.length === 0 ? (
                <p className='text-center text-gray-500'>No tours found.</p>
              ) : (
                tours.map((tour) => (
                  <div key={tour.id} className='bg-white p-4 mb-2 rounded-lg shadow flex justify-between items-center'>
                    <div className='max-w-[70%] flex flex-col gap-1'>
                      <p className='text-gray-800 font-semibold'>{tour.tourName}</p>
                      <p className='text-sm text-gray-500'>
                      {tour.duration} days | Difficulty: {tour.difficulty?.level || 'N/A'} | Age: {tour.ageGroup} | Altitude: {tour.maxAltitude}m
                      </p>
                    </div>
                    <div className='flex gap-2'>
                      <button onClick={() => handleEditTour(tour)} className='px-3 py-1'>
                        <img src={assets.edit_icon} className='h-4 w-4' alt='edit' />
                      </button>
                      <button onClick={() => handleDeleteTour(tour.id)} className='px-3 py-1'>
                        <img src={assets.delete_icon} className='h-4 w-4' alt='delete' />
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
  );
};

export default ToursSettings;
