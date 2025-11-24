const express = require('express');
const router = express.Router();
const sprouterController = require('../controllers/sprouterController');
const uploadController = require('../controllers/uploadController');

// File upload route
router.post('/upload', uploadController.uploadFile);

// Sprouter profile routes
router.post('/profile', sprouterController.createSprouter);
router.get('/profile', sprouterController.getSprouter);
router.put('/profile', sprouterController.updateSprouter);
router.get('/all', sprouterController.getAllSprouters);

module.exports = router;