const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController.js');
const validate = require('../middlewares/validate.js');

router.post('/register', validate('register'), authController.register);
router.post('/login', validate('login'), authController.login);

module.exports = router;
