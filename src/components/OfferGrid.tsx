import { useNavigate } from "react-router-dom";

export default function OfferGrid() {
  const navigate = useNavigate();

  const items = [
    { title: "Metal Products", off: "40%" },
    { title: "Top Box", off: "46%" },
    { title: "Jerry Can", off: "41%" },
    { title: "Communication", off: "35%" },
    { title: "Foglight", off: "80%" },
    { title: "Mirror", off: "60%" },
  ];

  return (
    <div className="offer-grid">
      {items.map((item, i) => (
        <div
          key={i}
          className="offer-card yellow"
          onClick={() =>
            navigate(`/category/${item.title.toLowerCase()}`)
          }
        >
          <div className="offer-badge">UPTO {item.off} OFF</div>
          <h2>{item.title}</h2>
        </div>
      ))}
    </div>
  );
}