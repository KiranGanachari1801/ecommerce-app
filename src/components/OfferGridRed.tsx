import { useNavigate } from "react-router-dom";

export default function OfferGridRed() {
  const navigate = useNavigate();

  const items = [
    { title: "Jackets", off: "70%" },
    { title: "Accessories", off: "85%" },
    { title: "Protection", off: "40%" },
    { title: "Paddock", off: "59%" },
    { title: "Lights", off: "40%" },
    { title: "Combo", off: "67%" },
  ];

  return (
    <div className="offer-grid">
      {items.map((item, i) => (
        <div
          key={i}
          className="offer-card red"
          onClick={() =>
            navigate(`/category/${item.title.toLowerCase()}`)
          }
        >
          <div className="offer-badge blue">UPTO {item.off} OFF</div>
          <h2>{item.title}</h2>
        </div>
      ))}
    </div>
  );
}