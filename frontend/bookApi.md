# 📚 Book API Documentation

This API manages a collection of books with basic CRUD operations using Node.js + Express + MongoDB.

---

## 🚀 Base URL

http://localhost:8000/api/books

pgsql
Copy
Edit

---

## 📘 Endpoints

### 🔹 `GET /get`
Fetch all books.

- **URL:** `/api/books/get`
- **Method:** `GET`
- **Response:**
```json
[
  {
    "_id": "68943724b6d46e152a38023e",
    "bookName": "Clean Code",
    "bookTitle": "A Handbook of Agile Software Craftsmanship",
    "author": "Robert C. Martin",
    "sellingPrice": 1999,
    "publishDate": "2008-08-01"
  }
]
🔹 POST /add
Add a new book.

URL: /api/books/add

Method: POST

Body:

json
Copy
Edit
{
  "bookName": "Clean Code",
  "bookTitle": "A Handbook of Agile Software Craftsmanship",
  "author": "Robert C. Martin",
  "sellingPrice": 1999,
  "publishDate": "2008-08-01"
}
🔹 PUT /:id
Update a book by ID.

URL: /api/books/:id

Method: PUT

Body:

json
Copy
Edit
{
  "bookName": "Refactoring",
  "bookTitle": "Improving the Design of Existing Code",
  "author": "Martin Fowler",
  "sellingPrice": 2499,
  "publishDate": "1999-07-08"
}
🔹 DELETE /:id
Delete a book by ID.

URL: /api/books/:id

Method: DELETE

📦 Sample Book Object
json
Copy
Edit
{
  "bookName": "Book Name",
  "bookTitle": "Title/Subtitle",
  "author": "Author Name",
  "sellingPrice": 1500,
  "publishDate": "2024-01-01"
}
⚙️ Example URLs for Postman
POST ➝ http://localhost:8000/api/books/add

GET ➝ http://localhost:8000/api/books/get

PUT ➝ http://localhost:8000/api/books/68943724b6d46e152a38023e

DELETE ➝ http://localhost:8000/api/books/68943724b6d46e152a38023e

🧑‍💻 Technologies Used
Express.js

MongoDB with Mongoose

Axios for API calls (frontend)

Node.js

