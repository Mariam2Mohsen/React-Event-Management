import React, { useState } from 'react';
import EventForm from '../components/EventForm';
import { toast } from 'react-toastify';
import { Calendar, Plus, Edit2, Trash2, ShieldAlert, Users, Info } from 'lucide-react';

const Dashboard = ({ events, onAddEvent, onUpdateEvent, onDeleteEvent }) => {
  const [editingEvent, setEditingEvent] = useState(null);
  const [deletingEventId, setDeletingEventId] = useState(null);

  // Handle addition or updating from form submission
  const handleFormSubmit = (formData) => {
    if (editingEvent) {
      // Modify flow
      onUpdateEvent(editingEvent.id, formData);
      toast.success(`"${formData.title}" updated successfully!`, { theme: 'dark' });
      setEditingEvent(null);
    } else {
      // Add flow
      onAddEvent(formData);
      toast.success(`"${formData.title}" published successfully!`, { theme: 'dark' });
    }
  };

  // Pre-fill the form with event to edit
  const handleEditClick = (event) => {
    setEditingEvent(event);
    // Smooth scroll to form on mobile devices
    const formElement = document.getElementById('event-form-container');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Cancel edit mode
  const handleCancelEdit = () => {
    setEditingEvent(null);
  };

  // Open custom confirmation dialog for deletion
  const handleDeleteClick = (id) => {
    setDeletingEventId(id);
  };

  // Confirm delete action
  const confirmDelete = () => {
    if (deletingEventId) {
      const eventToDelete = events.find(ev => ev.id === deletingEventId);
      const title = eventToDelete ? eventToDelete.title : 'Event';
      
      onDeleteEvent(deletingEventId);
      toast.error(`"${title}" deleted successfully!`, { theme: 'dark' });
      
      // If we are currently editing the deleted event, cancel edit
      if (editingEvent && editingEvent.id === deletingEventId) {
        setEditingEvent(null);
      }
      
      setDeletingEventId(null);
    }
  };

  // Close deletion dialog
  const cancelDelete = () => {
    setDeletingEventId(null);
  };

  return (
    <main className="container" id="dashboard-page-container">
      {/* Header and Statistics Section */}
      <header className="dashboard-header">
        <div className="dashboard-title-group">
          <h1>Organizer Dashboard</h1>
          <p>Create, update, and manage your upcoming events ecosystem.</p>
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', background: 'hsl(var(--glass-bg))', padding: '0.75rem 1.5rem', border: '1px solid hsl(var(--glass-border))', borderRadius: 'var(--border-radius-sm)', backdropFilter: 'blur(8px)', alignItems: 'center' }}>
          <Users size={16} style={{ color: 'hsl(var(--accent-secondary))' }} />
          <span style={{ fontSize: '0.9rem', fontWeight: 500, color: 'hsl(var(--text-secondary))' }}>
            Active Events: <strong style={{ color: 'hsl(var(--text-primary))', fontSize: '1.05rem' }}>{events.length}</strong>
          </span>
        </div>
      </header>

      {/* Main Split Grid */}
      <section className="dashboard-layout">
        {/* Left Side: Events List Table */}
        <div className="glass-panel dashboard-table-card" role="region" aria-label="Current Events Ledger">
          {events.length > 0 ? (
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th scope="col">Event Details</th>
                  <th scope="col" style={{ display: 'none' }}>Category</th>
                  <th scope="col">Location</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.map((event) => (
                  <tr key={event.id} id={`dashboard-row-${event.id}`}>
                    <td>
                      <div className="dashboard-event-info">
                        <img 
                          src={event.image} 
                          alt="" 
                          className="dashboard-event-thumb" 
                        />
                        <div>
                          <div className="dashboard-event-name">{event.title}</div>
                          <div className="dashboard-event-meta">
                            {event.date} • {event.time || 'N/A'} • <span style={{ color: 'hsl(var(--accent-primary))' }}>{event.category}</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div style={{ fontSize: '0.9rem', maxWidth: '180px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={event.location}>
                        {event.location}
                      </div>
                    </td>
                    <td>
                      <div className="dashboard-actions">
                        <button
                          onClick={() => handleEditClick(event)}
                          className="btn btn-secondary btn-sm"
                          id={`edit-event-btn-${event.id}`}
                          aria-label={`Edit ${event.title}`}
                          style={{ padding: '0.4rem' }}
                        >
                          <Edit2 size={14} />
                        </button>
                        <button
                          onClick={() => handleDeleteClick(event.id)}
                          className="btn btn-danger btn-sm"
                          id={`delete-event-btn-${event.id}`}
                          aria-label={`Delete ${event.title}`}
                          style={{ padding: '0.4rem' }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="empty-state" style={{ background: 'transparent', border: 'none', padding: '2rem 1rem' }} id="dashboard-empty-state">
              <Calendar size={36} className="empty-state-icon" />
              <h3>No Events Listed</h3>
              <p style={{ fontSize: '0.85rem' }}>You don't have any events listed yet. Create your first event using the form to get started!</p>
            </div>
          )}
        </div>

        {/* Right Side: Form (Add or Edit) */}
        <div>
          <EventForm 
            onSubmit={handleFormSubmit}
            initialData={editingEvent}
            onCancel={editingEvent ? handleCancelEdit : null}
          />
        </div>
      </section>

      {/* Custom Confirmation Modal */}
      {deletingEventId && (
        <div className="modal-overlay" id="delete-confirm-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <div className="glass-panel modal-card">
            <header className="modal-header">
              <ShieldAlert size={24} />
              <h3 id="modal-title">Confirm Deletion</h3>
            </header>
            
            <div className="modal-body">
              Are you absolutely sure you want to delete this event? This action is irreversible, and the event will be deleted from public listings immediately.
            </div>
            
            <footer className="modal-footer">
              <button 
                onClick={cancelDelete} 
                className="btn btn-secondary" 
                id="modal-cancel-btn"
              >
                No, Keep Event
              </button>
              <button 
                onClick={confirmDelete} 
                className="btn btn-danger" 
                id="modal-confirm-delete-btn"
              >
                Yes, Delete
              </button>
            </footer>
          </div>
        </div>
      )}
    </main>
  );
};

export default Dashboard;
