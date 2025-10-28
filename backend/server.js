import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// Simple test route
app.get('/', (req, res) => {
  res.json({ message: 'Lakshmipriya Book Inventory API is working!' });
});

// Books route (we'll add CRUD later)
app.get('/api/books', (req, res) => {
  res.json({ books: [] });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
// GET all books
app.get('/api/books', async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      message: 'Books retrieved successfully by Lakshmipriya',
      count: books.length,
      data: books
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching books',
      error: error.message
    });
  }
});

// POST new book
app.post('/api/books', async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Book created successfully by Lakshmipriya',
      data: book
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating book',
      error: error.message
    });
  }
});

