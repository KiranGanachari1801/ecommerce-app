import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import products from "../data/products";

export default function CategoryBar({ setSearch }: any) {
  const [active, setActive] = useState("");
  const menuRef = useRef<any>(null);
  const navigate = useNavigate(); // ✅ ADDED

  
  const data: any = {
    "Shop by Bike": [
      {
        title: "Royal Enfield",
        items: ["Classic 350", "Meteor 350", "Himalayan", "Interceptor"],
      },
      {
        title: "Yamaha",
        items: ["R15", "MT 15", "FZ", "R3"],
      },
    ],

    "Riding Gears": [
      {
        title: "Helmets",
        items: ["Full Face", "Half Face", "Off Road"],
      },
    ],

    "Helmets & Accessories": [
      {
        title: "Accessories",
        items: ["Visor", "Gloves", "Locks"],
      },
    ],
  };

  const categories = Object.keys(data);

  // ✅ CLOSE ON OUTSIDE CLICK
  useEffect(() => {
    const handleClick = (e: any) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setActive("");
      }
    };

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="bike-bar" ref={menuRef}>
      {categories.map((c) => (
        <div key={c} className="bike-item">

          {/* TOP CATEGORY */}
          <div onClick={() => setActive(active === c ? "" : c)}>
            {c} ▼
          </div>

          {/* DROPDOWN */}
          {active === c && (
            <div className="mega-menu">
              {data[c].map((section: any, i: number) => (
                <div key={i} className="menu-column">

                  {/* 🔥 CATEGORY TITLE CLICK */}
                  <h4
                    onClick={() => {
                      navigate(`/category/${section.title.toLowerCase()}`);
                      setSearch(""); // reset search
                      setActive("");
                    }}
                    style={{ cursor: "pointer" }}
                  >
                    {section.title}
                  </h4>

                  {/* 🔥 ITEMS CLICK */}
                 {section.items.map((item: string, j: number) => (
  <p
    key={j}
    onClick={() => {
      // ✅ find matching product
      const product = products.find(
        (p: any) =>
          p.name?.toLowerCase().includes(item.toLowerCase())
      );

      if (product) {
        navigate(`/product/${product.id}`); // ✅ go to product page
      } else {
        // fallback if not found
        navigate(`/category/${section.title.toLowerCase()}`);
        setSearch(item.toLowerCase());
      }

      setActive("");
    }}
    style={{ cursor: "pointer" }}
  >
    {item}
  </p>
))}

                </div>
              ))}
            </div>
          )}

        </div>
      ))}
    </div>
  );
}