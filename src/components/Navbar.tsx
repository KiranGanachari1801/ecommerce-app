import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { auth } from "../firebase/config";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/config";
import { FaUserCircle,FaShoppingCart, FaBoxOpen, FaHome } from "react-icons/fa";

import { MdAdminPanelSettings } from "react-icons/md";

export default function Navbar({ setSearch, products = [] }: any) {
  const navigate = useNavigate();
  const { cart } = useCart();
  const [userRole, setUserRole] = useState("");

  const [text, setText] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [category, setCategory] = useState("All");
  const [showCat, setShowCat] = useState(false);

  const categories = [
    "All",
    "Accessories",
    "Action Camera and Accessories",
    "Air Filter",
    "Auxiliary Lights",
  ];

  const safeText = text.toLowerCase().trim();

  // ✅ FILTER (FIXED CATEGORY MATCH)
  const filtered = (products || []).filter((p: any) => {
    const name = (p.name || "").toLowerCase();
    const cat = (p.category || "").toLowerCase();

    return (
      (safeText !== "" &&
        (name.includes(safeText) || cat.includes(safeText))) &&
      (category === "All" || cat === category.toLowerCase())
    );
  });

  // ✅ GROUP BY CATEGORY (ONLY FILTERED)
  const grouped: any = {};
  filtered.forEach((item: any) => {
    const cat = item.category || "Others";
    if (!grouped[cat]) grouped[cat] = [];
    grouped[cat].push(item);
  });

  // ✅ CLOSE DROPDOWN
  useEffect(() => {
    const close = () => {
      setShowDropdown(false);
      setShowCat(false);
    };
    window.addEventListener("click", close);
    return () => window.removeEventListener("click", close);
  }, []);

  useEffect(() => {
  const fetchRole = async () => {
    if (!auth.currentUser) {
      setUserRole("");
      return;
    }

    try {
      const snap = await getDoc(doc(db, "users", auth.currentUser.uid));
      if (snap.exists()) {
        setUserRole(snap.data().role);
      }
    } catch (err) {
      console.error(err);
    }
  };

  fetchRole();
}, [auth.currentUser]);
  return (
    <div className="navbar">

      {/* LOGO */}
      <div className="logo" onClick={() => navigate("/")}>
       Hrzpitstop
      </div>

      {/* SEARCH */}
      <div
        className="search-container"
        onClick={(e) => e.stopPropagation()}
      >

        {/* CATEGORY */}
        <div
          className="category-left"
          onClick={() => setShowCat(!showCat)}
        >
          {category} ▼
        </div>

        {/* INPUT */}
        <input
          className="search"
          placeholder="Search for products..."
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setShowDropdown(true);
          }}
        />

       

        {/* CLEAR */}
        <div className="search-icons">
          <span onClick={() => setText("")}>✖</span>
        </div>

        {/* CATEGORY DROPDOWN */}
        {showCat && (
          <div className="category-dropdown-left">
            {categories.map((c, i) => (
              <div
                key={i}
                className={category === c ? "active-cat" : ""}
                onClick={() => {
                  setCategory(c);
                  setShowCat(false);
                }}
              >
                {c}
              </div>
            ))}
          </div>
        )}

        {/* ✅ SEARCH OVERLAY ONLY WHEN TEXT EXISTS */}
        {showDropdown && safeText && (
          <div className="search-overlay">

            <div className="search-body">

              {/* LEFT FILTER */}
              <div className="left-filter">
                {categories.map((c, i) => (
                  <div
                    key={i}
                    className={category === c ? "active-cat" : ""}
                    onClick={() => setCategory(c)}
                  >
                    {c}
                  </div>
                ))}
              </div>

              {/* RIGHT RESULTS */}
              <div className="right-results">

                {/* ✅ GROUPED VIEW */}
                {category === "All" && Object.keys(grouped).length > 0 ? (
                  Object.keys(grouped).map((cat) => (
                    <div key={cat}>

                      <h3
                        className="group-title"
                        onClick={() => {
                          navigate(`/category/${cat.toLowerCase()}`);
                          setShowDropdown(false);
                          setText("");
                        }}
                      >
                        {cat}
                      </h3>

                      {grouped[cat].map((p: any) => (
                        <div
                          key={p.id}
                          className="search-row"
                          onClick={() => {
                            navigate(`/product/${p.id}`);
                            setShowDropdown(false);
                            setText("");
                          }}
                        >
                          <img src={p.images?.[0] || p.image} alt={p.name} />
                          <div>
                            <h4>{p.name}</h4>
                            <p>₹{p.price}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ))
                ) : filtered.length > 0 ? (

                  filtered.map((p: any) => (
                    <div
                      key={p.id}
                      className="search-row"
                      onClick={() => {
                        navigate(`/product/${p.id}`);
                        setShowDropdown(false);
                        setText("");
                      }}
                    >
                      <img src={p.image} alt={p.name} />
                      <div>
                        <h4>{p.name}</h4>
                        <p>₹{p.price}</p>
                      </div>
                    </div>
                  ))

                ) : (
                  <div className="not-found">❌ No results found</div>
                )}

              </div>

            </div>
          </div>
        )}
      </div>

      {/* NAV LINKS */}
      <div className="nav-links">

         <div className="nav-item" onClick={() => navigate("/")}>
   
    <span> <FaHome size={20} />Home</span>
  </div>
        {userRole === "admin" && (
  <div className="nav-item" onClick={() => navigate("/admin")}>
   
    <span> <MdAdminPanelSettings size={22} />Admin</span>
  </div>
)}
<div className="nav-item">
 

  <span
    onClick={() => {
      if (auth.currentUser) {
        navigate("/profile"); // logged in
      } else {
        navigate("/login"); // not logged in
      }
    }}
  > <FaUserCircle size={22} />
    Login
  </span>
</div>
<div className="nav-item" onClick={() => navigate("/orders")}>
   
    <span > <FaBoxOpen size={20} />Orders</span>
  </div>
        <div
          className="nav-item cart-box"
          
          onClick={() => navigate("/cart")}
          
        >
           <span>  <FaShoppingCart size={20} /> Cart </span>
          {cart.length > 0 && (
           <span className="cart-badge">{cart.length}</span>
          )}
        </div>

      </div>

    </div>
  );
}