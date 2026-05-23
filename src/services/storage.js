// Storage service for managing events in localStorage

const STORAGE_KEY = 'event_management_platform_events';

// Default sample events to populate the UI if empty
const DEFAULT_EVENTS = [
  {
    id: 'evt-1',
    title: 'Global Tech & AI Summit 2026',
    date: '2026-08-15',
    time: '09:00',
    location: 'Silicon Valley Convention Center, CA',
    description: 'Join industry pioneers, AI researchers, and tech innovators for a three-day summit exploring the future of artificial intelligence, quantum computing, and next-generation web technologies. Features keynote panels, interactive tech demos, and exclusive networking sessions.',
    organizer: 'NextGen Tech Consortium',
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'evt-2',
    title: 'International Modern Art & Design Expo',
    date: '2026-09-05',
    time: '11:00',
    location: 'Metropolitan Gallery of Art, NY',
    description: 'Immerse yourself in a stunning showcase of contemporary sculptures, digital installations, and interactive visual art from world-renowned artists. Explore creative boundaries, attend curator-led walkthroughs, and meet the visionaries shaping modern aesthetics.',
    organizer: 'Vanguard Fine Arts Academy',
    category: 'Art & Culture',
    image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'evt-3',
    title: 'Green Energy & Sustainability Forum',
    date: '2026-10-22',
    time: '10:00',
    location: 'Eco-Innovation Hub, Seattle, WA',
    description: 'A critical assembly of climate scientists, policy makers, and green-tech engineers focused on renewable energy transitions, circular economies, and sustainable urban living. Discover actionable breakthroughs and participate in high-impact workshops.',
    organizer: 'Earth First Foundation',
    category: 'Sustainability',
    image: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'evt-4',
    title: 'World Culinary & Street Food Festival',
    date: '2026-11-12',
    time: '12:00',
    location: 'Waterfront Promenade, San Francisco, CA',
    description: 'Indulge your palate in an exquisite culinary journey featuring hundreds of award-winning chefs and street food masters from around the globe. Live cooking battles, wine pairings, and vibrant musical performances await you!',
    organizer: 'Global Foodie Alliance',
    category: 'Food & Drink',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&auto=format&fit=crop&q=80'
  }
];

/**
 * Initialize storage with default events if it is empty.
 */
const initializeStorage = () => {
  const existing = localStorage.getItem(STORAGE_KEY);
  if (!existing) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_EVENTS));
  }
};

// Auto-run initialization
initializeStorage();

export const storage = {
  /**
   * Get all events.
   * @returns {Array} List of events.
   */
  getAllEvents: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Failed to parse events from localStorage:', error);
      return [];
    }
  },

  /**
   * Get a single event by ID.
   * @param {string} id The event ID.
   * @returns {Object|null} The event or null if not found.
   */
  getEventById: (id) => {
    const events = storage.getAllEvents();
    return events.find(event => event.id === id) || null;
  },

  /**
   * Create a new event.
   * @param {Object} eventData The event details.
   * @returns {Object} The created event with a generated ID.
   */
  createEvent: (eventData) => {
    const events = storage.getAllEvents();
    const newEvent = {
      ...eventData,
      id: `evt-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      // Add default image if none provided
      image: eventData.image || 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&auto=format&fit=crop&q=80'
    };
    
    events.push(newEvent);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
    return newEvent;
  },

  /**
   * Update an existing event by ID.
   * @param {string} id The ID of the event to update.
   * @param {Object} updatedData The new details.
   * @returns {Object|null} The updated event or null if not found.
   */
  updateEvent: (id, updatedData) => {
    const events = storage.getAllEvents();
    const index = events.findIndex(event => event.id === id);
    
    if (index === -1) return null;
    
    const updatedEvent = {
      ...events[index],
      ...updatedData,
      id // Prevent ID modification
    };
    
    events[index] = updatedEvent;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
    return updatedEvent;
  },

  /**
   * Delete an event by ID.
   * @param {string} id The event ID.
   * @returns {boolean} True if successfully deleted, false otherwise.
   */
  deleteEvent: (id) => {
    const events = storage.getAllEvents();
    const filtered = events.filter(event => event.id !== id);
    
    if (filtered.length === events.length) return false;
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    
    // Also remove from registrations if registered
    const regs = storage.getRegistrations();
    if (regs.includes(id)) {
      storage.unregisterEvent(id);
    }
    
    return true;
  },

  /**
   * Get all registered event IDs.
   * @returns {Array} List of event IDs.
   */
  getRegistrations: () => {
    try {
      const data = localStorage.getItem('event_management_platform_registrations');
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Failed to parse registrations from localStorage:', error);
      return [];
    }
  },

  /**
   * Register for an event.
   * @param {string} id The event ID.
   * @returns {Array} Updated registrations.
   */
  registerEvent: (id) => {
    const regs = storage.getRegistrations();
    if (!regs.includes(id)) {
      regs.push(id);
      localStorage.setItem('event_management_platform_registrations', JSON.stringify(regs));
    }
    return regs;
  },

  /**
   * Unregister from an event.
   * @param {string} id The event ID.
   * @returns {Array} Updated registrations.
   */
  unregisterEvent: (id) => {
    const regs = storage.getRegistrations();
    const filtered = regs.filter(regId => regId !== id);
    localStorage.setItem('event_management_platform_registrations', JSON.stringify(filtered));
    return filtered;
  }
};
