import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }: any) {
  const navigate = useNavigate();

  return (
    <div
      className="product-card-new"
      onClick={() => navigate(`/product/${product.id}`)}
    >
      {/* IMAGE */}
      <div className="product-img-box">
        <img src={product.images?.[0] || product.image} alt={product.name} />

        {/* BADGES */}
        <span className="badge blue">FREE SHIPPING</span>
        <span className="badge yellow">22% OFF</span>
      </div>

      {/* DETAILS */}
      <div className="product-info">
        <p className="brand">Legendary custom</p>

        <h3>{product.name}</h3>

        <div className="price">
          ₹{product.price}
          <span className="old">₹{product.price + 1000}</span>
        </div>

        <p className="emi">
          or ₹{Math.floor(product.price / 3)}/Month{" "}
          <span className="emi-btn">Buy on EMI &gt;</span>
        </p>

        <button
          className="add-btn"
          onClick={(e) => {
            e.stopPropagation(); // prevent navigation
            alert("Added to cart");
          }}
        >
          ADD TO CART
        </button>
      </div>
    </div>
  );
}