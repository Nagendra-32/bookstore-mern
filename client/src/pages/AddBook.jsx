import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function AddBook() {
  const navigate = useNavigate();

  const [book, setBook] = useState({
    title: "",
    author: "",
    price: "",
    category: "",
    description: "",
    image: "",
  });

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

      await API.post("/books", book, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("✅ Book Added Successfully!");

      navigate("/home");
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Something went wrong!"
      );
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Add New Book</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          className="form-control mb-3"
          placeholder="Book Title"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="author"
          className="form-control mb-3"
          placeholder="Author"
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="price"
          className="form-control mb-3"
          placeholder="Price"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="category"
          className="form-control mb-3"
          placeholder="Category"
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          className="form-control mb-3"
          placeholder="Description"
          rows="4"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="image"
          className="form-control mb-3"
          placeholder="Image URL"
          onChange={handleChange}
          required
        />

        <button className="btn btn-success w-100">
          Add Book
        </button>
      </form>
    </div>
  );
}

export default AddBook;