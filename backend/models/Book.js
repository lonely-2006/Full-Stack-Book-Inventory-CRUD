import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: [true, 'Lakshmipriya: Book title is required'] 
  },
  author: { 
    type: String, 
    required: [true, 'Lakshmipriya: Author name is required'] 
  },
  genre: { 
    type: String, 
    required: [true, 'Lakshmipriya: Genre is required'] 
  },
  price: { 
    type: Number, 
    required: [true, 'Lakshmipriya: Price is required'],
    min: [0, 'Lakshmipriya: Price cannot be negative']
  },
  stock: { 
    type: Number, 
    default: 0,
    min: [0, 'Lakshmipriya: Stock cannot be negative']
  },
  publishedYear: { 
    type: Number,
    min: [1000, 'Lakshmipriya: Published year seems invalid'],
    max: [new Date().getFullYear(), 'Lakshmipriya: Published year cannot be in future']
  },
  description: { 
    type: String 
  }
}, { 
  timestamps: true 
});

// Lakshmipriya's custom methods
bookSchema.methods.isInStock = function() {
  return this.stock > 0;
};

const Book = mongoose.model('Book', bookSchema);
export default Book;