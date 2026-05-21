import { useNavigate } from "react-router-dom";
import products from "../data/products";
import { useState } from "react";

export default function BikeHotspots() {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState<any>(null);

  // 🔥 MAP BIKE PARTS TO PRODUCTS
  const parts = [
    { id: "2", top: "12%", left: "48%" }, // helmet
    { id: "102", top: "35%", left: "60%" }, // handle
    { id: "103", top: "55%", left: "50%" }, // engine
    { id: "104", top: "72%", left: "65%" }, // exhaust
    { id: "105", top: "72%", left: "20%" }, // tyre
  ];

  return (
    <div className="bike-container">

      {/* IMAGE */}
      <div className="zoom-box">
        <img
          src="https://img.freepik.com/free-psd/motorcycle-social-media-instagram-post_505751-7112.jpg?semt=ais_hybrid&w=740&q=80"
          alt="bike"
          className="bike-img"
        />

        {/* HOTSPOTS */}
        {parts.map((p, i) => {
          const product = products.find((x: any) => x.id === p.id);

          return (
            <div
              key={i}
              className="hotspot-dot"
              style={{ top: p.top, left: p.left }}
              onMouseEnter={() => setHovered(product)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => navigate(`/product/${p.id}`)}
            />
          );
        })}

        {/* TOOLTIP */}
        {hovered && (
          <div className="tooltip">
            <h4>{hovered.name}</h4>
            <p>₹{hovered.price}</p>
          </div>
        )}
      </div>

    </div>
  );
}