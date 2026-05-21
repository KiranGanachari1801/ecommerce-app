import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { db } from "../firebase/config";
import { doc, getDoc } from "firebase/firestore";

export default function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder]: any = useState(null);


  useEffect(() => {
  const fetch = async () => {
    const snap = await getDoc(doc(db, "orders", id!));

    if (snap.exists()) {
      const orderData: any = snap.data();

      // ✅ FETCH USER DATA FROM USERS COLLECTION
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

      setOrder(orderData);
    }
  };

  fetch();
}, []);

  if (!order) return <h2 style={{ padding: "20px" }}>Loading...</h2>;

  return (
    <div className="order-details-page">

      <h2 className="order-title"style={{color:"white"}}>🧾 Order Details</h2>

      {/* 🔹 SUMMARY CARD */}
      <div className="order-summary">

        <div className="summary-row">
          <span>Order ID:</span>
          <p>{id}</p>
        </div>

        <div className="summary-row">
          <span>Total Amount:</span>
          <p className="total">₹{order.total}</p>
        </div>

        <div className="summary-row">
          <span>Status:</span>
          <p className={`status ${order.status}`}>
            {order.status}
          </p>
        </div>

<div className="summary-row">
  <span>User Name:</span>
  <p>{order.userName}</p>
</div>

<div className="summary-row">
  <span>Email:</span>
  <p>{order.userEmail}</p>
</div>

      </div>

      {/* 🔹 PRODUCTS LIST */}
      <h3 className="products-title"style={{color:"white"}}>🛍 Products</h3>

      <div className="order-products">

        {order.items.map((item: any) => (
          <div className="order-product-card" key={item.id}>

            {/* IMAGE */}
            <img src={item.image} alt={item.name} />

            {/* INFO */}
            <div className="product-info">
              <h4>{item.name}</h4>

              <p>Quantity: {item.qty}</p>

              <p className="price">
                ₹{item.price} × {item.qty}
              </p>
            </div>

            {/* TOTAL */}
            <div className="item-total">
              ₹{item.price * item.qty}
            </div>

          </div>
        ))}

      </div>

    </div>
  );
}