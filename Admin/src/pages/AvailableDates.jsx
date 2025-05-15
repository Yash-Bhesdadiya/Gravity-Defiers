import React, { useContext, useEffect, useState } from 'react';
import AdminNavbar from '../components/AdminNavbar';
import AdminSidebar from '../components/AdminSidebar';
import { AppContent } from '../context/AppContext';
import axios from 'axios';
import { assets } from '../assets/assets';

const AvailableDates = () => {
  const { backendUrl } = useContext(AppContent);
  const API_URL_AVAILABILITY = `${backendUrl}/api/tourAvailability`;
  const API_URL_TOURS = `${backendUrl}/api/tours`;

  const [tours, setTours] = useState([]);
  const [availableDates, setAvailableDates] = useState([]);

  const [formData, setFormData] = useState({
    tourId: '',
    date: ''
  });

  const [editingId, setEditingId] = useState(null);

  // Fetch Tours
  const fetchTours = async () => {
    try {
      const res = await axios.get(API_URL_TOURS);
      setTours(res.data);
    } catch (err) {
      console.error('Error fetching tours:', err);
    }
  };

  // Fetch Available Dates
  const fetchAvailableDates = async () => {
    try {
      const res = await axios.get(API_URL_AVAILABILITY);
      setAvailableDates(res.data);
    } catch (err) {
      console.error('Error fetching available dates:', err);
    }
  };

  useEffect(() => {
    fetchTours();
    fetchAvailableDates();
  }, []);

  // Input handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      tourId: parseInt(formData.tourId),
      date: new Date(formData.date)
    };

    try {
      if (editingId) {
        await axios.put(`${API_URL_AVAILABILITY}/${editingId}`, payload);
      } else {
        await axios.post(API_URL_AVAILABILITY, payload);
      }
      fetchAvailableDates();
      setFormData({ tourId: '', date: '' });
      setEditingId(null);
    } catch (err) {
      console.error('Error saving availability:', err);
    }
  };

  // Edit handler
  const handleEdit = (availability) => {
    setFormData({
      tourId: availability.tourId,
      date: availability.date.split('T')[0]
    });
    setEditingId(availability.id);
  };

  // Delete handler
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL_AVAILABILITY}/${id}`);
      fetchAvailableDates();
    } catch (err) {
      console.error('Error deleting availability:', err);
    }
  };

  return (
    <div className='flex flex-col min-h-screen overflow-x-hidden'>
      <AdminNavbar />
      <div className='flex'>
        <AdminSidebar />

        <div className='p-6 w-full grid gap-10 grid-cols-1 lg:grid-cols-2'>
          <div className='p-4 w-full'>
            <form onSubmit={handleSubmit} className='flex flex-col gap-4 bg-slate-100 mt-5 p-6 rounded-lg shadow-md w-full max-w-xl mb-6'>
              <h1 className='text-3xl max-sm:text-xl md:text-2xl font-bold mb-6'>{editingId ? 'Edit Available Date' : 'Add Available Date'}</h1>

              <select name='tourId' value={formData.tourId} onChange={handleChange} className='border border-cyan-900 p-2' required>
                <option value=''>Select Tour</option>
                {tours.map((tour) => (
                  <option key={tour.id} value={tour.id}>{tour.tourName}</option>
                ))}
              </select>

              <input type='date' name='date' value={formData.date} onChange={handleChange} className='border border-cyan-900 p-2' required />

              <button type='submit' className='w-full bg-cyan-600 hover:bg-cyan-700 transition duration-200 text-white p-2 rounded-md mt-4'>
                {editingId ? 'Update Date' : 'Add Date'}
              </button>
            </form>

            <div className='w-full mt-5 max-w-xl'>
              {availableDates.length === 0 ? (
                <p className='text-center text-gray-500'>No available dates found.</p>
              ) : (
                tours.map((tour) => {
                  const datesForTour = availableDates.filter(avail => avail.tourId === tour.id);
                  if (datesForTour.length === 0) return null; // skip tours with no dates

                  return (
                    <div key={tour.id} className='bg-white p-4 mb-4 rounded-lg shadow'>
                      <h2 className='text-lg font-bold mb-2'>{tour.tourName}</h2>
                      {datesForTour.map((avail) => (
                        <div key={avail.id} className='flex justify-between items-center mb-2 border-b pb-2'>
                        <p className='text-sm text-gray-700'>{new Date(avail.date).toLocaleDateString('en-GB')}</p>
                        <div className='flex gap-2'>
                            <button onClick={() => handleEdit(avail)} className='px-3 py-1'>
                              <img src={assets.edit_icon} className='h-4 w-4' alt='edit' />
                            </button>
                            <button onClick={() => handleDelete(avail.id)} className='px-3 py-1'>
                              <img src={assets.delete_icon} className='h-4 w-4' alt='delete' />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AvailableDates;
