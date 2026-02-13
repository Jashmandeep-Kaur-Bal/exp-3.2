import { useState } from "react";
import BookCard from "./components/BookCard";
import BookForm from "./components/BookForm";
import "./components/Library.css";

function App() {
  const [books, setBooks] = useState([
    { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
    { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee" }
  ]);

  const [search, setSearch] = useState("");

  function addBook(book) {
    setBooks([...books, book]);
  }

  function deleteBook(id) {
    setBooks(books.filter(book => book.id !== id));
  }

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Library Management System</h1>

      <input
        className="search-box"
        placeholder="Search books..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <BookForm onAdd={addBook} />

      {filteredBooks.map(book => (
        <BookCard
          key={book.id}
          book={book}
          onDelete={deleteBook}
        />
      ))}
    </div>
  );
}

export default App;
