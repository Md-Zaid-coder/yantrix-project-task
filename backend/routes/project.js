const express = require('express');
const router = express.Router();
const Project = require('../Models/Project');
const auth = require('../middleware/auth');

// Create Project
router.post('/', auth, async (req, res) => {
  try {
    const { name, users = [], description, deadline, status } = req.body;
    const project = new Project({
      name,
      description,
      deadline,
      status: status || 'Active',
      users,
      user_created: req.user._id,
    });
    await project.save();
    
    // Populate the response with user details
    const populatedProject = await Project.findById(project._id)
      .populate('users', 'email username role')
      .populate('user_created', 'email username role');
    
    res.status(201).json(populatedProject);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get All Projects (created by current user)
router.get('/', auth, async (req, res) => {
  try {
    const projects = await Project.find({ user_created: req.user._id })
      .populate('users', 'email username role')
      .populate('tasks')
      .populate('user_created', 'email username role')
      .sort({ createdAt: -1 });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
1
// Update Project
router.put('/:id', auth, async (req, res) => {
  try {
    const { name, users } = req.body;

    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { name, users },
      { new: true }
    );

    res.json(project);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get projects where current user is assigned as team member
router.get('/my', auth, async (req, res) => {
  try {
    const projects = await Project.find({
      users: req.user._id
    })
      .populate('users', 'email username role')
      .populate('tasks')
      .populate('user_created', 'email username role')
      .sort({ createdAt: -1 });

    res.json(projects);
  } catch (err) {
    console.error("Error fetching user projects:", err);
    res.status(500).json({ message: err.message });
  }
});

// Delete Project
router.delete('/:id', auth, async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    res.json({ message: 'Project deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
