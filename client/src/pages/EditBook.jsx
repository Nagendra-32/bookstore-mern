import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";

function EditBook() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState({
    title: "",
    author: "",
    price: "",
    category: "",
    description: "",
    image: "",
  });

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

  const handleChange = (e) => {
    setBook({
      ...book,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await API.put(`/books/${id}`, book, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("✅ Book Updated Successfully!");

      navigate("/home");
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Failed to update book."
      );
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Edit Book</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="title"
          className="form-control mb-3"
          value={book.title}
          onChange={handleChange}
          placeholder="Book Title"
          required
        />

        <input
          type="text"
          name="author"
          className="form-control mb-3"
          value={book.author}
          onChange={handleChange}
          placeholder="Author"
          required
        />

        <input
          type="number"
          name="price"
          className="form-control mb-3"
          value={book.price}
          onChange={handleChange}
          placeholder="Price"
          required
        />

        <input
          type="text"
          name="category"
          className="form-control mb-3"
          value={book.category}
          onChange={handleChange}
          placeholder="Category"
          required
        />

        <textarea
          name="description"
          className="form-control mb-3"
          rows="4"
          value={book.description}
          onChange={handleChange}
          placeholder="Description"
          required
        />

        <input
          type="text"
          name="image"
          className="form-control mb-3"
          value={book.image}
          onChange={handleChange}
          placeholder="Image URL"
          required
        />

        <button className="btn btn-warning w-100">
          Update Book
        </button>

      </form>
    </div>
  );
}

export default EditBook;