const Todo = require('../models/Todo'); // Assuming you have a Todo model defined
exports.deleteTodo = async (req, res) => {
    try{
        const {id} = req.params; // Get the ID from the request parameters
        if(!id) {
            return res.status(404).json({
                message: 'ID not found',
                success: false
            });
        }
        const todo = await Todo.findByIdAndDelete(id); // Find and delete the todo
        res.status(200).json({
            message: 'Todo deleted successfully',           
            success: true,
            data: todo  
        });
    }catch(err){
        console.error('Error deleting todo:', err);
        res.status(500).json({
            message: 'Internal server error',
            success: false,
            error: err.message
        });
    }
}