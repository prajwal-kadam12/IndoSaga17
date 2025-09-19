/**
 * Testing Examples for Support Tickets and Appointments API
 * 
 * Use these examples to test your API endpoints using fetch or tools like Postman
 */

const BASE_URL = 'http://localhost:5002/api';

// ============================================
// APPOINTMENTS API TESTING EXAMPLES
// ============================================

// 1. CREATE NEW APPOINTMENT
async function createAppointment() {
  const appointmentData = {
    userId: "user123", // Optional - can be null for guest appointments
    customerName: "John Smith",
    customerEmail: "john.smith@example.com",
    customerPhone: "+1234567890",
    appointmentDate: "2025-01-15 14:30:00", // YYYY-MM-DD HH:MM:SS format
    duration: 60, // minutes
    meetingType: "virtual_showroom", // virtual_showroom, consultation, product_demo
    status: "scheduled", // scheduled, confirmed, in_progress, completed, cancelled
    meetingLink: "https://meet.google.com/abc-defg-hij"
  };

  try {
    const response = await fetch(`${BASE_URL}/appointments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(appointmentData)
    });

    const result = await response.json();
    console.log('Create Appointment Result:', result);
    return result;
  } catch (error) {
    console.error('Error creating appointment:', error);
  }
}

// 2. GET ALL APPOINTMENTS
async function getAllAppointments() {
  try {
    const response = await fetch(`${BASE_URL}/appointments`);
    const result = await response.json();
    console.log('All Appointments:', result);
    return result;
  } catch (error) {
    console.error('Error fetching appointments:', error);
  }
}

// 3. GET APPOINTMENT BY ID
async function getAppointmentById(appointmentId) {
  try {
    const response = await fetch(`${BASE_URL}/appointments/${appointmentId}`);
    const result = await response.json();
    console.log('Appointment by ID:', result);
    return result;
  } catch (error) {
    console.error('Error fetching appointment:', error);
  }
}

// 4. UPDATE APPOINTMENT
async function updateAppointment(appointmentId, updateData) {
  const updates = {
    status: "confirmed",
    meetingLink: "https://zoom.us/j/123456789",
    ...updateData
  };

  try {
    const response = await fetch(`${BASE_URL}/appointments/${appointmentId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updates)
    });

    const result = await response.json();
    console.log('Update Appointment Result:', result);
    return result;
  } catch (error) {
    console.error('Error updating appointment:', error);
  }
}

// 5. DELETE APPOINTMENT
async function deleteAppointment(appointmentId) {
  try {
    const response = await fetch(`${BASE_URL}/appointments/${appointmentId}`, {
      method: 'DELETE'
    });

    const result = await response.json();
    console.log('Delete Appointment Result:', result);
    return result;
  } catch (error) {
    console.error('Error deleting appointment:', error);
  }
}

// ============================================
// SUPPORT TICKETS API TESTING EXAMPLES
// ============================================

// 1. CREATE NEW SUPPORT TICKET
async function createSupportTicket() {
  const ticketData = {
    userId: "user123", // Optional - can be null for guest tickets
    customerName: "Jane Doe",
    customerEmail: "jane.doe@example.com",
    customerPhone: "+1987654321", // Optional
    subject: "Product Delivery Issue",
    message: "I ordered a dining table two weeks ago but haven't received any tracking information. Can you please help me track my order?",
    status: "open", // open, in_progress, resolved, closed
    priority: "medium", // low, medium, high, urgent
    assignedTo: null // Can be assigned to support agent later
  };

  try {
    const response = await fetch(`${BASE_URL}/support-tickets`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(ticketData)
    });

    const result = await response.json();
    console.log('Create Support Ticket Result:', result);
    return result;
  } catch (error) {
    console.error('Error creating support ticket:', error);
  }
}

// 2. GET ALL SUPPORT TICKETS
async function getAllSupportTickets() {
  try {
    const response = await fetch(`${BASE_URL}/support-tickets`);
    const result = await response.json();
    console.log('All Support Tickets:', result);
    return result;
  } catch (error) {
    console.error('Error fetching support tickets:', error);
  }
}

