const express = require('express');
const todoRoutes = require('./Routes/todos'); // Import the todo routes
require('dotenv').config(); // Just call it, don't assign to app.config
const app = express();      
app.use(express.json()); // Middleware to parse JSON bodies
app.use("/api/v1",todoRoutes); // Use the todo routes under the /api/v1 path

const PORT = process.env.PORT || 4000; // Define PORT
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

const dbConnect = require('./config/database'); // Import the database connection
dbConnect(); // Call the function to connect to the database

app.get('/', (req, res) => {
  res.send('Welcome to the Todo App API');
});