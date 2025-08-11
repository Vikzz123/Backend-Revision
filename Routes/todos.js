const express = require('express');
const router = express.Router();

const {createTodo} = require('../Controllers/createTodos'); // Import the createTodo controller
const {getTodo, getById} = require('../Controllers/getTodos'); // Import the getAllTodos controller
const {updateTodo} = require('../Controllers/updateTodos'); // Import the updateTodo controller
const {deleteTodo} = require('../Controllers/deleteTodos'); // Import the deleteTodo controller
// Route to create a new todo
router.post('/createTodo', createTodo);

router.get('/getTodos', getTodo); // Route to get todos
router.get('/getById/:id', getById); // Route to get todo by ID    
router.put('/updateTodo/:id', updateTodo); // Route to update a todo by ID
router.delete('/deleteTodo/:id', deleteTodo); // Route to delete a todo by ID
module.exports = router;