import Book from '../models/BookModel.js';

// Get all books
export const getBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Add a new book
export const addBook = async (req, res) => {
  const { bookName, bookTitle, author, sellingPrice, publishDate } = req.body;

  try {
    const newBook = await Book.create({ bookName, bookTitle, author, sellingPrice, publishDate });
    res.status(201).json(newBook);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Edit/update a book
export const editBook = async (req, res) => {
  const { id } = req.params;
  const { bookName, bookTitle, author, sellingPrice, publishDate } = req.body;

  try {
    const updated = await Book.findByIdAndUpdate(
      id,
      { bookName, bookTitle, author, sellingPrice, publishDate },
      { new: true }
    );

    if (!updated) return res.status(404).json({ message: 'Book not found' });

    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Delete a book
export const deleteBook = async (req, res) => {
  const { id } = req.params;
  try {
    const deleted = await Book.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: 'Book not found' });

    res.json({ message: 'Book deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
