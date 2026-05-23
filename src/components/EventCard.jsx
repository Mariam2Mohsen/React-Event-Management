import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';

const EventCard = ({ event }) => {
  const { id, title, date, description, location, category, image } = event;

  // Format date to a readable standard (e.g., "Aug 15, 2026")
  const formatDate = (dateString) => {
    try {
      const options = { month: 'short', day: 'numeric', year: 'numeric' };
      return new Date(dateString).toLocaleDateString('en-US', options);
    } catch {
      return dateString;
    }
  };

  return (
    <article className="glass-panel event-card" id={`event-card-${id}`} aria-labelledby={`event-title-${id}`}>
      <div className="event-card-image">
        <img src={image} alt={title} loading="lazy" />
        {category && <span className="event-card-badge">{category}</span>}
      </div>
      
      <div className="event-card-content">
        <div className="event-card-date">
          <Calendar size={14} />
          <time dateTime={date}>{formatDate(date)}</time>
        </div>
        
        <h3 className="event-card-title" id={`event-title-${id}`}>
          {title}
        </h3>
        
        <p className="event-card-desc">
          {description}
        </p>
        
        <div className="event-card-footer">
          <div className="event-card-loc" title={location}>
            <MapPin size={13} style={{ flexShrink: 0 }} />
            <span>{location}</span>
          </div>
          
          <Link 
            to={`/events/${id}`} 
            className="btn btn-primary btn-sm"
            id={`view-details-btn-${id}`}
            aria-label={`View details for ${title}`}
          >
            <span>Details</span>
            <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default EventCard;
