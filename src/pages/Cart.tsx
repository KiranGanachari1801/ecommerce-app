import { useCart } from "../context/CartContext";
import products from "../data/products";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../firebase/config";

import {
  addDoc,
  collection,
  doc,
  getDoc,
  serverTimestamp,
} from "firebase/firestore";

import { useEffect, useState } from "react";

export default function Cart() {
  const navigate = useNavigate();

  const [addresses, setAddresses] = useState<any[]>([]);
  const [selectedAddress, setSelectedAddress] = useState<any>(null);

  const { addToCart } = useCart();

  const {
    cart,
    removeFromCart,
    clearCart,
    increaseQty,
    decreaseQty,
  } = useCart();

  // ✅ TOTAL
  const total = cart.reduce(
    (sum: number, item: any) =>
      sum + item.price * item.qty,
    0
  );

  // ✅ RELATED PRODUCTS
  const relatedProducts = products
    ?.filter(
      (p: any) =>
        !cart.some((c: any) => c.id === p.id)
    )
    .slice(0, 2);

  // ✅ FETCH USER ADDRESSES
  useEffect(() => {
    const fetch = async () => {
      const user = auth.currentUser;

      if (!user) return;

      const snap = await getDoc(
        doc(db, "users", user.uid)
      );

      if (snap.exists()) {
        const data = snap.data().addresses || [];

        setAddresses(data);

        setSelectedAddress(data[0]);
      }
    };

    fetch();
  }, []);

  // ✅ CHECKOUT
  const handleCheckout = async (
    cart: any[],
    total: number,
    clearCart: any
  ) => {
    const user = auth.currentUser;

    if (!user) {
      alert("Please login first");
      return;
    }

    try {
      // ✅ SAVE ORDER IN FIRESTORE
      await addDoc(collection(db, "orders"), {
        userId: user.uid,
        userName: user.displayName || "User",
        userEmail: user.email,
        address: selectedAddress,
        items: cart,
        total,
        status: "pending",
        createdAt: serverTimestamp(),
      });

      // ✅ PRODUCTS
      const items = cart
        .map(
          (p) =>
            `• ${p.name} x${p.qty} - ₹${
              p.price * p.qty
            }`
        )
        .join("%0A");

      // ✅ ADDRESS
      const addressText = `
Name: ${selectedAddress?.name || ""}
Phone: ${selectedAddress?.phone || ""}
Address: ${
        selectedAddress?.addressLine || ""
      }
Pincode: ${selectedAddress?.pincode || ""}
`;

      // ✅ WHATSAPP
      const whatsappMessage = `
🛒 New Order

${items}

💰 Total: ₹${total}

📍 Delivery Address
${addressText}
`;

      const phone = "917676391679";

      window.open(
        `https://wa.me/${phone}?text=${encodeURIComponent(
          whatsappMessage
        )}`,
        "_blank"
      );

      // ✅ EMAIL
      const email =
        "kiranvgnachari@gmail.com";

      const subject = "New Order";

      const body = `
New Order Details

${cart
  .map(
    (p) =>
      `${p.name} x${p.qty} - ₹${
        p.price * p.qty
      }`
  )
  .join("\n")}

Total: ₹${total}

Delivery Address:
${addressText}
`;

      setTimeout(() => {
        window.open(
  `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
  "_self"
);
       
      }, 1000);

      alert("Order placed successfully ✅");

      clearCart();

    } catch (err) {
      console.error(err);

      alert("Order failed ❌");
    }
  };

  return (
    <div className="cart-page">

      {/* LEFT SIDE */}
      <div className="cart-left">

        {/* EMPTY CART */}
        {cart.length === 0 ? (
          <div className="empty-cart">

            <img
              src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png"
              alt="empty cart"
            />

            <h2>Your Cart is Empty 🛒</h2>

            <p>
              Looks like you haven't added
              anything yet.
            </p>

            <button
              onClick={() => navigate("/")}
            >
              👉 Shop Now
            </button>

          </div>
        ) : (
          cart.map((item: any) => (
            <div
              key={item.id}
              className="cart-item-new"
            >

              <img
                src={
                  item.images?.[0] ||
                  item.image
                }
                alt={item.name}
              />

              <div className="cart-info">

                <h4>{item.name}</h4>

                <p className="price">
                  ₹{item.price}

                  <span>
                    ₹{item.price + 1200}
                  </span>
                </p>

                <div className="qty-box">

                  <button
                    onClick={() =>
                      decreaseQty(item.id)
                    }
                  >
                    -
                  </button>

                  <span>{item.qty}</span>

                  <button
                    onClick={() =>
                      increaseQty(item.id)
                    }
                  >
                    +
                  </button>

                  <span
                    className="delete"
                    onClick={() =>
                      removeFromCart(item.id)
                    }
                  >
                    🗑
                  </span>

                </div>

              </div>

              <div className="cart-price">
                ₹{item.price * item.qty}
              </div>

            </div>
          ))
        )}

        {/* RELATED PRODUCTS */}
        {cart.length > 0 && (
          <>
            <h3 className="suggest">
              YOU MAY ALSO LIKE...
            </h3>

            <div className="related">

              <h3 style={{ color: "white" }}>
                Related Products
              </h3>

              <div className="products-grid">

                {relatedProducts.length > 0 ? (
                  relatedProducts.map(
                    (item: any) => (
                      <div
                        key={item.id}
                        className="related-card"
                      >

                        <img
                          src={item.images?.[0]||item.image}
                          alt={item.name}
                        />

                        <h4>{item.name}</h4>

                        <p>
                          ₹{item.price}
                        </p>

                        <button
                          className="add-btn"
                          onClick={() =>
                            addToCart(item)
                          }
                        >
                          ADD TO CART
                        </button>

                      </div>
                    )
                  )
                ) : (
                  <p>
                    No related products
                    found
                  </p>
                )}

              </div>

            </div>
          </>
        )}
      </div>

      {/* RIGHT SIDE */}
      {cart.length > 0 && (
        <div className="cart-right">

          <h3>ORDER SUMMARY</h3>

          <p className="note">
            Tax included. Shipping
            calculated at checkout.
          </p>

          <div className="summary-row">
            <span>SUBTOTAL:</span>
            <span>₹{total}</span>
          </div>

          <div className="emi-box">
            or ₹{Math.floor(total / 3)}
            /month (3 months)

            <span className="emi-btn">
              BUY ON EMI
            </span>
          </div>

          {/* CHECKOUT */}
          <button
            className="checkout-btn"
            disabled={!auth.currentUser}
            onClick={async () => {

  if (!auth.currentUser) {
    navigate("/login", {
      state: {
        from: "/cart",
      },
    });

    return;
  }

  try {
    await handleCheckout(
      cart,
      total,
      clearCart
    );
  } catch (error) {
    console.error(error);
    alert("Checkout failed");
  }
}}
          >
            🔒 CHECKOUT
          </button>

        </div>
      )}

    </div>
  );
}