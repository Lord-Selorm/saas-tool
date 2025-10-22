const mongoose = require('mongoose');

const SubscriptionPlanSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a plan name'],
    enum: ['free', 'pro', 'enterprise'],
    unique: true
  },
  price: {
    monthly: {
      type: Number,
      required: [true, 'Please add a monthly price']
    },
    yearly: {
      type: Number,
      required: [true, 'Please add a yearly price']
    }
  },
  features: [{
    name: String,
    included: Boolean,
    description: String
  }],
  maxProjects: {
    type: Number,
    default: 3
  },
  maxTeamMembers: {
    type: Number,
    default: 1
  },
  maxStorage: {
    type: Number, // in MB
    default: 100
  },
  apiAccess: {
    type: Boolean,
    default: false
  },
  prioritySupport: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  }
});

const SubscriptionHistorySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  plan: {
    type: String,
    required: true,
    enum: ['free', 'pro', 'enterprise']
  },
  billingCycle: {
    type: String,
    enum: ['monthly', 'yearly'],
    required: true
  },
  status: {
    type: String,
    enum: ['active', 'canceled', 'past_due', 'unpaid', 'trial'],
    default: 'active'
  },
  startDate: {
    type: Date,
    default: Date.now
  },
  endDate: Date,
  cancelAtPeriodEnd: {
    type: Boolean,
    default: false
  },
  stripeSubscriptionId: String,
  stripeCustomerId: String,
  currentPeriodStart: Date,
  currentPeriodEnd: Date,
  cancelAt: Date,
  canceledAt: Date,
  trialStart: Date,
  trialEnd: Date
});

// Create models
const SubscriptionPlan = mongoose.model('SubscriptionPlan', SubscriptionPlanSchema);
const SubscriptionHistory = mongoose.model('SubscriptionHistory', SubscriptionHistorySchema);

module.exports = { SubscriptionPlan, SubscriptionHistory };
