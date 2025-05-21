import React, { useContext, useEffect, useState } from 'react';
import AdminNavbar from '../components/AdminNavbar';
import AdminSidebar from '../components/AdminSidebar';
import { AppContent } from '../context/AppContext';
import axios from 'axios';
import { assets } from '../assets/assets';

const AddTours = () => {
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
    maxAltitude: '',
    description: '',
    basePrice: '' // Added basePrice field
  });

  const [images, setImages] = useState({
    coverImage: null,
    image1: null,
    image2: null,
    image3: null,
  });

  const [editingId, setEditingId] = useState(null);

  const fetchTours = async () => {
    try {
      const res = await axios.get(API_URL_TOUR);
      setTours(res.data);
    } catch (err) {
      console.error('Error fetching tours:', err);
    }
  };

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const { name, files } = e.target;
    setImages((prev) => ({ ...prev, [name]: files[0] }));
  };

  const handleSubmitTour = async (e) => {
    e.preventDefault();

    const form = new FormData();
    form.append('tourName', formData.tourName);
    form.append('duration', parseInt(formData.duration));
    form.append('difficultyId', parseInt(formData.difficultyId));
    form.append('ageGroup', formData.ageGroup);
    form.append('maxAltitude', parseInt(formData.maxAltitude));
    form.append('description', formData.description);
    form.append('basePrice', parseFloat(formData.basePrice)); // Added basePrice to form data

    if (images.coverImage) form.append('coverImage', images.coverImage);
    if (images.image1) form.append('image1', images.image1);
    if (images.image2) form.append('image2', images.image2);
    if (images.image3) form.append('image3', images.image3);

    try {
      if (editingId) {
        await axios.put(`${API_URL_TOUR}/${editingId}`, form);
      } else {
        await axios.post(API_URL_TOUR, form);
      }

      fetchTours();

      setFormData({
        tourName: '',
        duration: '',
        difficultyId: '',
        ageGroup: '',
        maxAltitude: '',
        description: '',
        basePrice: '' // Reset basePrice
      });

      setImages({
        coverImage: null,
        image1: null,
        image2: null,
        image3: null,
      });

      setEditingId(null);
    } catch (err) {
      console.error('Error saving tour:', err);
    }
  };

  const handleEditTour = (tour) => {
    setFormData({
      tourName: tour.tourName,
      duration: tour.duration,
      difficultyId: tour.difficultyId,
      ageGroup: tour.ageGroup,
      maxAltitude: tour.maxAltitude,
      description: tour.description || '',
      basePrice: tour.basePrice || '' // Added basePrice to edit form
    });

    setEditingId(tour.id);
  };

  const handleDeleteTour = async (id) => {
    try {
      await axios.delete(`${API_URL_TOUR}/${id}`);
      fetchTours();
    } catch (err) {
      console.error('Error deleting tour:', err);
    }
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
              
              <textarea
                name='description'
                value={formData.description}
                onChange={handleChange}
                placeholder='Tour Description'
                rows='4'
                className='border border-cyan-900 p-2'
                required
              />
              
              <input type='number' name='duration' value={formData.duration} onChange={handleChange} placeholder='Duration (in days)' className='border border-cyan-900 p-2' required />

              <select name='difficultyId' value={formData.difficultyId} onChange={handleChange} className='border border-cyan-900 p-2' required>
                <option value=''>Select Difficulty</option>
                {difficulties.map((diff) => (
                  <option key={diff.id} value={diff.id}>{diff.level}</option>
                ))}
              </select>

              <input type='text' name='ageGroup' value={formData.ageGroup} onChange={handleChange} placeholder='Age Group (e.g. 18-35)' className='border border-cyan-900 p-2' required />
              
              <input type='number' name='maxAltitude' value={formData.maxAltitude} onChange={handleChange} placeholder='Max Altitude (m)' className='border border-cyan-900 p-2' required />
              
              {/* Added basePrice input field */}
              <input 
                type='number' 
                name='basePrice' 
                value={formData.basePrice} 
                onChange={handleChange} 
                placeholder='Base Price (₹)' 
                className='border border-cyan-900 p-2' 
                required 
                min="0"
                step="0.01"
              />

              <label>Cover Image:</label>
              <input type='file' name='coverImage' onChange={handleImageChange} accept='image/*' className='border border-cyan-900 p-2' />

              <label>Image 1:</label>
              <input type='file' name='image1' onChange={handleImageChange} accept='image/*' className='border border-cyan-900 p-2' />

              <label>Image 2:</label>
              <input type='file' name='image2' onChange={handleImageChange} accept='image/*' className='border border-cyan-900 p-2' />

              <label>Image 3:</label>
              <input type='file' name='image3' onChange={handleImageChange} accept='image/*' className='border border-cyan-900 p-2' />

              <button type='submit' className='w-full bg-cyan-600 hover:bg-cyan-700 transition duration-200 text-white p-2 rounded-md mt-4'>
                {editingId ? 'Update Tour' : 'Add Tour'}
              </button>
            </form>

            <div className='w-full mt-5 max-w-xl'>
              {tours.length === 0 ? (
                <p className='text-center text-gray-500'>No tours found.</p>
              ) : (
                tours.map((tour) => (
                  <div key={tour.id} className='bg-white p-4 mb-4 rounded-lg shadow'>
                    <div className='flex flex-col gap-2'>
                      <p className='text-gray-800 font-semibold'>{tour.tourName}</p>
                      <p className='text-gray-600 text-sm mt-1'>{tour.description}</p>

                      <p className='text-sm text-gray-500'>
                        {tour.duration} days | Difficulty: {tour.difficulty?.level || 'N/A'} | Age: {tour.ageGroup} | Altitude: {tour.maxAltitude}m
                      </p>
                      
                      {/* Display base price */}
                      <p className='text-sm font-medium text-green-600'>
                        Base Price: ₹{tour.basePrice?.toLocaleString() || 'Not set'}
                      </p>

                      <div className='flex gap-2 flex-wrap mt-2'>
                        {tour.coverImage && (
                          <img
                            src={`${backendUrl}/uploads/${tour.coverImage}`}
                            alt='Cover'
                            className='h-20 w-20 object-cover rounded'
                          />
                        )}
                        {tour.image1 && (
                          <img
                            src={`${backendUrl}/uploads/${tour.image1}`}
                            alt='Image 1'
                            className='h-20 w-20 object-cover rounded'
                          />
                        )}
                        {tour.image2 && (
                          <img
                            src={`${backendUrl}/uploads/${tour.image2}`}
                            alt='Image 2'
                            className='h-20 w-20 object-cover rounded'
                          />
                        )}
                        {tour.image3 && (
                          <img
                            src={`${backendUrl}/uploads/${tour.image3}`}
                            alt='Image 3'
                            className='h-20 w-20 object-cover rounded'
                          />
                        )}
                      </div>

                      <div className='flex gap-2 mt-2'>
                        <button onClick={() => handleEditTour(tour)} className='px-3 py-1'>
                          <img src={assets.edit_icon} className='h-4 w-4' alt='edit' />
                        </button>
                        <button onClick={() => handleDeleteTour(tour.id)} className='px-3 py-1'>
                          <img src={assets.delete_icon} className='h-4 w-4' alt='delete' />
                        </button>
                      </div>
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

export default AddTours;