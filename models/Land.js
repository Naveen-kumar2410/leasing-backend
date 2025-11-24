const mongoose = require('mongoose');

const landSchema = new mongoose.Schema({
  // Location Details
  state: { type: String, required: true },
  district: { type: String, required: true },
  taluk: String,
  village: { type: String, required: true },
  surveyNumber: { type: String, required: true },
  gpsLat: String,
  gpsLng: String,
  pincode: String,
  landmark: String,
  
  // Land Specifications
  totalArea: { type: Number, required: true },
  availableArea: Number,
  areaUnit: { type: String, default: 'acres' },
  soilType: { type: String, required: true },
  topography: String,
  currentLandUse: String,
  
  // Infrastructure
  waterSources: [String],
  waterQuality: String,
  irrigationType: String,
  waterAvailability: String,
  electricityAvailable: { type: Boolean, default: false },
  electricityType: String,
  powerBackup: { type: Boolean, default: false },
  roadType: String,
  roadDistance: String,
  storageAvailable: { type: Boolean, default: false },
  storageCapacity: String,
  
  // Crops & Restrictions
  suitableCrops: [String],
  previousCrops: String,
  organicOnly: { type: Boolean, default: false },
  restrictions: String,
  certifications: String,
  
  // Lease Terms
  minLeaseDuration: { type: Number, required: true },
  maxLeaseDuration: Number,
  leaseDurationType: { type: String, default: 'years' },
  expectedRent: { type: Number, required: true },
  rentFrequency: { type: String, default: 'yearly' },
  advanceRequired: { type: Boolean, default: false },
  advanceAmount: Number,
  additionalCosts: String,
  negotiable: { type: Boolean, default: true },
  
  // Farmer Information
  farmerName: { type: String, required: true },
  contactNumber: { type: String, required: true },
  email: String,
  experience: String,
  preferredContact: { type: String, default: 'phone' },
  languagesSpoken: String,
  
  // Additional Information
  availableFrom: Date,
  preferredLessee: { type: String, default: 'any' },
  supportServices: String,
  specialConditions: String,
  
  // Documents & Media (store file names)
  ownershipDocs: [String],
  identityDocs: [String],
  surveyDocs: [String],
  bankDocs: [String],
  soilTestDocs: [String],
  photos: [String],
  videos: [String],
  
  // Status & Verification
  status: { 
    type: String, 
    default: 'pending',
    enum: ['pending', 'approved', 'rejected']
  },
  termsAccepted: { type: Boolean, default: false },
  accuracyConfirmed: { type: Boolean, default: false },
  verifiedBy: String,
  verifiedAt: Date,
  
  // Timestamps
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Update the updatedAt timestamp before saving
landSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Land', landSchema);