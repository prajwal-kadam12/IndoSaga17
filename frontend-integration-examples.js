/**
 * Frontend Integration Examples for Support Tickets and Appointments
 * 
 * These examples show how to integrate the API endpoints into your React frontend
 */

// ============================================
// FRONTEND API INTEGRATION UTILITIES
// ============================================

// API base configuration
const API_BASE_URL = '/api'; // Relative URL since frontend and backend are on same domain

// Generic API call function with error handling
async function apiCall(endpoint, options = {}) {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || `HTTP error! status: ${response.status}`);
    }
    
    return data;
  } catch (error) {
    console.error(`API call failed for ${endpoint}:`, error);
    throw error;
  }
}

// ============================================
// APPOINTMENTS FRONTEND INTEGRATION
// ============================================

// Hook for managing appointments in React components
class AppointmentService {
  
  // Create new appointment (called when user books appointment)
  static async createAppointment(appointmentData) {
    return await apiCall('/appointments', {
      method: 'POST',
      body: JSON.stringify(appointmentData)
    });
  }

  // Get user's appointments for profile page
  static async getUserAppointments(userId) {
    return await apiCall(`/appointments/user/${userId}`);
  }

  // Get all appointments (for admin panel)
  static async getAllAppointments() {
    return await apiCall('/appointments');
  }

  // Update appointment status
  static async updateAppointment(appointmentId, updates) {
    return await apiCall(`/appointments/${appointmentId}`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    });
  }

  // Cancel appointment
  static async cancelAppointment(appointmentId) {
    return await apiCall(`/appointments/${appointmentId}`, {
      method: 'PUT',
      body: JSON.stringify({ status: 'cancelled' })
    });
  }

  // Delete appointment
  static async deleteAppointment(appointmentId) {
    return await apiCall(`/appointments/${appointmentId}`, {
      method: 'DELETE'
    });
  }
}

// ============================================
// SUPPORT TICKETS FRONTEND INTEGRATION
// ============================================

class SupportTicketService {
  
  // Create new support ticket (called when user submits helpdesk form)
  static async createSupportTicket(ticketData) {
    return await apiCall('/support-tickets', {
      method: 'POST',
      body: JSON.stringify(ticketData)
    });
  }

  // Get user's support tickets for profile page
  static async getUserSupportTickets(userId) {
    return await apiCall(`/support-tickets/user/${userId}`);
  }

  // Get all support tickets (for admin panel)
  static async getAllSupportTickets() {
    return await apiCall('/support-tickets');
  }

  // Update ticket status (for admin)
  static async updateSupportTicket(ticketId, updates) {
    return await apiCall(`/support-tickets/${ticketId}`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    });
  }

  // Get tickets by status (for filtering)
  static async getTicketsByStatus(status) {
    return await apiCall(`/support-tickets/status/${status}`);
  }

  // Get tickets by priority (for filtering)
  static async getTicketsByPriority(priority) {
    return await apiCall(`/support-tickets/priority/${priority}`);
  }
}

// ============================================
// REACT COMPONENT EXAMPLES
// ============================================

/**
 * Example: Appointment Booking Form Component
 * Place this in your appointment booking modal/page
 */
const AppointmentBookingExample = `
import React, { useState } from 'react';
import { AppointmentService } from './api/appointmentService';

function AppointmentBookingForm({ userId, onSuccess }) {
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    appointmentDate: '',
    duration: 30,
    meetingType: 'virtual_showroom'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const appointmentData = {
        ...formData,
        userId: userId, // From auth context
        appointmentDate: new Date(formData.appointmentDate).toISOString().slice(0, 19).replace('T', ' ')
      };

      const result = await AppointmentService.createAppointment(appointmentData);
      
      if (result.success) {
        alert('Appointment booked successfully!');
        onSuccess(result.data);
        // Reset form or redirect
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Your Name"
        value={formData.customerName}
        onChange={(e) => setFormData({...formData, customerName: e.target.value})}
        required
      />
      <input
        type="email"
        placeholder="Email"
        value={formData.customerEmail}
        onChange={(e) => setFormData({...formData, customerEmail: e.target.value})}
        required
      />
      <input
        type="tel"
        placeholder="Phone Number"
        value={formData.customerPhone}
        onChange={(e) => setFormData({...formData, customerPhone: e.target.value})}
        required
      />
      <input
        type="datetime-local"
        value={formData.appointmentDate}
        onChange={(e) => setFormData({...formData, appointmentDate: e.target.value})}
        required
      />
      <select
        value={formData.meetingType}
        onChange={(e) => setFormData({...formData, meetingType: e.target.value})}
      >
        <option value="virtual_showroom">Virtual Showroom</option>
        <option value="consultation">Consultation</option>
        <option value="product_demo">Product Demo</option>
      </select>
      
      {error && <div className="error">{error}</div>}
      
      <button type="submit" disabled={loading}>
        {loading ? 'Booking...' : 'Book Appointment'}
      </button>
    </form>
  );
}
`;

/**
 * Example: Support Ticket Form Component
 * Place this in your helpdesk modal/page
 */
