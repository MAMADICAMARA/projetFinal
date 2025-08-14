// controllers/taskController.js
const Task = require('../models/Task');
const AppError = require('../utils/appError.js');
const { validateTask, validateUpdateTask } = require('../validators/taskValidator.js');

exports.getAllTasks = async (req, res, next) => {
  try {
    // Pagination
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const skip = (page - 1) * limit;

    if (page < 1 || limit < 1) {
      return next(new AppError('Les paramètres de pagination sont invalides', 400));
    }

    // Filtrage
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.assignedTo) filter.assignedTo = req.query.assignedTo;

    // Requête
    const tasks = await Task.find(filter)
      .skip(skip)
      .limit(limit)
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'username');

    const total = await Task.countDocuments(filter);

    res.status(200).json({
      status: 'success',
      results: tasks.length,
      data: {
        tasks,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(total / limit),
          totalItems: total
        }
      }
    });
  } catch (err) {
    next(err);
  }
};


exports.createTask = async (req, res, next) => {
  try {
    const { error } = validateTask(req.body);
    if (error) {
      return next(new AppError(error.details[0].message, 400));
    }
    const task = await Task.create({
      ...req.body,
      createdBy: req.user.id
    });
    res.status(201).json({
      status: 'success',
      data: { task }
    });
  } catch (err) {
    next(err);
  }
};

exports.getTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'username');
    if (!task) return next(new AppError('Tâche non trouvée', 404));
    res.status(200).json({ status: 'success', data: { task } });
  } catch (err) {
    next(err);
  }
};

exports.updateTask = async (req, res, next) => {
  try {
    const { error } = validateUpdateTask(req.body);
    if (error) {
      return next(new AppError(error.details[0].message, 400));
    }
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!task) return next(new AppError('Tâche non trouvée', 404));
    res.status(200).json({ status: 'success', data: { task } });
  } catch (err) {
    next(err);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return next(new AppError('Tâche non trouvée', 404));
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};