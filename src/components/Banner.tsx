import { useNavigate } from "react-router-dom";
export default function Banner() {
     const navigate = useNavigate();
  return (
    <div className="big-banner">
      <img
  src="https://img.freepik.com/free-psd/motorcycle-social-media-instagram-post_505751-7112.jpg?semt=ais_hybrid&w=740&q=80"
  alt="banner"
  style={{ cursor: "pointer" }}
  onClick={() => navigate("/category/offer")}  // ✅ redirect
/>
    </div>
  );
}