import { useEffect, useState } from "react";

export default function Slider() {
  const images = [
    "https://hyperrider.in/wp-content/uploads/2024/08/Genuine-Bike-Accessories-Your-Rides-Best-Investment.png",
    "https://gaadify.com/wp-content/uploads/2022/01/motorcycle-touring-accessories-gaadify.jpg",
    "https://hyperrider.in/wp-content/uploads/2024/09/riding-gear-with-sambhov.jpg",
    "https://autoengina.com/cdn/shop/collections/ktm_2025_collection.jpg?v=1761025693",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJ3jAnTNZfOYY5O_3kstqGYv_5u4TJ3Iroiw&s",
  ];

  const [index, setIndex] = useState(0);

  // ✅ Auto slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="slider" style={{ position: "relative" }}>
      
      {/* Image */}
      <img src={images[index]} alt="banner" />

      {/* Left Button */}
      <button
        onClick={() =>
          setIndex(index === 0 ? images.length - 1 : index - 1)
        }
        style={{
          position: "absolute",
          top: "50%",
          left: "10px",
          background: "white",
          border: "none",
          padding: "5px 10px",
          cursor: "pointer",
        }}
      >
        ❮
      </button>

      {/* Right Button */}
      <button
        onClick={() =>
          setIndex((index + 1) % images.length)
        }
        style={{
          position: "absolute",
          top: "50%",
          right: "10px",
          background: "white",
          border: "none",
          padding: "5px 10px",
          cursor: "pointer",
        }}
      >
        ❯
      </button>

    </div>
  );
}