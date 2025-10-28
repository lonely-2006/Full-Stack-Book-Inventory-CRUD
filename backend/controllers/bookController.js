import Book from '../models/Book.js';

// @desc    Get all books - Lakshmipriya's implementation
export const getBooks = async (req, res) => {
  try {
    console.log('📖 Lakshmipriya: Fetching all books');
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
      message: 'Lakshmipriya: Error fetching books',
      error: error.message
    });
  }
};

// @desc    Get single book
export const getBookById = async (req, res) => {
  try {
    console.log(`📖 Lakshmipriya: Fetching book ${req.params.id}`);
    const book = await Book.findById(req.params.id);
    
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Lakshmipriya: Book not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Book retrieved successfully by Lakshmipriya',
      data: book
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lakshmipriya: Error fetching book',
      error: error.message
    });
  }
};

// @desc    Create new book
export const createBook = async (req, res) => {
  try {
    console.log('➕ Lakshmipriya: Creating new book', req.body);
    const book = await Book.create(req.body);
    
    res.status(201).json({
      success: true,
      message: 'Book created successfully by Lakshmipriya',
      data: book
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Lakshmipriya: Error creating book',
      error: error.message
    });
  }
};

// @desc    Update book
export const updateBook = async (req, res) => {
  try {
    console.log(`✏️ Lakshmipriya: Updating book ${req.params.id}`);
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Lakshmipriya: Book not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Book updated successfully by Lakshmipriya',
      data: book
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Lakshmipriya: Error updating book',
      error: error.message
    });
  }
};

// @desc    Delete book
export const deleteBook = async (req, res) => {
  try {
    console.log(`🗑️ Lakshmipriya: Deleting book ${req.params.id}`);
    const book = await Book.findByIdAndDelete(req.params.id);
    
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Lakshmipriya: Book not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Book deleted successfully by Lakshmipriya'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lakshmipriya: Error deleting book',
      error: error.message
    });
  }
};