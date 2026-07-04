import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { CartContext } from "../context/CartContext";

function Checkout() {
  const navigate = useNavigate();

  const { cartItems, clearCart } = useContext(CartContext);

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price,
    0
  );

  const placeOrder = async () => {
    try {
      const token = localStorage.getItem("token");

      const books = cartItems.map((item) => ({
        book: item._id,
        title: item.title,
        price: item.price,
        quantity: 1,
      }));

      await API.post(
        "/orders",
        {
          books,
          totalAmount,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("🎉 Order Placed Successfully!");

      clearCart();

      navigate("/myorders");
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Failed to place order."
      );
    }
  };

  return (
    <div className="container mt-5">
      <h2>Checkout</h2>

      <div className="card p-4 shadow">

        <h4>Total Items : {cartItems.length}</h4>

        <h3 className="text-success mt-3">
          Total : ₹{totalAmount}
        </h3>

        <button
          className="btn btn-success mt-4"
          onClick={placeOrder}
        >
          Place Order
        </button>

      </div>
    </div>
  );
}

export default Checkout;