const express = require('express');
const router = express.Router();

const {createTodo} = require('../Controllers/createTodos'); // Import the createTodo controller

// Route to create a new todo
router.post('/createTodo', createTodo);

module.exports = router;