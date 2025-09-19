import express from 'express';
import AppointmentModel from '../models/appointments.js';

const router = express.Router();

// GET /api/appointments - Get all appointments
router.get('/', async (req, res) => {
  try {
    const result = await AppointmentModel.getAll();
    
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

// GET /api/appointments/:id - Get appointment by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await AppointmentModel.getById(id);
    
    if (result.success) {
      if (result.data) {
        res.json({
          success: true,
          data: result.data
        });
      } else {
        res.status(404).json({
          success: false,
          error: 'Appointment not found'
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

// GET /api/appointments/user/:userId - Get appointments by user ID
router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const result = await AppointmentModel.getByUserId(userId);
    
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

// GET /api/appointments/status/:status - Get appointments by status
router.get('/status/:status', async (req, res) => {
  try {
    const { status } = req.params;
    const result = await AppointmentModel.getByStatus(status);
    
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

// POST /api/appointments - Create new appointment
router.post('/', async (req, res) => {
  try {
    const {
      userId,
      customerName,
      customerEmail,
      customerPhone,
      appointmentDate,
      duration,
      meetingType,
      status,
      meetingLink
    } = req.body;

    // Validation
    if (!customerName || !customerEmail || !customerPhone || !appointmentDate) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: customerName, customerEmail, customerPhone, appointmentDate'
      });
    }

    const appointmentData = {
      userId,
      customerName,
      customerEmail,
      customerPhone,
      appointmentDate,
      duration,
      meetingType,
      status,
      meetingLink
    };

    const result = await AppointmentModel.create(appointmentData);
    
    if (result.success) {
      res.status(201).json({
        success: true,
        data: result.data,
        message: 'Appointment created successfully'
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

// PUT /api/appointments/:id - Update appointment
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Remove id from update data if present
    delete updateData.id;
    delete updateData.createdAt;
    
    const result = await AppointmentModel.update(id, updateData);
    
    if (result.success) {
      res.json({
        success: true,
        data: result.data,
        message: 'Appointment updated successfully'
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

// DELETE /api/appointments/:id - Delete appointment
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await AppointmentModel.delete(id);
    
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