import express from 'express';
import connectDB from './config/db.js';
import cors from 'cors';
import dotenv from 'dotenv';
// import authRoutes from './routes/authRoutes.js'; // Importing routes
// import  contactRoutes from './routes/contactRoutes.js'
// import todoRoutes from './routes/todoRoutes.js'
// import userlistRoutes from './routes/userlistRoutes.js'
// import bookRoutes from './routes/bookRoutes.js'
import productRoutes from './routes/productRoutes.js';
// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

// Initialize Express app
const app = express();

// Middleware
app.use(cors()); // Enable Cross-Origin Resource Sharing
app.use(express.json()); // Parse incoming JSON requests

// Routes
// app.use('/api/auth', authRoutes); // Mount auth routes
// app.use("/api/contact", contactRoutes);
// app.use("/api/todos", todoRoutes);
// app.use("/api/user", userlistRoutes);
//  app.use("/api/books", bookRoutes);
app.use('/uploads', express.static('uploads')); // serve image files

app.use('/api', productRoutes);
// Basic route
app.get('/', (req, res) => {
  res.send('<h1>Welcome to the E-commerce App</h1>');
});

// Set the PORT from environment variables or default to 8000
const PORT = process.env.PORT || 8000;

// Start server
app.listen(PORT, () => {
  console.log(`Server Running on port ${PORT}`);
});
