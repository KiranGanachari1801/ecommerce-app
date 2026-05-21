import '@fortawesome/fontawesome-free/css/all.min.css';
export default function Footer() {
  return (
    <div className="footer">

      <div className="footer-container">

        {/* COLUMN 1 */}
        <div className="footer-col">
          <h3>Connect us</h3>

          <h4>Everbravo private limited</h4>

          <p>
            Ever Bravo Private Limited,13/412/c, Near Kokkulangara Bhagavathy Temple,
            M.G Kavu P.O, 680581 Kozhikunnu, Kerala, India
          </p>

          <p>Email: info@bandidospitstop.com</p>
          <p>Contact: +918891020202</p>
          <p><b>For online orders:</b> +7591960202</p>

         <button
  className="footer-btn"
  onClick={() => {
    const phone = "917676391679"; // 👉 your number (country code + number)
    const message = "Hi, I want to know more about your products";

    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  }}
>
  MESSAGE US
</button>

          {/* SOCIAL ICONS */}
         <div className="socials">
  <a href="https://www.facebook.com/login/?next=https%3A%2F%2Fwww.facebook.com%2F" target="_blank" rel="noopener noreferrer">
    <i className="fab fa-facebook-f"></i>
  </a>

  <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer">
    <i className="fab fa-youtube"></i>
  </a>

  <a href="https://www.instagram.com/?hl=en" target="_blank" rel="noopener noreferrer">
    <i className="fab fa-instagram"></i>
  </a>
</div>
        </div>

        {/* COLUMN 2 */}
        <div className="footer-col">
          <h3>About Hrzpitstop</h3>
          <p>Photos</p>
          <p>Video</p>
          <p>Site Map</p>
          <p>Contact Us</p>
          <p>Brands</p>
          <p>Careers</p>
        </div>

        {/* COLUMN 3 */}
        <div className="footer-col">
          <h3>Delivery & returns</h3>
          <p>Privacy Policy</p>
          <p>Terms & Conditions</p>
          <p>Returns policy & Refunds policy</p>
          <p>Cancellation Policy</p>
          <p>Shipping Policy</p>
        </div>
      </div>

      {/* BOTTOM LINE */}
      <div className="footer-bottom"></div>

    </div>
  );
}