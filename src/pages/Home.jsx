import React, { useState, useEffect } from 'react';
import EventCard from '../components/EventCard';
import { Search, CalendarDays } from 'lucide-react';

const Home = ({ events, registrations = [] }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [showRegisteredOnly, setShowRegisteredOnly] = useState(false);
  const [categories, setCategories] = useState([]);

  // Generate distinct categories for filter options
  useEffect(() => {
    if (events) {
      const distinct = ['All Categories', ...new Set(events.map(ev => ev.category).filter(Boolean))];
      setCategories(distinct);
    }
  }, [events]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleCategoryChange = (e) => {
    const val = e.target.value;
    setSelectedCategory(val === 'All Categories' ? '' : val);
  };

  // Filter events based on search query, category, and registrations
  const filteredEvents = events.filter((event) => {
    const matchesSearch = 
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.location.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesCategory = !selectedCategory || event.category === selectedCategory;
    
    const matchesRegistration = !showRegisteredOnly || registrations.includes(event.id);
    
    return matchesSearch && matchesCategory && matchesRegistration;
  });

  return (
    <main className="container" id="home-page-container">
      <section style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <h1 
          style={{ 
            fontSize: '3rem', 
            fontWeight: 800, 
            lineHeight: 1.2, 
            background: 'linear-gradient(135deg, #fff, hsl(var(--text-secondary)))', 
            WebkitBackgroundClip: 'text', 
            WebkitTextFillColor: 'transparent',
            letterSpacing: '-1px'
          }}
        >
          Discover Inspiring Events
        </h1>
        <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '1.1rem', marginTop: '0.75rem', maxWidth: '600px', marginInline: 'auto' }}>
          Connect with industry visionaries, creative creators, and passionate communities worldwide.
        </p>
      </section>

      {/* Filter and Search Bar */}
      <section className="glass-panel filter-bar" aria-label="Search and Filter Controls">
        <div className="search-input-wrapper">
          <Search size={18} className="search-icon" />
          <input
            type="search"
            placeholder="Search by keyword, location, description..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="form-control"
            aria-label="Search Events"
            id="search-events-input"
          />
        </div>
        
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
          {/* Segmented Attending Toggles */}
          <div style={{ display: 'flex', gap: '0.4rem', background: 'hsl(var(--bg-secondary) / 0.5)', padding: '0.25rem', borderRadius: 'var(--border-radius-sm)', border: '1px solid hsl(var(--glass-border))' }}>
            <button
              type="button"
              onClick={() => setShowRegisteredOnly(false)}
              className={`btn btn-sm ${!showRegisteredOnly ? 'btn-primary' : 'btn-secondary'}`}
              style={{ border: 'none', borderRadius: '4px' }}
              id="all-events-tab-btn"
            >
              All Events
            </button>
            <button
              type="button"
              onClick={() => setShowRegisteredOnly(true)}
              className={`btn btn-sm ${showRegisteredOnly ? 'btn-primary' : 'btn-secondary'}`}
              style={{ border: 'none', borderRadius: '4px' }}
              id="attending-events-tab-btn"
            >
              My Tickets ({registrations.length})
            </button>
          </div>

          <select
            value={selectedCategory || 'All Categories'}
            onChange={handleCategoryChange}
            className="filter-select"
            aria-label="Filter by Category"
            id="category-filter-select"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Events Grid section */}
      <section aria-label="Upcoming Events Grid">
        {filteredEvents.length > 0 ? (
          <div className="event-grid">
            {filteredEvents.map((event) => (
              <EventCard 
                key={event.id} 
                event={event} 
                isRegistered={registrations.includes(event.id)}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state" id="no-events-empty-state">
            <CalendarDays size={48} className="empty-state-icon" />
            <h3>{showRegisteredOnly ? 'No Registrations Found' : 'No Events Found'}</h3>
            <p>
              {showRegisteredOnly 
                ? "You haven't registered for any events in this view. Browse 'All Events' and claim your tickets!"
                : "We couldn't find any events matching your criteria. Try adjusting your search keyword or selecting a different category."
              }
            </p>
            <button 
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('');
                setShowRegisteredOnly(false);
              }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </main>
  );
};

export default Home;
