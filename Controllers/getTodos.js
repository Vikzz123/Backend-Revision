const { toUnicode } = require('node:punycode');
const Todo = require('../models/Todo'); // Assuming you have a Todo model defined

exports.getTodo = async (req, res) => {
  try {
    const gettodos = await Todo.find({});
    res.status(200).json({
      message: 'Todos retrieved successfully',
      success: true,
      data: gettodos
    });
  } catch (error) {
    console.error('Error retrieving todos:', error);
    res.status(500).json({
      message: 'Internal server error',
      success: false,
      error: error.message
    });
}};
   


exports.getById = async (req, res) => {
    try {
        const id = req.params.id; // Get the ID from the request parameters
        const todo = await Todo.findById({_id:id}); // Find the todo by ID
        if (!todo) {
            return res.status(404).json({
                message: 'ID not matched',
                success: false
            });
        }   
        res.status(200).json({
            message: 'Todos retrieved successfully',
            success: true,                          
            data: todo
        });
    }catch(error){
        console.error('Error retrieving todo by ID:', error);
        res.status(500).json({
            message: 'Internal server error',
            success: false,
            error: error.message
        });                 
    }
};