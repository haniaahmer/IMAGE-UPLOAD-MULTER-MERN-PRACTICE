import express from 'express';
import {
  getBooks,
  addBook,
  editBook,
  deleteBook
} from '../controllers/BookController.js';

const router = express.Router();

// Routes
router.get('/get', getBooks);
router.post('/add', addBook);
router.put('/:id', editBook);
router.delete('/:id', deleteBook);

export default router;
