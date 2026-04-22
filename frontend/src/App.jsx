import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit2, Trash2, Star, MapPin, Utensils, X, Moon, Sun } from 'lucide-react';

const API_URL = 'http://localhost:5000/api/restaurants';

function App() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [currentRestaurant, setCurrentRestaurant] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    cuisine_type: '',
    rating: 0
  });
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    fetchRestaurants();
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const fetchRestaurants = async () => {
    try {
      const res = await axios.get(API_URL);
      setRestaurants(res.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching restaurants:', error);
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: name === 'rating' ? Number(value) : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (currentRestaurant) {
        await axios.put(`${API_URL}/${currentRestaurant._id}`, formData);
      } else {
        await axios.post(API_URL, formData);
      }
      fetchRestaurants();
      closeModal();
    } catch (error) {
      console.error('Error saving restaurant:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this restaurant?')) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchRestaurants();
      } catch (error) {
        console.error('Error deleting restaurant:', error);
      }
    }
  };

  const openModal = (restaurant = null) => {
    if (restaurant) {
      setCurrentRestaurant(restaurant);
      setFormData({
        name: restaurant.name,
        address: restaurant.address,
        cuisine_type: restaurant.cuisine_type,
        rating: restaurant.rating
      });
    } else {
      setCurrentRestaurant(null);
      setFormData({ name: '', address: '', cuisine_type: '', rating: 0 });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setCurrentRestaurant(null);
  };

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-logo">
          <Utensils size={28} />
          <span>RestoManager</span>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button className="btn" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button className="btn btn-primary" onClick={() => openModal()}>
            <Plus size={20} /> Add Restaurant
          </button>
        </div>
      </nav>

      <main className="container">
        <header style={{ marginBottom: '2rem' }}>
          <h1>Explore Restaurants</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Manage and discover the best dining spots in town.</p>
        </header>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem' }}>Loading...</div>
        ) : (
          <div className="restaurant-grid">
            {restaurants.length > 0 ? (
              restaurants.map((restaurant) => (
                <div key={restaurant._id} className="restaurant-card">
                  <span className="cuisine-badge">{restaurant.cuisine_type || 'General'}</span>
                  <h3>{restaurant.name}</h3>
                  <p style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', marginBottom: '1rem' }}>
                    <MapPin size={16} /> {restaurant.address}
                  </p>
                  <div className="rating">
                    <Star size={16} fill="currentColor" />
                    <span>{restaurant.rating || 0}</span>
                  </div>
                  <div className="form-actions" style={{ marginTop: 'auto' }}>
                    <button className="btn" onClick={() => openModal(restaurant)}>
                      <Edit2 size={16} />
                    </button>
                    <button className="btn btn-danger" onClick={() => handleDelete(restaurant._id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '3rem', backgroundColor: 'var(--card-bg)', borderRadius: 'var(--radius)' }}>
                <p>No restaurants found. Add one to get started!</p>
              </div>
            )}
          </div>
        )}
      </main>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="btn" style={{ position: 'absolute', top: '1rem', right: '1rem', padding: '0.5rem' }} onClick={closeModal}>
              <X size={20} />
            </button>
            <h2 style={{ marginBottom: '2rem' }}>{currentRestaurant ? 'Edit Restaurant' : 'Add New Restaurant'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Restaurant Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. The Golden Fork"
                  required
                />
              </div>
              <div className="form-group">
                <label>Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="e.g. 123 Main St, New York"
                  required
                />
              </div>
              <div className="form-group">
                <label>Cuisine Type</label>
                <input
                  type="text"
                  name="cuisine_type"
                  value={formData.cuisine_type}
                  onChange={handleInputChange}
                  placeholder="e.g. Italian, Japanese"
                />
              </div>
              <div className="form-group">
                <label>Rating (0-5)</label>
                <input
                  type="number"
                  name="rating"
                  min="0"
                  max="5"
                  step="0.1"
                  value={formData.rating}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-actions">
                <button type="button" className="btn" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn btn-primary">
                  {currentRestaurant ? 'Update Restaurant' : 'Create Restaurant'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
