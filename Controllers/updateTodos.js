const Todo = require('../models/Todo'); // Assuming you have a Todo model defined
exports.updateTodo = async (req, res) => {
    try{
        const {id} = req.params;
        const {title, description} = req.body; // Get the updated data from the request body
        const todo = await Todo.findByIdAndUpdate(
            {_id: id}, // Find the todo by ID
            {title, description} // Update the title and description
            // {new: true} // Return the updated document
        );
        // if (!id) {
        //     return res.status(404).json({
        //         message: 'id not found',
        //         success: false
        //     });
        // }

        res.status(200).json({
            message: 'Todo updated successfully',
            success: true,
            data: todo
        });

    }catch(error){
        console.error('Error updating todo:', error);
        res.status(500).json({
            message: 'Internal server error',
            success: false,
            error: error.message
        }); 
    }
};