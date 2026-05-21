export default function ProductRow({ title, products }: any) {
  return (
    <div className="row-container">
      <h2 className="row-title">{title}</h2>

      <div className="row-products">
        {products.map((p: any) => (
          <div key={p.id} className="row-card">
            <img src={p.image} alt={p.name} />
            <p>{p.name}</p>
            <h4>₹{p.price}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}