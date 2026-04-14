const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  getMe,
} = require('../controllers/authController');

router.post('/register', registerUser);
router.post('/login', loginUser);
// Not adding middleware yet for simplicity unless needed
// router.get('/me', protect, getMe);

module.exports = router;
