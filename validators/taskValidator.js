// validators/taskValidator.js
const Joi = require('joi');

const taskSchema = Joi.object({
  title: Joi.string().min(3).max(50).required(),
  description: Joi.string().max(500).optional(),
  status: Joi.string().valid('todo', 'in_progress', 'done').default('todo'),
  priority: Joi.string().valid('low', 'medium', 'high').default('medium'),
  dueDate: Joi.date().greater('now').optional(),
  assignedTo: Joi.string().regex(/^[0-9a-fA-F]{24}$/).optional()
});

const updateTaskSchema = taskSchema.keys({
  title: Joi.string().min(3).max(50).optional(),
});

module.exports = {
  validateTask: (data) => taskSchema.validate(data),
  validateUpdateTask: (data) => updateTaskSchema.validate(data)
};