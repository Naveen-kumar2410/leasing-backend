const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  productId: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    default: 1
  },
  image: {
    type: String,
    required: true
  }
});

const shippingInfoSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
    trim: true
  },
  address: {
    type: String,
    required: true
  },
  city: {
    type: String,
    required: true,
    trim: true
  },
  state: {
    type: String,
    required: true,
    trim: true
  },
  zipCode: {
    type: String,
    required: true,
    trim: true
  },
  phone: {
    type: String,
    required: true,
    trim: true
  }
});

const paymentInfoSchema = new mongoose.Schema({
  nameOnCard: {
    type: String,
    required: true,
    trim: true
  },
  cardNumber: {
    type: String,
    required: true
  },
  expiry: {
    type: String,
    required: true
  },
  cvv: {
    type: String,
    required: true
  }
});

const orderSchema = new mongoose.Schema({
  // User Identification
  userId: {
    type: String,
    required: true,
    default: 'guest'
  },
  userEmail: {
    type: String,
    required: true
  },
  userPhone: {
    type: String,
    required: true
  },

  // Order Items
  items: [orderItemSchema],
  
  // Shipping & Delivery
  shippingInfo: shippingInfoSchema,
  
  // Payment
  paymentInfo: paymentInfoSchema,
  
  // Financials
  subtotal: {
    type: Number,
    required: true
  },
  tax: {
    type: Number,
    required: true
  },
  shippingCost: {
    type: Number,
    required: true,
    default: 0
  },
  total: {
    type: Number,
    required: true
  },
  
  // Order Metadata
  orderId: {
    type: String,
    required: true,
    unique: true,
    default: () => `AGR${Date.now()}${Math.floor(Math.random() * 1000)}`
  },
  shippingMethod: {
    type: String,
    enum: ['standard', 'express'],
    default: 'standard'
  },
  orderStatus: {
    type: String,
    enum: ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'],
    default: 'confirmed'
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'completed', 'failed', 'refunded'],
    default: 'completed'
  },
  
  // Dates
  orderDate: {
    type: Date,
    default: Date.now
  },
  expectedDelivery: {
    type: Date
  }
}, {
  timestamps: true
});

// Pre-save middleware
orderSchema.pre('save', function(next) {
  // Calculate expected delivery date if not set
  if (!this.expectedDelivery) {
    const deliveryDate = new Date();
    const days = this.shippingMethod === 'standard' ? 5 : 2;
    deliveryDate.setDate(deliveryDate.getDate() + days);
    this.expectedDelivery = deliveryDate;
  }
  
  // Mask card number for security
  if (this.paymentInfo && this.paymentInfo.cardNumber) {
    const cardNumber = this.paymentInfo.cardNumber.replace(/\s/g, '');
    if (cardNumber.length >= 4 && !cardNumber.startsWith('****')) {
      this.paymentInfo.cardNumber = `**** **** **** ${cardNumber.slice(-4)}`;
    }
  }
  
  next();
});

// Instance method to get order summary
orderSchema.methods.getOrderSummary = function() {
  return {
    orderId: this.orderId,
    total: this.total,
    itemCount: this.items.length,
    orderStatus: this.orderStatus,
    expectedDelivery: this.expectedDelivery,
    userEmail: this.userEmail
  };
};

// Static method to find orders by status
orderSchema.statics.findByStatus = function(status) {
  return this.find({ orderStatus: status });
};

// Static method to get total sales
orderSchema.statics.getTotalSales = function() {
  return this.aggregate([
    { $match: { paymentStatus: 'completed' } },
    { $group: { _id: null, totalSales: { $sum: '$total' } } }
  ]);
};

const Order = mongoose.model('Order', orderSchema);

module.exports = Order;