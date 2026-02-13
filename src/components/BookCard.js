function BookCard({ book, onDelete }) {
  return (
    <div className="book-card">
      <div>
        <h3>{book.title}</h3>
        <p className="author">by {book.author}</p>
      </div>

      <button className="remove-btn" onClick={() => onDelete(book.id)}>
        Remove
      </button>
    </div>
  );
}

export default BookCard;
