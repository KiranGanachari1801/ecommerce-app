import { useState } from "react";
import productsData from "../data/products";

export default function Admin() {
  const [products, setProducts] = useState<any[]>(productsData);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");

  const addProduct = () => {
    const newProduct = {
      id: Date.now().toString(),
      name,
      price: Number(price),
      category,
      image: "https://via.placeholder.com/150",
    };

    setProducts([...products, newProduct]);
  };

  const deleteProduct = (id: string) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Admin Panel (Local Data)</h2>

      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <input placeholder="Price" onChange={(e) => setPrice(e.target.value)} />
      <input placeholder="Category" onChange={(e) => setCategory(e.target.value)} />

      <button onClick={addProduct}>Add Product</button>

      {products.map((p) => (
        <div key={p.id}>
          {p.name} - ₹{p.price}
          <button onClick={() => deleteProduct(p.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}