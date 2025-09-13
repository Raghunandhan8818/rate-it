import React, { useState } from 'react';
import './App.css';
import ReviewForm from './components/ReviewForm';
import ReviewList from './components/ReviewList';
import { v4 as uuidv4 } from 'uuid';

function App() {
  const initialFormState = { title: '', description: '', rating: '', id: null };
  const [ratings, setRatings] = useState({});
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState(initialFormState);
  const [editId, setEditId] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) {
      setRatings(prev => ({ ...prev, [editId]: { ...formData, id: editId } }));
      setEditId(null);
    } else {
      const id = uuidv4();
      setRatings(prev => ({ ...prev, [id]: { ...formData, id } }));
    }
    setFormData(initialFormState);
    setShowForm(false);
  };

  const handleEdit = (id) => {
    setFormData(ratings[id]);
    setEditId(id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    setRatings(prev => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
  };

  const toggleForm = () => {
    setShowForm(!showForm);
    if (!showForm) {
      setFormData(initialFormState);
      setEditId(null);
    }
  };

  return (
    <div className="app">
      <h1>Welcome to Rateit</h1>
      <button
        className="toggle-button"
        onClick={toggleForm}
      >
        {showForm ? 'Close' : 'Add Review'}
      </button>
      {showForm && (
        <ReviewForm
          formData={formData}
          handleInputChange={handleInputChange}
          handleSubmit={handleSubmit}
          toggleForm={toggleForm}
          isEdit={!!editId}
        />
      )}
      <ReviewList ratings={ratings} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
}

export default App;
