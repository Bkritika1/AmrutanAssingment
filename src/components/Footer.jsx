// import React from "react";
// import "./Footer.css";

// export default function Footer(){
//   return (
//     <footer className="site-footer">
//       <div className="footer-inner page-container">
//         <div className="col">
//           <h4>Get in touch</h4>
//           <p>support@amrutam.global</p>
//           <p>+91 9713171999</p>
//         </div>

//         <div className="col">
//           <h4>Information</h4>
//           <ul>
//             <li>About Us</li>
//             <li>Terms & Conditions</li>
//             <li>Privacy Policy</li>
//           </ul>
//         </div>

//         <div className="col">
//           <h4>Subscribe</h4>
//           <div className="subscribe">
//             <input placeholder="Your Email Address" />
//             <button>Subscribe</button>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }


import React from "react";
import {
  Facebook,
  Instagram,
  Youtube,
  Twitter,
  Linkedin,
  Pin
} from "lucide-react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container">

        {/* COLUMN 1 */}
        <div className="footer-col">
          <h4 className="footer-heading">Get in touch</h4>

          <p className="footer-text">support@amrutam.global</p>

          <p className="footer-text">
            Amrutam Pharmaceuticals Pvt Ltd.,<br />
            chitragupt ganj, Nai Sadak, Lashkar,<br />
            Gwalior - 474001
          </p>

          <p className="footer-text">+91 9713171999</p>

          <div className="footer-icons">
            <Facebook className="icon" />
            <Instagram className="icon" />
            <Youtube className="icon" />
            <Twitter className="icon" />
            <Linkedin className="icon" />
            <Pin className="icon" />
          </div>
        </div>

        {/* COLUMN 2 */}
        <div className="footer-col">
          <h4 className="footer-heading">Information</h4>

          <ul className="footer-links">
            <li>About Us</li>
            <li>Terms and Conditions</li>
            <li>Privacy Policy</li>
            <li>Privacy Policy for Mobile Apps</li>
            <li>Shipping, return and cancellation Policy</li>
            <li>International Delivery</li>
            <li>For Businesses, Hotels, and Resorts</li>
          </ul>
        </div>

        {/* COLUMN 3 */}
        <div className="footer-col">
          <h4 className="footer-heading">
            Subscribe to our Newsletter and join <br />
            Amrutam Family today!
          </h4>

          <div className="subscribe-box">
            <input
              type="email"
              placeholder="Your Email Address"
              className="subscribe-input"
            />
            <button className="subscribe-btn">Subscribe</button>
          </div>
        </div>

      </div>
    </footer>
  );
}
