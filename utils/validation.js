const Joi = require('joi');

// Common validation schemas
const schemas = {
  // User registration validation
  userRegistration: Joi.object({
    name: Joi.string().min(2).max(50).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).max(128).required(),
    role: Joi.string().valid('user', 'worker', 'hod').default('user'),
    phone: Joi.string().pattern(/^\d{10}$/).optional(),
    department: Joi.string().when('role', {
      is: Joi.string().valid('worker', 'hod'),
      then: Joi.required(),
      otherwise: Joi.optional()
    })
  }),

  // User login validation
  userLogin: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
  }),

  // Complaint creation validation
  complaintCreation: Joi.object({
    title: Joi.string().min(5).max(100).required(),
    description: Joi.string().min(10).max(1000).required(),
    category: Joi.string().required(),
    priority: Joi.string().valid('low', 'medium', 'high', 'urgent').default('medium'),
    location: Joi.string().required(),
    images: Joi.array().items(Joi.string()).max(5).optional()
  }),

  // Complaint update validation
  complaintUpdate: Joi.object({
    status: Joi.string().valid('pending', 'in-progress', 'resolved', 'rejected').optional(),
    assignedTo: Joi.string().optional(),
    resolution: Joi.string().max(500).optional(),
    estimatedTime: Joi.number().min(0).optional()
  })
};

// Validation middleware
const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });
    
    if (error) {
      const errors = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message
      }));
      
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors
      });
    }
    
    next();
  };
};

module.exports = { schemas, validate };
