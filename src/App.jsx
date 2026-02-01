import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [books, setBooks] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("books")) || [];
    setBooks(saved);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);

  const addBook = () => {
    if (!title || !author) return alert("Enter details");

    if (books.some(b => b.title.toLowerCase() === title.toLowerCase())) {
      return alert("Duplicate title!");
    }

    setBooks([...books, { title, author, status: "available" }]);
    setTitle("");
    setAuthor("");
  };

  const borrowBook = (index) => {
    const updated = [...books];
    updated[index].status = "borrowed";
    setBooks(updated);
  };

  const returnBook = (index) => {
    const updated = [...books];
    updated[index].status = "available";
    setBooks(updated);
  };

  return (
    <div className="app">
      <h1>Library Management</h1>

      <div className="form">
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
        <button onClick={addBook}>Add Book</button>
      </div>

      <div className="lists">
        <div>
          <h2>Available Books</h2>
          {books.map((b, i) =>
            b.status === "available" && (
              <div key={i} className="card">
                <b>{b.title}</b> by {b.author}
                <button onClick={() => borrowBook(i)}>Borrow</button>
              </div>
            )
          )}
        </div>

        <div>
          <h2>Borrowed Books</h2>
          {books.map((b, i) =>
            b.status === "borrowed" && (
              <div key={i} className="card">
                <b>{b.title}</b> by {b.author}
                <button onClick={() => returnBook(i)}>Return</button>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