// 3. GET SUPPORT TICKET BY ID
async function getSupportTicketById(ticketId) {
  try {
    const response = await fetch(`${BASE_URL}/support-tickets/${ticketId}`);
    const result = await response.json();
    console.log('Support Ticket by ID:', result);
    return result;
  } catch (error) {
    console.error('Error fetching support ticket:', error);
  }
}

// 4. UPDATE SUPPORT TICKET
async function updateSupportTicket(ticketId, updateData) {
  const updates = {
    status: "in_progress",
    assignedTo: "support_agent_01",
    priority: "high",
    ...updateData
  };

  try {
    const response = await fetch(`${BASE_URL}/support-tickets/${ticketId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updates)
    });

    const result = await response.json();
    console.log('Update Support Ticket Result:', result);
    return result;
  } catch (error) {
    console.error('Error updating support ticket:', error);
  }
}

// 5. DELETE SUPPORT TICKET
async function deleteSupportTicket(ticketId) {
  try {
    const response = await fetch(`${BASE_URL}/support-tickets/${ticketId}`, {
      method: 'DELETE'
    });

    const result = await response.json();
    console.log('Delete Support Ticket Result:', result);
    return result;
  } catch (error) {
    console.error('Error deleting support ticket:', error);
  }
}

// ============================================
// TESTING WORKFLOW EXAMPLES
// ============================================

// Complete test workflow for appointments
async function testAppointmentsWorkflow() {
  console.log('\n=== TESTING APPOINTMENTS WORKFLOW ===\n');
  
  // 1. Create appointment
  const newAppointment = await createAppointment();
  if (!newAppointment.success) return;
  
  const appointmentId = newAppointment.data.id;
  
  // 2. Get all appointments
  await getAllAppointments();
  
  // 3. Get specific appointment
  await getAppointmentById(appointmentId);
  
  // 4. Update appointment
  await updateAppointment(appointmentId, { status: 'confirmed' });
  
  // 5. Get appointments by status
  const confirmedAppointments = await fetch(`${BASE_URL}/appointments/status/confirmed`);
  console.log('Confirmed Appointments:', await confirmedAppointments.json());
  
  console.log('\n=== APPOINTMENTS WORKFLOW COMPLETED ===\n');
}

// Complete test workflow for support tickets
async function testSupportTicketsWorkflow() {
  console.log('\n=== TESTING SUPPORT TICKETS WORKFLOW ===\n');
  
  // 1. Create support ticket
  const newTicket = await createSupportTicket();
  if (!newTicket.success) return;
  
  const ticketId = newTicket.data.id;
  
  // 2. Get all tickets
  await getAllSupportTickets();
  
  // 3. Get specific ticket
  await getSupportTicketById(ticketId);
  
  // 4. Update ticket
  await updateSupportTicket(ticketId, { status: 'in_progress', priority: 'high' });
  
  // 5. Get tickets by status
  const openTickets = await fetch(`${BASE_URL}/support-tickets/status/open`);
  console.log('Open Tickets:', await openTickets.json());
  
  // 6. Get tickets by priority
  const highPriorityTickets = await fetch(`${BASE_URL}/support-tickets/priority/high`);
  console.log('High Priority Tickets:', await highPriorityTickets.json());
  
  console.log('\n=== SUPPORT TICKETS WORKFLOW COMPLETED ===\n');
}

// Run all tests
async function runAllTests() {
  await testAppointmentsWorkflow();
  await testSupportTicketsWorkflow();
}

// Export functions for use in other files
export {
  createAppointment,
  getAllAppointments,
  getAppointmentById,
  updateAppointment,
  deleteAppointment,
  createSupportTicket,
  getAllSupportTickets,
  getSupportTicketById,
  updateSupportTicket,
  deleteSupportTicket,
  testAppointmentsWorkflow,
  testSupportTicketsWorkflow,
  runAllTests
};

// Uncomment to run tests immediately
// runAllTests();