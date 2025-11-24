const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const {
  createLandListing,
  getAllLandListings,
  getLandById,
  updateLandListing,
  deleteLandListing,
  approveLandListing
} = require('../controllers/landController');

// Configure Multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    // Create unique filename: timestamp-randomnumber-originalname
    const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname);
    cb(null, uniqueName);
  }
});

// File filter - only accept images and PDFs
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|pdf|mp4|mov|avi/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);
  
  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error('Only images (JPG, PNG), PDFs, and videos (MP4, MOV, AVI) are allowed!'));
  }
};

const upload = multer({ 
  storage: storage,
  limits: { 
    fileSize: 50 * 1024 * 1024 // 50MB limit for videos
  },
  fileFilter: fileFilter
});

// Routes
router.post('/lands', upload.fields([
  { name: 'ownership', maxCount: 5 },
  { name: 'identity', maxCount: 2 },
  { name: 'survey', maxCount: 3 },
  { name: 'bank', maxCount: 2 },
  { name: 'soilTest', maxCount: 2 },
  { name: 'photos', maxCount: 10 },
  { name: 'videos', maxCount: 3 }
]), createLandListing);

router.get('/lands', getAllLandListings);
router.get('/lands/:id', getLandById);
router.put('/lands/:id', updateLandListing);
router.delete('/lands/:id', deleteLandListing);
router.put('/lands/:id/approve', approveLandListing);

module.exports = router;