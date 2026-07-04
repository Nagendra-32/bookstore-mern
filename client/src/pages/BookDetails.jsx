import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../services/api";

function BookDetails() {
  const { id } = useParams();

  const [book, setBook] = useState(null);

  useEffect(() => {
    fetchBook();
  }, []);

  const fetchBook = async () => {
    try {
      const res = await API.get(`/books/${id}`);
      setBook(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!book) {
    return (
      <div className="container mt-5 text-center">
        <h3>Loading...</h3>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="card shadow-lg border-0 p-4">
        <div className="row">

          <div className="col-md-4">
            <img
              src={book.image}
              alt={book.title}
              className="img-fluid rounded"
            />
          </div>

          <div className="col-md-8">

            <span className="badge bg-primary mb-3">
              {book.category}
            </span>

            <h2>{book.title}</h2>

            <h5 className="text-muted">
              ✍️ {book.author}
            </h5>

            <h3 className="text-success mt-3">
              ₹{book.price}
            </h3>

            <hr />

            <h5>Description</h5>

            <p>{book.description}</p>

            <Link to="/" className="btn btn-secondary">
              ← Back to Home
            </Link>

          </div>

        </div>
      </div>
    </div>
  );
}

export default BookDetails;