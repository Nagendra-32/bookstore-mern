import { useEffect, useState } from "react";
import API from "../services/api";

function MyOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/orders/myorders", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setOrders(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container mt-5">

      <h2 className="mb-4">
        📦 My Orders
      </h2>

      {orders.length === 0 ? (
        <h4>No Orders Yet.</h4>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            className="card shadow mb-4 p-4"
          >
            <h5>
              Order ID :
              {" "}
              {order._id}
            </h5>

            <h6 className="text-success">
              Total :
              {" "}
              ₹{order.totalAmount}
            </h6>

            <p>
              Status :
              {" "}
              <strong>{order.status}</strong>
            </p>

            <hr />

            {order.books.map((book, index) => (
              <div key={index}>
                <strong>{book.title}</strong>

                <span className="float-end">
                  ₹{book.price}
                </span>
              </div>
            ))}

          </div>
        ))
      )}

    </div>
  );
}

export default MyOrders;