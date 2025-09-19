import db from '../db.js';
import { nanoid } from 'nanoid';

class AppointmentModel {
  // Get all appointments
  static async getAll() {
    try {
      const query = `
        SELECT 
          id, user_id, customer_name, customer_email, customer_phone,
          appointment_date, duration, meeting_type, status, meeting_link,
          created_at, updated_at
        FROM appointments 
        ORDER BY appointment_date DESC
      `;
      const appointments = await db.query(query);
      return {
        success: true,
        data: appointments
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Get appointment by ID
  static async getById(id) {
    try {
      const query = `
        SELECT 
          id, user_id, customer_name, customer_email, customer_phone,
          appointment_date, duration, meeting_type, status, meeting_link,
          created_at, updated_at
        FROM appointments 
        WHERE id = ?
      `;
      const appointments = await db.query(query, [id]);
      return {
        success: true,
        data: appointments[0] || null
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Get appointments by user ID
  static async getByUserId(userId) {
    try {
      const query = `
        SELECT 
          id, user_id, customer_name, customer_email, customer_phone,
          appointment_date, duration, meeting_type, status, meeting_link,
          created_at, updated_at
        FROM appointments 
        WHERE user_id = ? 
        ORDER BY appointment_date DESC
      `;
      const appointments = await db.query(query, [userId]);
      return {
        success: true,
        data: appointments
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Create new appointment
  static async create(appointmentData) {
    try {
      const id = `APT-${Date.now()}`;
      const now = new Date().toISOString().slice(0, 19).replace('T', ' ');
      
      const query = `
        INSERT INTO appointments (
          id, user_id, customer_name, customer_email, customer_phone,
          appointment_date, duration, meeting_type, status, meeting_link,
          created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;
      
      const params = [
        id,
        appointmentData.userId || null,
        appointmentData.customerName,
        appointmentData.customerEmail,
        appointmentData.customerPhone,
        appointmentData.appointmentDate,
        appointmentData.duration || 30,
        appointmentData.meetingType || 'virtual_showroom',
        appointmentData.status || 'scheduled',
        appointmentData.meetingLink || null,
        now,
        now
      ];

      await db.query(query, params);
      
      return {
        success: true,
        data: {
          id,
          ...appointmentData,
          duration: appointmentData.duration || 30,
          meetingType: appointmentData.meetingType || 'virtual_showroom',
          status: appointmentData.status || 'scheduled',
          createdAt: now,
          updatedAt: now
        }
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Update appointment
  static async update(id, updateData) {
    try {
      const fields = [];
      const values = [];
      
      // Build dynamic update query
      Object.keys(updateData).forEach(key => {
        if (updateData[key] !== undefined) {
          // Convert camelCase to snake_case for database columns
          const dbField = key.replace(/([A-Z])/g, '_$1').toLowerCase();
          fields.push(`${dbField} = ?`);
          values.push(updateData[key]);
        }
      });
      
      if (fields.length === 0) {
        return { success: false, error: 'No fields to update' };
      }
      
      fields.push('updated_at = ?');
      values.push(new Date().toISOString().slice(0, 19).replace('T', ' '));
      values.push(id);
      
      const query = `UPDATE appointments SET ${fields.join(', ')} WHERE id = ?`;
      await db.query(query, values);
      
      return {
        success: true,
        data: { id, ...updateData }
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Delete appointment
  static async delete(id) {
    try {
      const query = 'DELETE FROM appointments WHERE id = ?';
      await db.query(query, [id]);
      
      return {
        success: true,
        message: 'Appointment deleted successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Get appointments by status
  static async getByStatus(status) {
    try {
      const query = `
        SELECT 
          id, user_id, customer_name, customer_email, customer_phone,
          appointment_date, duration, meeting_type, status, meeting_link,
          created_at, updated_at
        FROM appointments 
        WHERE status = ? 
        ORDER BY appointment_date DESC
      `;
      const appointments = await db.query(query, [status]);
      return {
        success: true,
        data: appointments
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
}

export default AppointmentModel;