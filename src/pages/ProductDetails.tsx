import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext";

export default function ProductDetails({ products }: any) {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { cart } = useCart();
  const navigate = useNavigate();

  const product = products.find((p: any) => p.id === id);

  const [imgIndex, setImgIndex] = useState(0);

  if (!product) return <h2>Product not found</h2>;

  // ✅ FIXED: Use multiple images if available, else fallback
  const images = product.images && product.images.length > 0
    ? product.images
    : [product.image];

  const relatedProducts = products
    ?.filter((p: any) =>
      !cart.some((c: any) => c.id === p.id)
    )
    .slice(0, 2);

  return (
    <div className="product-page">

      {/* LEFT IMAGE */}
      <div className="product-left">
        <img src={images[imgIndex]} alt={product.name} />

        {/* ✅ THUMBNAILS */}
        <div className="thumbs">
          {images.map((img: string, i: number) => (
            <img
              key={i}
              src={img}
              onClick={() => setImgIndex(i)}
              className={imgIndex === i ? "active" : ""}
            />
          ))}
        </div>
      </div>

      {/* RIGHT DETAILS */}
      <div className="product-right">

        <p className="brand">Legendary custom</p>

        <h2 className="title" style={{color:"white"}}>{product.name}</h2>

        <div className="price-box">
          <span className="price">₹{product.price}</span>
          <span className="old">₹{product.price + 1200}</span>
        </div>

        <div className="emi-box">
          or ₹{Math.floor(product.price / 3)}/Month (3 Months)
          <span className="emi-btn">Buy on EMI</span>
        </div>

        <div className="btn-group">
          <button className="buy-btn" onClick={() => addToCart(product)}>
            ADD TO CART
          </button>

          <button
            className="buy-btn"
            onClick={() => {
              addToCart(product);
              alert("Proceeding to checkout...");
            }}
          >
            BUY NOW
          </button>
        </div>

        <div className="alert">
          Due to high demand, delivery may be delayed.
        </div>

        <div className="accordion">
          <details>
            <summary>Description</summary>
            <p>High quality bike accessory built for durability.</p>
          </details>

          <details>
            <summary>Specifications</summary>
            <p>Material: Steel | Fit: Universal</p>
          </details>

          <details>
            <summary>Features</summary>
            <p>Shock resistant, weather proof, easy install</p>
          </details>
        </div>

      </div>

      {/* RELATED PRODUCTS */}
      <div className="related">
        <h3>Related Products</h3>

        <div className="products-grid">
          {relatedProducts.length > 0 ? (
            relatedProducts.map((item: any) => (
              <div
  key={item.id}
  className="related-card"
  onClick={() => navigate(`/product/${item.id}`)}
  style={{ cursor: "pointer" }}
>
  <img src={item.images?.[0] || item.image} alt={item.name} />

  <h4>{item.name}</h4>
  <p>₹{item.price}</p>

  {/* ✅ Prevent button click from triggering navigation */}
  <button
    className="add-btn"
    onClick={(e) => {
      e.stopPropagation();
      addToCart(item);
    }}
  >
    ADD TO CART
  </button>
</div>
            ))
          ) : (
            <p>No related products found</p>
          )}
        </div>
      </div>

    </div>
  );
}