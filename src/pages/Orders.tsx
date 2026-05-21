import { useEffect, useState } from "react";
import { auth, db } from "../firebase/config";
import {
  collection,
  query,
  where,
  getDocs,
  doc,
  updateDoc,
  getDoc,
} from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";

export default function Orders() {
  const [orders, setOrders] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        navigate("/login");
        return;
      }

      const q = query(
        collection(db, "orders"),
        where("userId", "==", user.uid)
      );

      const snap = await getDocs(q);

      // ✅ FETCH USER DATA FOR EACH ORDER
      const ordersWithUser = await Promise.all(
        snap.docs.map(async (d) => {
          const orderData: any = {
            id: d.id,
            ...d.data(),
          };

          if (orderData.userId) {
            const userSnap = await getDoc(
              doc(db, "users", orderData.userId)
            );

            if (userSnap.exists()) {
              const userData = userSnap.data();
              orderData.userName = userData.name;
              orderData.userEmail = userData.email;
            }
          }

          return orderData;
        })
      );

      setOrders(ordersWithUser);
    });

    return () => unsub();
  }, []);

  // ✅ CANCEL REQUEST
  const requestCancel = async (orderId: string) => {
    const confirmCancel = window.confirm("Request cancel this order?");
    if (!confirmCancel) return;

    await updateDoc(doc(db, "orders", orderId), {
      status: "cancel_requested",
    });

    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, status: "cancel_requested" } : o
      )
    );

    // EMAIL ADMIN
    window.location.href =
      "mailto:admin@gmail.com?subject=Cancel Request&body=User requested cancellation for Order ID: " +
      orderId;
  };

  return (
    <div className="orders-page">

      <h2>📦 My Orders</h2>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <p>No orders yet</p>
          <button onClick={() => navigate("/")}>
            👉 Start Shopping
          </button>
        </div>
      ) : (
        orders.map((order: any) => (
          <div className="order-card-new" key={order.id}>

            <div className="order-top">

              {/* LEFT */}
              <div className="order-left">
                <img src={order.items?.[0]?.image} alt="" />

                <div>
                  <h4>{order.items?.[0]?.name}</h4>

                  <p className="order-sub">
                    {order.items?.length} item(s)
                  </p>

                  {/* ✅ USER DETAILS */}
                  <p className="order-user">
                    👤 {order.userName}
                  </p>

                  <p className="order-email">
                    📧 {order.userEmail}
                  </p>

                  {/* STATUS */}
                  <p>
                    Status:
                    <span className={`status ${order.status}`}>
                      {order.status === "pending" && "Pending"}
                      {order.status === "cancel_requested" && "Cancel Requested"}
                      {order.status === "cancelled" && "Cancelled"}
                      {order.status === "delivered" && "Delivered"}
                    </span>
                  </p>
                </div>
              </div>

              {/* RIGHT PRICE */}
              <div className="order-price">
                ₹{order.total}
              </div>

            </div>

            {/* ACTIONS */}
            <div className="order-actions">

              <button
                className="view-btn-full"
                onClick={() => navigate(`/order/${order.id}`)}
              >
                View Order
              </button>

              {/* CANCEL BUTTON */}
              {order.status === "pending" && (
                <button
                  className="cancel-btn"
                  onClick={() => requestCancel(order.id)}
                >
                  Cancel Order
                </button>
              )}

              {/* WAITING */}
              {order.status === "cancel_requested" && (
                <span className="waiting-text">
                  Waiting for admin approval...
                </span>
              )}

            </div>

          </div>
        ))
      )}

    </div>
  );
}