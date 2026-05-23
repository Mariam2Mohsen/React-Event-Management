import React, { useState, useEffect } from 'react';
import { PlusCircle, FileEdit, AlertCircle } from 'lucide-react';

const CATEGORIES = [
  'Technology',
  'Art & Culture',
  'Sustainability',
  'Food & Drink',
  'Business & Finance',
  'Music',
  'Sports',
  'Other'
];

const EventForm = ({ onSubmit, initialData = null, onCancel = null }) => {
  const isEditing = !!initialData;
  
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    time: '',
    location: '',
    organizer: '',
    category: '',
    description: '',
    image: ''
  });
  
  const [errors, setErrors] = useState({});

  // Populate form if we're in edit mode
  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        date: initialData.date || '',
        time: initialData.time || '',
        location: initialData.location || '',
        organizer: initialData.organizer || '',
        category: initialData.category || '',
        description: initialData.description || '',
        image: initialData.image || ''
      });
      setErrors({});
    } else {
      setFormData({
        title: '',
        date: '',
        time: '',
        location: '',
        organizer: '',
        category: '',
        description: '',
        image: ''
      });
      setErrors({});
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    
    // Clear validation error on change
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    }
    
    if (!formData.date) {
      newErrors.date = 'Date is required';
    } else {
      const selectedDate = new Date(formData.date + 'T00:00:00');
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.date = 'Date cannot be in the past';
      }
    }
    
    if (!formData.time) {
      newErrors.time = 'Time is required';
    }
    
    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
    }
    
    if (!formData.organizer.trim()) {
      newErrors.organizer = 'Organizer is required';
    }
    
    if (!formData.category) {
      newErrors.category = 'Category selection is required';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.length < 10) {
      newErrors.description = 'Description must be at least 10 characters';
    }

    // Image URL check - optional, fallback will be used if empty
    if (formData.image.trim() && !formData.image.startsWith('http://') && !formData.image.startsWith('https://')) {
      newErrors.image = 'Image must be a valid absolute HTTP/HTTPS URL';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
      // Reset form if not editing
      if (!isEditing) {
        setFormData({
          title: '',
          date: '',
          time: '',
          location: '',
          organizer: '',
          category: '',
          description: '',
          image: ''
        });
      }
    }
  };

  return (
    <div className="glass-panel form-panel" id="event-form-container">
      <h2 className="form-panel-title">
        {isEditing ? (
          <>
            <FileEdit size={20} style={{ color: 'hsl(var(--accent-primary))' }} />
            <span>Modify Event</span>
          </>
        ) : (
          <>
            <PlusCircle size={20} style={{ color: 'hsl(var(--accent-primary))' }} />
            <span>Create New Event</span>
          </>
        )}
      </h2>
      
      <form onSubmit={handleSubmit} noValidate aria-label="Event Form">
        <div className="form-group">
          <label htmlFor="title" className="form-label">Event Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. Virtual Reality Workshop"
            className="form-control"
            aria-invalid={!!errors.title}
            aria-describedby={errors.title ? "title-error" : undefined}
          />
          {errors.title && (
            <span className="form-error" id="title-error">
              <AlertCircle size={12} /> {errors.title}
            </span>
          )}
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="date" className="form-label">Date *</label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="form-control"
              aria-invalid={!!errors.date}
              aria-describedby={errors.date ? "date-error" : undefined}
            />
            {errors.date && (
              <span className="form-error" id="date-error">
                <AlertCircle size={12} /> {errors.date}
              </span>
            )}
          </div>
          
          <div className="form-group">
            <label htmlFor="time" className="form-label">Time *</label>
            <input
              type="time"
              id="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              className="form-control"
              aria-invalid={!!errors.time}
              aria-describedby={errors.time ? "time-error" : undefined}
            />
            {errors.time && (
              <span className="form-error" id="time-error">
                <AlertCircle size={12} /> {errors.time}
              </span>
            )}
          </div>
        </div>
        
        <div className="form-group">
          <label htmlFor="location" className="form-label">Location / Venue *</label>
          <input
            type="text"
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g. Grand Plaza Hall or Online (Zoom)"
            className="form-control"
            aria-invalid={!!errors.location}
            aria-describedby={errors.location ? "location-error" : undefined}
          />
          {errors.location && (
            <span className="form-error" id="location-error">
              <AlertCircle size={12} /> {errors.location}
            </span>
          )}
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="organizer" className="form-label">Organizer Name *</label>
            <input
              type="text"
              id="organizer"
              name="organizer"
              value={formData.organizer}
              onChange={handleChange}
              placeholder="e.g. TechLabs Org"
              className="form-control"
              aria-invalid={!!errors.organizer}
              aria-describedby={errors.organizer ? "organizer-error" : undefined}
            />
            {errors.organizer && (
              <span className="form-error" id="organizer-error">
                <AlertCircle size={12} /> {errors.organizer}
              </span>
            )}
          </div>
          
          <div className="form-group">
            <label htmlFor="category" className="form-label">Category *</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="filter-select"
              style={{ width: '100%', padding: '0.75rem' }}
              aria-invalid={!!errors.category}
              aria-describedby={errors.category ? "category-error" : undefined}
            >
              <option value="">Select Category</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            {errors.category && (
              <span className="form-error" id="category-error">
                <AlertCircle size={12} /> {errors.category}
              </span>
            )}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="image" className="form-label">Image URL (Optional)</label>
          <input
            type="url"
            id="image"
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="e.g. https://images.unsplash.com/..."
            className="form-control"
            aria-invalid={!!errors.image}
            aria-describedby={errors.image ? "image-error" : undefined}
          />
          {errors.image && (
            <span className="form-error" id="image-error">
              <AlertCircle size={12} /> {errors.image}
            </span>
          )}
        </div>
        
        <div className="form-group">
          <label htmlFor="description" className="form-label">Description *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Provide a comprehensive summary of the event schedule, targets, and goals..."
            className="form-control"
            rows="4"
            style={{ resize: 'none' }}
            aria-invalid={!!errors.description}
            aria-describedby={errors.description ? "description-error" : undefined}
          ></textarea>
          {errors.description && (
            <span className="form-error" id="description-error">
              <AlertCircle size={12} /> {errors.description}
            </span>
          )}
        </div>
        
        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
          <button type="submit" className="btn btn-primary" style={{ flex: 1 }} id="event-form-submit-btn">
            {isEditing ? 'Save Changes' : 'Publish Event'}
          </button>
          
          {onCancel && (
            <button 
              type="button" 
              onClick={onCancel} 
              className="btn btn-secondary"
              id="event-form-cancel-btn"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default EventForm;
