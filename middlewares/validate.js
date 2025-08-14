const { validateTask, validateUpdateTask } = require('../validators/taskValidator.js');
const { validateRegister, validateLogin } = require('../validators/userValidator.js');
const { validateAddMember, validateUpdateMember } = require('../validators/teamValidator.js');

module.exports = (schema) => (req, res, next) => {
  let result;
  switch (schema) {
    case 'task':
      result = validateTask(req.body);
      break;
    case 'updateTask':
      result = validateUpdateTask(req.body);
      break;
    case 'register':
      result = validateRegister(req.body);
      break;
    case 'login':
      result = validateLogin(req.body);
      break;
    case 'addMember':
      result = validateAddMember(req.body);
      break;
    case 'updateMember':
      result = validateUpdateMember(req.body);
      break;
    default:
      return next();
  }
  if (result && result.error) {
    return res.status(400).json({ error: result.error.details[0].message });
  }
  next();
};
