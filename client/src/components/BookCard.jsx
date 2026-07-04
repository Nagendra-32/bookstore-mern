import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

function BookCard({ book, onDelete }) {
  const { addToCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);

  return (
    <div className="col-lg-3 col-md-6 mb-4">
      <div
        className="card h-100 border-0"
        style={{
          background: "#1e293b",
          borderRadius: "20px",
          overflow: "hidden",
          transition: "0.4s",
          boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
        }}
      >
        {/* Book Image */}
        <div
          style={{
            overflow: "hidden",
            height: "300px",
          }}
        >
          <img
            src={book.image || "https://via.placeholder.com/300x400?text=No+Image"}
            alt={book.title}
            className="card-img-top"
            loading="lazy"
            style={{
              height: "100%",
              width: "100%",
              objectFit: "cover",
              transition: "0.4s",
            }}
          />
        </div>

        <div className="card-body d-flex flex-column">
          {/* Category */}
          <span
            className="badge mb-2"
            style={{
              background: "#8b5cf6",
              width: "fit-content",
            }}
          >
            {book.category}
          </span>

          {/* Title */}
          <h5 className="fw-bold text-white">
            {book.title}
          </h5>

          {/* Author */}
          <p
            style={{
              color: "#cbd5e1",
              marginBottom: "10px",
            }}
          >
            ✍ {book.author}
          </p>

          {/* Rating */}
          <div
            style={{
              color: "#fbbf24",
              fontSize: "18px",
              marginBottom: "12px",
            }}
          >
            ⭐⭐⭐⭐⭐
          </div>

          {/* Description */}
          <p
            style={{
              color: "#94a3b8",
              flexGrow: 1,
              fontSize: "14px",
            }}
          >
            {book.description
              ? book.description.length > 80
                ? book.description.substring(0, 80) + "..."
                : book.description
              : "No description available."}
          </p>

          {/* Price */}
          <h4
            className="fw-bold"
            style={{
              color: "#22c55e",
            }}
          >
            ₹{book.price}
          </h4>

          {/* Buttons */}
          <div className="d-grid gap-2 mt-3">
            <button
              className="btn btn-success"
              onClick={() => addToCart(book)}
            >
              🛒 Add to Cart
            </button>

            <Link
              to={`/book/${book._id}`}
              className="btn btn-outline-light"
            >
              View Details
            </Link>

            {user?.role === "admin" && (
              <>
                <Link
                  to={`/edit/${book._id}`}
                  className="btn btn-warning"
                >
                  ✏ Edit Book
                </Link>

                <button
                  className="btn btn-danger"
                  onClick={() => onDelete?.(book._id)}
                >
                  🗑 Delete Book
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookCard;