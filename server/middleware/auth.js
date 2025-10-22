const jwt = require('jsonwebtoken');
const ErrorResponse = require('../utils/errorResponse');
const User = require('../models/User');

// Protect routes
exports.protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    // Set token from Bearer token in header
    token = req.headers.authorization.split(' ')[1];
  } 
  // Set token from cookie
  else if (req.cookies.token) {
    token = req.cookies.token;
  }

  // Make sure token exists
  if (!token) {
    return next(new ErrorResponse('Not authorized to access this route', 401));
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Add user to request object
    req.user = await User.findById(decoded.id);
    next();
  } catch (err) {
    return next(new ErrorResponse('Not authorized to access this route', 401));
  }
};

// Grant access to specific roles
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(
        new ErrorResponse(
          `User role ${req.user.role} is not authorized to access this route`,
          403
        )
      );
    }
    next();
  };
};

// Check subscription status
exports.checkSubscription = (requiredPlan) => {
  return async (req, res, next) => {
    const user = await User.findById(req.user.id);
    
    // Free plan has no subscription object
    if (user.subscription.plan === 'free' && requiredPlan !== 'free') {
      return next(
        new ErrorResponse(
          `This feature requires a ${requiredPlan} subscription`,
          403
        )
      );
    }
    
    // Check if subscription is active
    if (user.subscription.status !== 'active' && requiredPlan !== 'free') {
      return next(
        new ErrorResponse(
          'Your subscription is not active. Please update your payment method or contact support.',
          403
        )
      );
    }
    
    // If we get here, user has required subscription
    next();
  };
};

// Check project access
exports.checkProjectAccess = async (req, res, next) => {
  const project = await Project.findById(req.params.id);
  
  // Check if project exists
  if (!project) {
    return next(
      new ErrorResponse(`Project not found with id of ${req.params.id}`, 404)
    );
  }
  
  // Make sure user is project owner or admin
  if (project.user.toString() !== req.user.id && req.user.role !== 'admin') {
    // Check if user is part of the project team
    if (!project.team.includes(req.user.id)) {
      return next(
        new ErrorResponse(
          `User ${req.user.id} is not authorized to access this project`,
          401
        )
      );
    }
  }
  
  // Add project to request object
  req.project = project;
  next();
};
