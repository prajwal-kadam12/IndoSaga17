import db from '../db.js';
import { nanoid } from 'nanoid';

class SupportTicketModel {
  // Get all support tickets
  static async getAll() {
    try {
      const query = `
        SELECT 
          id, user_id, customer_name, customer_email, customer_phone,
          subject, message, status, priority, assigned_to,
          created_at, updated_at
        FROM support_tickets 
        ORDER BY created_at DESC
      `;
      const tickets = await db.query(query);
      return {
        success: true,
        data: tickets
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Get support ticket by ID
  static async getById(id) {
    try {
      const query = `
        SELECT 
          id, user_id, customer_name, customer_email, customer_phone,
          subject, message, status, priority, assigned_to,
          created_at, updated_at
        FROM support_tickets 
        WHERE id = ?
      `;
      const tickets = await db.query(query, [id]);
      return {
        success: true,
        data: tickets[0] || null
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Get support tickets by user ID
  static async getByUserId(userId) {
    try {
      const query = `
        SELECT 
          id, user_id, customer_name, customer_email, customer_phone,
          subject, message, status, priority, assigned_to,
          created_at, updated_at
        FROM support_tickets 
        WHERE user_id = ? 
        ORDER BY created_at DESC
      `;
      const tickets = await db.query(query, [userId]);
      return {
        success: true,
        data: tickets
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Create new support ticket
  static async create(ticketData) {
    try {
      const id = `TICKET-${Date.now()}`;
      const now = new Date().toISOString().slice(0, 19).replace('T', ' ');
      
      const query = `
        INSERT INTO support_tickets (
          id, user_id, customer_name, customer_email, customer_phone,
          subject, message, status, priority, assigned_to,
          created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;
      
      const params = [
        id,
        ticketData.userId || null,
        ticketData.customerName,
        ticketData.customerEmail,
        ticketData.customerPhone || null,
        ticketData.subject,
        ticketData.message,
        ticketData.status || 'open',
        ticketData.priority || 'medium',
        ticketData.assignedTo || null,
        now,
        now
      ];

      await db.query(query, params);
      
      return {
        success: true,
        data: {
          id,
          ...ticketData,
          status: ticketData.status || 'open',
          priority: ticketData.priority || 'medium',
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

  // Update support ticket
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
      
      const query = `UPDATE support_tickets SET ${fields.join(', ')} WHERE id = ?`;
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

  // Delete support ticket
  static async delete(id) {
    try {
      const query = 'DELETE FROM support_tickets WHERE id = ?';
      await db.query(query, [id]);
      
      return {
        success: true,
        message: 'Support ticket deleted successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Get tickets by status
  static async getByStatus(status) {
    try {
      const query = `
        SELECT 
          id, user_id, customer_name, customer_email, customer_phone,
          subject, message, status, priority, assigned_to,
          created_at, updated_at
        FROM support_tickets 
        WHERE status = ? 
        ORDER BY created_at DESC
      `;
      const tickets = await db.query(query, [status]);
      return {
        success: true,
        data: tickets
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Get tickets by priority
  static async getByPriority(priority) {
    try {
      const query = `
        SELECT 
          id, user_id, customer_name, customer_email, customer_phone,
          subject, message, status, priority, assigned_to,
          created_at, updated_at
        FROM support_tickets 
        WHERE priority = ? 
        ORDER BY created_at DESC
      `;
      const tickets = await db.query(query, [priority]);
      return {
        success: true,
        data: tickets
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
}

export default SupportTicketModel;