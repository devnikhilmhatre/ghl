// routes/userRoutes.js
const express = require('express');
const router = express.Router();
const {createUser, getUsers, getUserById} = require("./../validators/users")
const UserModel = require("./../models/users")

// POST /api/users - Create a new user
router.post('/users', async (req, res) => {
  const isValid = createUser(req.body);

  if (!isValid) {
    return res.status(400).json({ errors: validateUser.errors });
  }

  try {
    const newUser = new UserModel(req.body);
    const savedUser = await newUser.save();
    return res.status(201).json(savedUser);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ error: 'Email already exists' });
    }
    return res.status(500).json({ error: 'Server error', details: error.message });
  }
});


// GET /api/users?pageNo=1&pageSize=10 - Get users with pagination
router.get('/users', async (req, res) => {
  const isValid = getUsers(req.query);

  if (!isValid) {
    return res.status(400).json({ errors: validateQuery.errors });
  }

  // Parse and set defaults
  const pageNo = parseInt(req.query.pageNo || '1');
  const pageSize = parseInt(req.query.pageSize || '10');
  const skip = (pageNo - 1) * pageSize;

  try {
    const [users, total] = await Promise.all([
      UserModel.find().skip(skip).limit(pageSize),
      UserModel.countDocuments()
    ]);
    

    res.json({
      pageNo,
      pageSize,
      total,
      users,
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error', details: err.message });
  }
});

// GET /api/users/:id - Get a specific user by ID
router.get('/users/:id', async (req, res) => {
  const isValid = getUserById(req.params);

  if (!isValid) {
    return res.status(400).json({ errors: getUserById.errors });
  }

  try {
    const user = await UserModel.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid user ID format' });
    }
    res.status(500).json({ error: 'Server error', details: err.message });
  }
});

module.exports = router;
