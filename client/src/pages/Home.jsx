import { useEffect, useState } from "react";
import API from "../services/api";
import BookCard from "../components/BookCard";
import Stats from "../components/Stats";
import SectionTitle from "../components/SectionTitle";

function Home() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");

  const fetchBooks = async () => {
    try {
      const res = await API.get("/books");
      setBooks(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const deleteBook = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this book?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      await API.delete(`/books/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("✅ Book deleted successfully!");
      fetchBooks();
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to delete book.");
    }
  };

  const filteredBooks = books.filter((book) =>
    book.title?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      
      <div
        className="text-center text-white py-5 mb-5"
        style={{
          background:
            "linear-gradient(135deg, #1e1b4b, #4c1d95, #7c3aed)",
          borderRadius: "25px",
          margin: "20px",
          boxShadow: "0 0 35px rgba(124,58,237,0.45)",
        }}
      >
        <h1 className="display-3 fw-bold">
          📚 Discover Your Next Favorite Book
        </h1>

        <p className="lead mt-4" style={{ color: "#d1d5db" }}>
          Discover bestselling books from top authors at great prices.
        </p>

        <a href="#books" className="btn btn-light btn-lg mt-3">
          📚 Browse Books
        </a>
      </div>

     
      <div className="container" id="books">
        
        <Stats books={books} />

        
        <div className="row mb-5">
          <div className="col-lg-6 col-md-8 mx-auto">
            <input
              type="text"
              className="form-control form-control-lg shadow"
              placeholder="🔍 Search books..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        
        <SectionTitle
          title="⭐ Featured Books"
          subtitle="Explore our premium collection"
        />

        <div className="row">
          {filteredBooks.length > 0 ? (
            filteredBooks.map((book) => (
              <BookCard
                key={book._id}
                book={book}
                onDelete={deleteBook}
              />
            ))
          ) : (
            <h3 className="text-center text-danger">
              No Books Found
            </h3>
          )}
        </div>
      </div>
    </>
  );
}

export default Home;