import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ChevronLeft, Calendar, Clock, MapPin, User, Tag, TicketCheck } from 'lucide-react';

const EventDetails = ({ events }) => {
  const { id } = useParams();
  const event = events.find((ev) => ev.id === id);

  // If the event does not exist, show a clean, interactive not-found card
  if (!event) {
    return (
      <main className="container" style={{ display: 'flex', justifyContent: 'center', paddingTop: '4rem' }}>
        <div className="glass-panel empty-state" style={{ maxWidth: '500px' }} id="event-not-found-card">
          <Calendar size={48} className="empty-state-icon" style={{ color: 'hsl(var(--danger))' }} />
          <h3>Event Not Found</h3>
          <p>
            The event you are looking for does not exist, or has been removed by the organizer.
          </p>
          <Link to="/" className="btn btn-primary" id="not-found-back-home-btn">
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  const { title, date, time, location, description, organizer, category, image } = event;

  const handleRegister = () => {
    toast.success(`Registered successfully for ${title}! Enjoy your experience.`, {
      position: "top-right",
      autoClose: 4000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark"
    });
  };

  // Format date to long form (e.g., "Saturday, August 15, 2026")
  const formatLongDate = (dateString) => {
    try {
      const options = { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' };
      return new Date(dateString).toLocaleDateString('en-US', options);
    } catch {
      return dateString;
    }
  };

  return (
    <main className="container" id="event-details-container">
      {/* Back to Home Button */}
      <Link to="/" className="details-back-link" id="details-back-home-link">
        <ChevronLeft size={16} />
        <span>Back to Events</span>
      </Link>

      <article className="glass-panel details-wrapper">
        {/* Banner Section */}
        <header className="details-banner" role="banner">
          <img src={image} alt={title} />
          <div className="details-banner-overlay"></div>
        </header>

        {/* Content Section */}
        <section className="details-content-wrapper" aria-label="Event Details Content">
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', alignItems: 'center' }}>
            <span className="event-card-badge" style={{ position: 'static' }}>
              {category}
            </span>
          </div>
          
          <h1 
            style={{ 
              fontSize: '2.5rem', 
              fontWeight: 800, 
              lineHeight: 1.25, 
              background: 'linear-gradient(135deg, #fff, hsl(var(--text-secondary)))', 
              WebkitBackgroundClip: 'text', 
              WebkitTextFillColor: 'transparent',
              marginBottom: '1.5rem'
            }}
            id="details-event-title"
          >
            {title}
          </h1>

          {/* Meta Information Panel */}
          <div className="details-meta-grid" role="region" aria-label="Event Meta Specifications">
            <div className="details-meta-item" id="meta-date">
              <div className="details-meta-icon">
                <Calendar size={18} />
              </div>
              <div>
                <span className="details-meta-label">Date</span>
                <div className="details-meta-value">
                  <time dateTime={date}>{formatLongDate(date)}</time>
                </div>
              </div>
            </div>

            <div className="details-meta-item" id="meta-time">
              <div className="details-meta-icon">
                <Clock size={18} />
              </div>
              <div>
                <span className="details-meta-label">Time</span>
                <div className="details-meta-value">
                  <time>{time || 'TBD'}</time>
                </div>
              </div>
            </div>

            <div className="details-meta-item" id="meta-location">
              <div className="details-meta-icon">
                <MapPin size={18} />
              </div>
              <div>
                <span className="details-meta-label">Location</span>
                <div className="details-meta-value">{location}</div>
              </div>
            </div>

            <div className="details-meta-item" id="meta-organizer">
              <div className="details-meta-icon">
                <User size={18} />
              </div>
              <div>
                <span className="details-meta-label">Organizer</span>
                <div className="details-meta-value">{organizer}</div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2.5rem', marginTop: '2.5rem' }}>
            <div>
              <h2 className="details-desc-title">About This Event</h2>
              <p className="details-desc-text">{description}</p>
            </div>
            
            <div style={{ borderTop: '1px solid hsl(var(--glass-border))', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Want to join this event?</h3>
                <p style={{ color: 'hsl(var(--text-muted))', fontSize: '0.85rem' }}>Secure your virtual slot instantly via simulated registration.</p>
              </div>
              
              <button 
                onClick={handleRegister} 
                className="btn btn-primary btn-lg"
                id="register-event-btn"
                style={{ minWidth: '180px' }}
                aria-label={`Register for ${title}`}
              >
                <TicketCheck size={18} />
                <span>Register Now</span>
              </button>
            </div>
          </div>
        </section>
      </article>
    </main>
  );
};

export default EventDetails;
