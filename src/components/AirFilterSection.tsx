import { useNavigate } from "react-router-dom";
import products from "../data/products";

export default function AirFilterSection() {
  const navigate = useNavigate();

  // 👉 filter only air filter products
  const airProducts = products.filter(
    (p: any) => p.category === "airfilter"
  );

  return (
    <div className="air-section">

      {/* HEADER */}
      <div className="air-header">
        <h2 style={{ color: "white" }}>AIR FILTER</h2>

        <span
          className="view-all"
          onClick={() => navigate("/category/airfilter")}
          style={{ color: "white" }}
        >
          VIEW ALL
        </span>
      </div>

      {/* PRODUCTS */}
      <div className="air-grid">

        {airProducts.slice(0, 4).map((item: any) => (
          <div
            key={item.id}
            className="air-card"
            onClick={() => navigate(`/product/${item.id}`)}
          >

            {/* BADGE */}
            {item.discount && (
              <span className="badge">{item.discount}% OFF</span>
            )}

            <img src={item.image} alt={item.name} />

            <p className="brand">{item.brand}</p>

            <h4>{item.name}</h4>

            <p className="price">
              ₹{item.price}
              <span>₹{item.oldPrice}</span>
            </p>

            <p className="emi">
              or ₹{Math.floor(item.price / 3)}/Month
              <span className="emi-btn">Buy on EMI</span>
            </p>

            {/* STOCK */}
            <p className={`stock ${item.stock}`}>
              ● {item.stock}
            </p>

          </div>
        ))}

      </div>

    </div>
  );
}