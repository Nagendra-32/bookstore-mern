import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cartItems, removeFromCart } = useContext(CartContext);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price,
    0
  );

  return (
    <div className="container mt-5">

      <h2 className="mb-4">🛒 Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <div className="text-center mt-5">
          <h3>Your Cart is Empty 😔</h3>

          <Link
            className="btn btn-primary mt-3"
            to="/home"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <>
          {cartItems.map((item, index) => (
            <div
              key={index}
              className="card mb-3 shadow-sm p-3"
            >
              <div className="row align-items-center">

                <div className="col-md-2">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="img-fluid rounded"
                  />
                </div>

                <div className="col-md-5">
                  <h4>{item.title}</h4>

                  <p className="text-secondary">
                    {item.author}
                  </p>
                </div>

                <div className="col-md-2">
                  <h4 className="text-success">
                    ₹{item.price}
                  </h4>
                </div>

                <div className="col-md-3 text-end">

                  <button
                    className="btn btn-danger"
                    onClick={() =>
                      removeFromCart(index)
                    }
                  >
                    Remove
                  </button>

                </div>

              </div>
            </div>
          ))}

          <div className="text-end mt-4">

            <h2>Total : ₹{totalPrice}</h2>

            <Link
              className="btn btn-success mt-3"
              to="/checkout"
            >
              Proceed To Checkout
            </Link>

          </div>
        </>
      )}

    </div>
  );
}

export default Cart;