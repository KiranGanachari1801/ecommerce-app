import { color } from "framer-motion";
import { useNavigate } from "react-router-dom";


export default function RidingGears() {
  const navigate = useNavigate();

  return (
    <div className="riding-section">
      <h2 style={{ color: "white" }}>RIDING GEARS</h2>

      {/* CENTER WRAPPER */}
      <div className="riding-wrapper">

        <div className="riding-grid">

          {/* BIG CARD */}
          <div
            className="riding-big"
            onClick={() => navigate("/category/jacket")}
          >
            <img src="https://m.media-amazon.com/images/I/71ctXyRf+kL.jpg" alt="jacket" />
            <p>RIDING JACKET</p>
          </div>

          {/* RIGHT GRID */}
          <div className="riding-small-grid">

            <div
              className="small-card"
              onClick={() => navigate("/category/gloves")}
            >
              <img src="/images/gloves.png" alt="gloves" />
              <p>RIDING GLOVES</p>
            </div>

            <div
              className="small-card"
              onClick={() => navigate("/category/pants")}
            >
              <img src="/images/pants.png" alt="pants" />
              <p>RIDING PANTS</p>
            </div>

            <div
              className="small-card"
              onClick={() => navigate("/category/boots")}
            >
              <img src="/images/boots.png" alt="boots" />
              <p>RIDING BOOT</p>
            </div>

            <div
              className="small-card"
              onClick={() => navigate("/category/kneeguard")}
            >
              <img
                src="https://bikesterglobal.com/cdn/shop/files/Rynox-Bastion-Bionic-Knee-Guards-Black-Red-8.png?v=1751965969&width=533"
                alt="knee"
              />
              <p>KNEE GUARD</p>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}