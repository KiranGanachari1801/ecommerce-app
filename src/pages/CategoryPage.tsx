import { useParams, useNavigate } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext"; // ✅ ADDED

export default function CategoryPage({ products = [], search = "" }: any) {
  const { category } = useParams();
  const navigate = useNavigate();

  const { addToCart } = useCart(); // ✅ ADDED

  // ✅ SAFE FILTER
const filtered = products.filter((p: any) =>
  p.category?.toLowerCase().includes(category?.toLowerCase()) &&
  p.name?.toLowerCase().includes((search || "").toLowerCase())
);


  console.log("Category:", category);
  console.log("Products:", products);
  console.log("Filtered:", filtered);

  return (
    <div style={{ padding: "20px" }}>

      <h1 style={{ marginBottom: "20px" }}>
        {category?.toUpperCase()} PRODUCTS
      </h1>

      <div className="products-grid">

        {filtered.length > 0 ? (
          filtered.map((p: any) => (
            <div
              key={p.id}
              onClick={() => navigate(`/product/${p.id}`)}
              style={{ cursor: "pointer", position: "relative" }}
            >
              <ProductCard product={p} />

              {/* ✅ ADD TO CART BUTTON (ADDED) */}
              <button
                onClick={(e) => {
                  e.stopPropagation(); // 🚫 prevents navigation
                  addToCart(p);
                }}
                style={{
                  position: "absolute",
                  bottom: "10px",
                  left: "10px",
                  right: "10px",
                  background: "black",
                  color: "white",
                  padding: "8px",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Add to Cart
              </button>

            </div>
          ))
        ) : (
          <h2>No products found</h2>
        )}

      </div>

    </div>
  );
}