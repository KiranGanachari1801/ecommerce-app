import { useEffect, useState } from "react";
import { auth, db } from "../firebase/config";
import {
  collection,
  getDocs,
  doc,
  getDoc,
  updateDoc,
} from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";

export default function AdminOrders() {
  const [orders, setOrders] = useState<any[]>([]);
  const [userData, setUserData]: any = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        navigate("/login");
        return;
      }

      const snap = await getDoc(doc(db, "users", user.uid));

      if (snap.exists()) {
        const data = snap.data();
        setUserData(data);

        if (data.role !== "admin") {
          navigate("/");
          return;
        }

        const ordersSnap = await getDocs(collection(db, "orders"));

        setOrders(
          ordersSnap.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }))
        );
      }
    });

    return () => unsub();
  }, []);

  // ✅ APPROVE CANCEL
  const approveCancel = async (id: string) => {
    await updateDoc(doc(db, "orders", id), {
      status: "cancelled",
    });

    setOrders((prev) =>
      prev.map((o) =>
        o.id === id ? { ...o, status: "cancelled" } : o
      )
    );
  };

  // ❌ REJECT CANCEL
  const rejectCancel = async (id: string) => {
    await updateDoc(doc(db, "orders", id), {
      status: "pending",
    });

    setOrders((prev) =>
      prev.map((o) =>
        o.id === id ? { ...o, status: "pending" } : o
      )
    );
  };

  if (!userData) return <h2>Loading...</h2>;

  if (userData.role !== "admin") {
    return <h2 style={{ padding: "20px" }}>❌ Access Denied</h2>;
  }

  return (
    <div className="admin-page">

      <h2>📦 Admin Orders</h2>

      <div className="admin-grid">

        {orders.map((order: any) => (
          <div className="admin-card-new" key={order.id}>

            {/* TOP */}
            <div className="admin-top">

              <img
                src={order.items?.[0]?.image}
                alt=""
              />

              <div className="admin-info">
                <h4>{order.items?.[0]?.name}</h4>

                <p>{order.items?.length} item(s)</p>

               <p className="order-user">
  User: {order.userName || order.userEmail }
</p>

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

            {/* ACTIONS */}
            <div className="admin-actions">

              <button
                className="view-btn"
                onClick={() => navigate(`/order/${order.id}`)}
              >
                View
              </button>

              {order.status === "cancel_requested" && (
                <>
                  <button
                    className="approve-btn"
                    onClick={() => approveCancel(order.id)}
                  >
                    Approve
                  </button>

                  <button
                    className="reject-btn"
                    onClick={() => rejectCancel(order.id)}
                  >
                    Reject
                  </button>
                </>
              )}

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}