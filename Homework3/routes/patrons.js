const express = require('express');
const router = express.Router();
const patronController = require('../controllers/patronController');

router.get('/', patronController.showPatrons)
router.get('/summary', patronController.getPatronSummary)
router.get('/:id', patronController.getPatron);

module.exports = router;