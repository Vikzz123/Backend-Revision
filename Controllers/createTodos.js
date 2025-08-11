const Todo = require('../models/Todo'); // Assuming you have a Todo model defined
exports.createTodo = async (req, res) => {
  try {
   const{ title, description } = req.body;
   const response = await Todo.create({title, description});
   res.status(201).json(
    { message: 'Todo created successfully',
        success: true,
      todo: response 
    });
  } catch (error) {
    console.error('Error creating todo:', error);
    res.status(500).json(
        { message: 'Internal server error' ,
          success: false,
          error: error.message
        });
  }
};      