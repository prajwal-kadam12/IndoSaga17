import express from 'express';
import SupportTicketModel from '../models/supportTickets.js';

const router = express.Router();

// GET /api/support-tickets - Get all support tickets
router.get('/', async (req, res) => {
  try {
    const result = await SupportTicketModel.getAll();
    
    if (result.success) {
      res.json({
        success: true,
        data: result.data,
        count: result.data.length
      });
    } else {
      res.status(500).json({
        success: false,
        error: result.error
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// GET /api/support-tickets/:id - Get support ticket by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await SupportTicketModel.getById(id);
    
    if (result.success) {
      if (result.data) {
        res.json({
          success: true,
          data: result.data
        });
      } else {
        res.status(404).json({
          success: false,
          error: 'Support ticket not found'
        });
      }
    } else {
      res.status(500).json({
        success: false,
        error: result.error
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// GET /api/support-tickets/user/:userId - Get tickets by user ID
router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const result = await SupportTicketModel.getByUserId(userId);
    
    if (result.success) {
      res.json({
        success: true,
        data: result.data,
        count: result.data.length
      });
    } else {
      res.status(500).json({
        success: false,
        error: result.error
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// GET /api/support-tickets/status/:status - Get tickets by status
router.get('/status/:status', async (req, res) => {
  try {
    const { status } = req.params;
    const result = await SupportTicketModel.getByStatus(status);
    
    if (result.success) {
      res.json({
        success: true,
        data: result.data,
        count: result.data.length
      });
    } else {
      res.status(500).json({
        success: false,
        error: result.error
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// GET /api/support-tickets/priority/:priority - Get tickets by priority
router.get('/priority/:priority', async (req, res) => {
  try {
    const { priority } = req.params;
    const result = await SupportTicketModel.getByPriority(priority);
    
    if (result.success) {
      res.json({
        success: true,
        data: result.data,
        count: result.data.length
      });
    } else {
      res.status(500).json({
        success: false,
        error: result.error
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// POST /api/support-tickets - Create new support ticket
router.post('/', async (req, res) => {
  try {
    const {
      userId,
      customerName,
      customerEmail,
      customerPhone,
      subject,
      message,
      status,
      priority,
      assignedTo
    } = req.body;

    // Validation
    if (!customerName || !customerEmail || !subject || !message) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: customerName, customerEmail, subject, message'
      });
    }

    const ticketData = {
      userId,
      customerName,
      customerEmail,
      customerPhone,
      subject,
      message,
      status,
      priority,
      assignedTo
    };

    const result = await SupportTicketModel.create(ticketData);
    
    if (result.success) {
      res.status(201).json({
        success: true,
        data: result.data,
        message: 'Support ticket created successfully'
      });
    } else {
      res.status(500).json({
        success: false,
        error: result.error
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// PUT /api/support-tickets/:id - Update support ticket
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Remove id from update data if present
    delete updateData.id;
    delete updateData.createdAt;
    
    const result = await SupportTicketModel.update(id, updateData);
    
    if (result.success) {
      res.json({
        success: true,
        data: result.data,
        message: 'Support ticket updated successfully'
      });
    } else {
      res.status(500).json({
        success: false,
        error: result.error
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// DELETE /api/support-tickets/:id - Delete support ticket
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await SupportTicketModel.delete(id);
    
    if (result.success) {
      res.json({
        success: true,
        message: result.message
      });
    } else {
      res.status(500).json({
        success: false,
        error: result.error
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

export default router;