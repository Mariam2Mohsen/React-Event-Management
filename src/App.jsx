import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Components & Services
import Navbar from './components/Navbar';
import { storage } from './services/storage';

// Pages
import Home from './pages/Home';
import EventDetails from './pages/EventDetails';
import Dashboard from './pages/Dashboard';

function App() {
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);

  // Fetch events and registrations from localStorage wrapper on mount
  useEffect(() => {
    const loadedEvents = storage.getAllEvents();
    setEvents(loadedEvents);
    const loadedRegs = storage.getRegistrations();
    setRegistrations(loadedRegs);
  }, []);

  // CRUD State Handlers
  const handleAddEvent = (eventData) => {
    const newEvent = storage.createEvent(eventData);
    setEvents((prevEvents) => [...prevEvents, newEvent]);
  };

  const handleUpdateEvent = (id, updatedData) => {
    const updatedEvent = storage.updateEvent(id, updatedData);
    if (updatedEvent) {
      setEvents((prevEvents) =>
        prevEvents.map((event) => (event.id === id ? updatedEvent : event))
      );
    }
  };

  const handleDeleteEvent = (id) => {
    const success = storage.deleteEvent(id);
    if (success) {
      setEvents((prevEvents) => prevEvents.filter((event) => event.id !== id));
      // Clean up registrations
      setRegistrations((prev) => prev.filter(regId => regId !== id));
    }
  };

  // Registration Handlers
  const handleRegisterEvent = (id) => {
    const updated = storage.registerEvent(id);
    setRegistrations(updated);
  };

  const handleUnregisterEvent = (id) => {
    const updated = storage.unregisterEvent(id);
    setRegistrations(updated);
  };

  return (
    <Router>
      {/* Dynamic Sticky Header Navigation */}
      <Navbar />

      {/* Main Core Content Grid */}
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home events={events} registrations={registrations} />} />
          <Route 
            path="/events/:id" 
            element={
              <EventDetails 
                events={events} 
                registrations={registrations} 
                onRegister={handleRegisterEvent} 
                onUnregister={handleUnregisterEvent} 
              />
            } 
          />
          <Route 
            path="/dashboard" 
            element={
              <Dashboard 
                events={events} 
                onAddEvent={handleAddEvent} 
                onUpdateEvent={handleUpdateEvent} 
                onDeleteEvent={handleDeleteEvent} 
              />
            } 
          />
          {/* Wildcard path redirection to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      {/* Premium Ambient Footer */}
      <footer className="footer" role="contentinfo">
        <div className="container">
          <p>© 2026 AuraEvents Platform • Designed with visual excellence & modern aesthetics.</p>
        </div>
      </footer>

      {/* Global Toast Notification System */}
      <ToastContainer 
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
    </Router>
  );
}

export default App;
