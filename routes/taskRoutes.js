// routes/taskRoutes.js
const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController.js');
const auth = require('../middlewares/auth.js');
const validate = require('../middlewares/validate.js');

router.use(auth); // Toutes les routes protégées

router.route('/')
  .get(taskController.getAllTasks)
  .post(validate('task'), taskController.createTask);

router.route('/:id')
  .get(taskController.getTask)
  .patch(validate('updateTask'), taskController.updateTask)
  .delete(taskController.deleteTask);

module.exports = router;