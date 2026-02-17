import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { db, auth } from "../firebase";
import { collection, query, where, getDocs } from "firebase/firestore";
import Loader from "../components/Loader"; // import the Loader
import "../styles/Orders.css";

const OrdersPage = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const user = auth.currentUser;
      if (!user) {
        setOrders([]);
        setLoading(false);
        return;
      }

      const ordersRef = collection(db, "orders");
      const q = query(ordersRef, where("userId", "==", user.uid));
      const snapshot = await getDocs(q);
      const userOrders = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setOrders(userOrders);
    } catch (err) {
      console.error("Error fetching orders:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading) return <Loader text="Loading orders..." />; // use loader here

  if (!orders || orders.length === 0)
    return (
      <div className="empty-orders">
        <h2>No Orders Found 😢</h2>
        <button onClick={() => navigate("/home")} className="browse-btn">
          Browse Products
        </button>
      </div>
    );

  return (
    <div className="orders-page">
      <h2 className="orders-title">Your Orders</h2>
      <div className="orders-container">
        {orders.map((order) => {
          const orderDate = order.createdAt?.toDate
            ? order.createdAt.toDate()
            : new Date(order.createdAt);

          return (
            <div key={order.id} className="order-card">
              <h3>Order #{order.id}</h3>
              <p>Status: <strong>{order.status || "Completed"}</strong></p>
              <p>Placed on: {orderDate.toLocaleString()}</p>

              <h4>Items:</h4>
              <div className="order-items">
                {Array.isArray(order.cart) && order.cart.length > 0 ? (
                  order.cart.map((item) => (
                    <div key={item.id} className="order-item">
                      <img src={item.image} alt={item.title} />
                      <div className="item-details">
                        <h5>{item.title}</h5>
                        <p>Qty: {item.qty}</p>
                        <p>Price: ₹{(item.price * item.qty).toFixed(2)}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p>No items found</p>
                )}
              </div>

              <h4>Shipping:</h4>
              <p>{order.shipping.fullName}</p>
              <p>{order.shipping.address}, {order.shipping.city}, {order.shipping.state} - {order.shipping.zip}</p>
              <p>Phone: {order.shipping.phone}</p>
              <p>Email: {order.shipping.email}</p>

              <h4>Payment:</h4>
              {/* <p>Method: {order.payment.method}</p> */}
              <p>Transaction ID: {order.payment.transactionId}</p>

              <div className="order-summary">
                <p>Total Amount: ₹{order.totalAmount.toFixed(2)}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrdersPage;
