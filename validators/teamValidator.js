const Joi = require('joi');

const addMemberSchema = Joi.object({
  name: Joi.string().min(3).max(50).required(),
  email: Joi.string().email().required(),
  role: Joi.string().valid('developer', 'designer', 'manager').required()
});

const updateMemberSchema = Joi.object({
  name: Joi.string().min(3).max(50),
  email: Joi.string().email(),
  role: Joi.string().valid('developer', 'designer', 'manager')
});

module.exports = {
  validateAddMember: (data) => addMemberSchema.validate(data),
  validateUpdateMember: (data) => updateMemberSchema.validate(data)
};
