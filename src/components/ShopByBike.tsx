import { useNavigate } from "react-router-dom";
import { useRef } from "react";
import products from "../data/products";

export default function ShopByBike() {
  const navigate = useNavigate();
  const scrollRef = useRef<HTMLDivElement>(null);

  // ✅ filter bikes
  const bikeProducts = products.filter(
    (p: any) => p.category === "bike"
  );

  const scroll = (dir: string) => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft += dir === "left" ? -250 : 250;
    }
  };

  return (
    <div className="bike-section">

      <h2 style={{ color: "white" }}>SHOP BY BIKE</h2>

      <div className="bike-wrapper">

        <button className="scroll-btn left" onClick={() => scroll("left")}>
          ❮
        </button>

        <div className="bike-slider" ref={scrollRef}>
          {bikeProducts.map((item: any) => (
            <div
              key={item.id}
              className="bike-card"
             onClick={() => navigate(`/category/bike`)}
            >
              <img src={item.image} alt={item.brand} />
              <p>{item.brand}</p>
            </div>
          ))}
        </div>

        <button className="scroll-btn right" onClick={() => scroll("right")}>
          ❯
        </button>

      </div>

    </div>
  );
}