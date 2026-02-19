const express = require('express');
const router = express.Router();
const methodOverride = require('method-override');
const studentController = require('../controllers/studentController');

router.get('/', studentController.listAllStudents);
router.get('/students/new', studentController.getNewStudentForm);
router.post('/students', studentController.createStudent);
router.get('/students/:id', studentController.getStudent);
router.get('/students/:id/edit', studentController.getEditStudentForm);
router.put('/students/:id', studentController.updateStudent);
router.delete('/students/:id', studentController.destroyStudent);

module.exports = router;