const SupportTicketFormExample = `
import React, { useState } from 'react';
import { SupportTicketService } from './api/supportTicketService';

function SupportTicketForm({ userId, onSuccess }) {
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    subject: '',
    message: '',
    priority: 'medium'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const ticketData = {
        ...formData,
        userId: userId // From auth context
      };

      const result = await SupportTicketService.createSupportTicket(ticketData);
      
      if (result.success) {
        alert(\`Support ticket created successfully! Ticket ID: \${result.data.id}\`);
        onSuccess(result.data);
        // Reset form or redirect
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Your Name"
        value={formData.customerName}
        onChange={(e) => setFormData({...formData, customerName: e.target.value})}
        required
      />
      <input
        type="email"
        placeholder="Email"
        value={formData.customerEmail}
        onChange={(e) => setFormData({...formData, customerEmail: e.target.value})}
        required
      />
      <input
        type="tel"
        placeholder="Phone Number (Optional)"
        value={formData.customerPhone}
        onChange={(e) => setFormData({...formData, customerPhone: e.target.value})}
      />
      <input
        type="text"
        placeholder="Subject"
        value={formData.subject}
        onChange={(e) => setFormData({...formData, subject: e.target.value})}
        required
      />
      <textarea
        placeholder="Describe your issue..."
        value={formData.message}
        onChange={(e) => setFormData({...formData, message: e.target.value})}
        required
        rows={4}
      />
      <select
        value={formData.priority}
        onChange={(e) => setFormData({...formData, priority: e.target.value})}
      >
        <option value="low">Low Priority</option>
        <option value="medium">Medium Priority</option>
        <option value="high">High Priority</option>
        <option value="urgent">Urgent</option>
      </select>
      
      {error && <div className="error">{error}</div>}
      
      <button type="submit" disabled={loading}>
        {loading ? 'Submitting...' : 'Submit Ticket'}
      </button>
    </form>
  );
}
`;

/**
 * Example: User Profile - Appointments & Tickets Display
 */
const UserProfileExample = `
import React, { useState, useEffect } from 'react';
import { AppointmentService, SupportTicketService } from './api/services';

function UserProfilePage({ userId }) {
  const [appointments, setAppointments] = useState([]);
  const [supportTickets, setSupportTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUserData() {
      try {
        const [appointmentsResult, ticketsResult] = await Promise.all([
          AppointmentService.getUserAppointments(userId),
          SupportTicketService.getUserSupportTickets(userId)
        ]);

        if (appointmentsResult.success) {
          setAppointments(appointmentsResult.data);
        }
        
        if (ticketsResult.success) {
          setSupportTickets(ticketsResult.data);
        }
      } catch (error) {
        console.error('Failed to load user data:', error);
      } finally {
        setLoading(false);
      }
    }

    if (userId) {
      loadUserData();
    }
  }, [userId]);

  const cancelAppointment = async (appointmentId) => {
    try {
      const result = await AppointmentService.cancelAppointment(appointmentId);
      if (result.success) {
        setAppointments(appointments.map(apt => 
          apt.id === appointmentId ? {...apt, status: 'cancelled'} : apt
        ));
        alert('Appointment cancelled successfully');
      }
    } catch (error) {
      alert('Failed to cancel appointment: ' + error.message);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2>My Appointments</h2>
      {appointments.length > 0 ? (
        <div className="appointments-list">
          {appointments.map(appointment => (
            <div key={appointment.id} className="appointment-card">
              <h3>{appointment.meeting_type}</h3>
              <p>Date: {new Date(appointment.appointment_date).toLocaleString()}</p>
              <p>Status: {appointment.status}</p>
              {appointment.status === 'scheduled' && (
                <button onClick={() => cancelAppointment(appointment.id)}>
                  Cancel Appointment
                </button>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p>No appointments found</p>
      )}

      <h2>My Support Tickets</h2>
      {supportTickets.length > 0 ? (
        <div className="tickets-list">
          {supportTickets.map(ticket => (
            <div key={ticket.id} className="ticket-card">
              <h3>{ticket.subject}</h3>
              <p>Status: {ticket.status}</p>
              <p>Priority: {ticket.priority}</p>
              <p>Created: {new Date(ticket.created_at).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      ) : (
        <p>No support tickets found</p>
      )}
    </div>
  );
}
`;

// ============================================
// INTEGRATION INSTRUCTIONS
// ============================================

const integrationInstructions = `
INTEGRATION INSTRUCTIONS:

1. **Update your existing appointment booking form:**
   - Replace the current appointment booking logic with AppointmentService.createAppointment()
   - Make sure to store the appointment in MySQL instead of just sending emails

2. **Update your existing support ticket form:**
   - Replace the current helpdesk logic with SupportTicketService.createSupportTicket()
   - Make sure to store the ticket in MySQL for proper tracking

3. **Add to your user profile page:**
   - Use AppointmentService.getUserAppointments(userId) to show user's appointments
   - Use SupportTicketService.getUserSupportTickets(userId) to show user's tickets

4. **For admin panel (if needed):**
   - Use AppointmentService.getAllAppointments() to list all appointments
   - Use SupportTicketService.getAllSupportTickets() to list all tickets
   - Use update methods to change status/priority

5. **Error handling:**
   - Always wrap API calls in try-catch blocks
   - Show user-friendly error messages
   - Log errors to console for debugging

6. **Authentication:**
   - Pass userId from your auth context/session
   - For guest users, pass null for userId
`;

export {
  AppointmentService,
  SupportTicketService,
  AppointmentBookingExample,
  SupportTicketFormExample,
  UserProfileExample,
  integrationInstructions
};