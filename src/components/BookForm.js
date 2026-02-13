import { useState } from "react";

function BookForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  function submitHandler(e) {
    e.preventDefault();
    if (!title || !author) return;

    onAdd({
      id: Date.now(),
      title,
      author
    });

    setTitle("");
    setAuthor("");
  }

  return (
    <form className="book-form" onSubmit={submitHandler}>
      <input
        placeholder="Book Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <input
        placeholder="Author"
        value={author}
        onChange={e => setAuthor(e.target.value)}
      />
      <button type="submit">Add Book</button>
    </form>
  );
}

export default BookForm;
