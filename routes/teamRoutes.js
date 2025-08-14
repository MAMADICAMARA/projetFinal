const express = require('express');
const router = express.Router();
const teamController = require('../controllers/teamController.js');
const auth = require('../middlewares/auth.js');
const validate = require('../middlewares/validate.js');

router.use(auth);

router.route('/')
  .get(teamController.getMembers)
  .post(validate('addMember'), teamController.addMember);

router.route('/:id')
  .put(validate('updateMember'), teamController.updateMember)
  .delete(teamController.deleteMember);

module.exports = router;
