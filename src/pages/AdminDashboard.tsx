import { useEffect, useState } from "react";
import { db } from "../firebase/config";
import {
  collection,
  getDocs,
  doc,
  updateDoc
} from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { getDoc } from "firebase/firestore";
export default function AdminDashboard() {
  const [orders, setOrders] = useState<any[]>([]);
  const navigate = useNavigate();

useEffect(() => {
  const fetch = async () => {
    const snap = await getDocs(collection(db, "orders"));

    const ordersWithUser = await Promise.all(
      snap.docs.map(async (docItem) => {
        const orderData: any = { id: docItem.id, ...docItem.data() };

        // ✅ FETCH USER DATA
        if (orderData.userId) {
          const userSnap = await getDoc(doc(db, "users", orderData.userId));

          if (userSnap.exists()) {
            orderData.userName = userSnap.data().name;
            orderData.userEmail = userSnap.data().email;
          }
        }

        return orderData;
      })
    );

    setOrders(ordersWithUser);
  };

  fetch();
}, []);

  // ✅ REVENUE ONLY DELIVERED
  const totalRevenue = orders
    .filter((o) => o.status === "delivered")
    .reduce((sum, o) => sum + o.total, 0);

  const deliveredOrders = orders.filter(o => o.status === "delivered").length;
  const cancelledOrders = orders.filter(o => o.status === "cancelled").length;
  const pendingOrders = orders.filter(o => o.status === "pending").length;

  // ✅ MARK AS DELIVERED
  const markAsDelivered = async (id: string) => {
    try {
      await updateDoc(doc(db, "orders", id), {
        status: "delivered",
      });

      // ✅ UPDATE UI
      setOrders((prev) =>
        prev.map((o) =>
          o.id === id ? { ...o, status: "delivered" } : o
        )
      );

      alert("Order marked as Delivered ✅");

    } catch (err) {
      console.error(err);
      alert("Failed to update status");
    }
  };

  return (
    <div className="admin-page">

      <h2>📊 Admin Dashboard</h2>

      {/* ✅ STATS */}
      <div className="admin-cards">

        <div className="admin-card">
          <h3>Total Orders</h3>
          <p>{orders.length}</p>
        </div>

        <div className="admin-card">
          <h3>Total Revenue</h3>
          <p>₹{totalRevenue}</p>
        </div>

        <div className="admin-card">
          <h3>Cancel Requests</h3>
          <p>
            {orders.filter(o => o.status === "cancel_requested").length}
          </p>
        </div>

      </div>

      {/* ✅ QUICK ACCESS */}
      <button
        className="go-orders"
        onClick={() => navigate("/admin/orders")}
      >
        👉 View All Orders
      </button>

      {/* ✅ RECENT ORDERS */}
      <h3 style={{ marginTop: "30px" }}>📦 Recent Orders</h3>

      <div className="admin-grid">

        {orders.slice(0, 5).map((order: any) => (
          <div className="admin-card-new" key={order.id}>

            <div className="admin-top">

              <img
                src={order.items?.[0]?.image}
                alt=""
              />

              <div className="admin-info">
                <h4>{order.items?.[0]?.name}</h4>
                <p>{order.items?.length} items</p>

                <p>
                  Status:
                  <span className={`status ${order.status}`}>
                    {order.status}
                  </span>
                </p>
              </div>

              <div className="admin-price">
                ₹{order.total}
              </div>

            </div>

            {/* ✅ ACTION BUTTONS */}
            <div className="admin-actions">

              <button
                className="view-btn"
                onClick={() => navigate(`/order/${order.id}`)}
              >
                View
              </button>

              {/* ✅ MARK AS DELIVERED BUTTON */}
              {order.status !== "delivered" &&
               order.status !== "cancelled" && (
                <button
                  className="deliver-btn"
                  onClick={() => markAsDelivered(order.id)}
                >
                  Mark as Delivered
                </button>
              )}

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}