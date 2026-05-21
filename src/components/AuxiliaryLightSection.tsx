import { useNavigate } from "react-router-dom";
import products from "../data/products";

export default function AuxiliaryLightSection() {
  const navigate = useNavigate();

  // ✅ FIX: make it safe (lowercase compare)
  const lightProducts = products.filter(
    (p: any) => p.category?.toLowerCase() === "auxiliarylight"
  );

  return (
    <div className="air-section">

      {/* HEADER */}
      <div className="air-header">
        <h2 style={{ color: "white" }}>AUXILIARY LIGHT</h2>

        <span
          className="view-all"
          onClick={() => navigate("/category/auxiliarylight")}
       style={{ color: "white" }} >
          VIEW ALL
        </span>
      </div>

      {/* PRODUCTS */}
      <div className="air-grid">

        {lightProducts.slice(0, 4).map((item: any) => (
          <div
            key={item.id}
            className="air-card"
            onClick={() => navigate(`/product/${item.id}`)}
          >

            {/* 🔥 MULTIPLE BADGES */}
            <div className="badge-group">

              {item.discount && (
                <span className="badge yellow">
                  {item.discount}% OFF
                </span>
              )}

              {item.isNew && (
                <span className="badge green">NEW</span>
              )}

              {item.warranty && (
                <span className="badge blue">
                  {item.warranty}
                </span>
              )}

              {item.stock === "soldout" && (
                <span className="badge red">SOLD OUT</span>
              )}

            </div>

            <img src={item.image} alt={item.name} />

            <p className="brand">{item.brand}</p>

            <h4>{item.name}</h4>

            <p className="price">
              ₹{item.price}
              {item.oldPrice && <span>₹{item.oldPrice}</span>}
            </p>

            <p className="emi">
              or ₹{Math.floor(item.price / 3)}/Month
              <span className="emi-btn">Buy on EMI</span>
            </p>

            {/* STOCK */}
            {item.stock !== "soldout" && (
              <p className={`stock ${item.stock}`}>
                ● {item.stock}
              </p>
            )}

          </div>
        ))}

      </div>

    </div>
  );
}