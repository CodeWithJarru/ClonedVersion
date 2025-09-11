import { FaFacebookF, FaTwitter, FaPinterestP, FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from 'react-icons/fa';

export default function ChooseUs() {
  return (
    <footer className="footer">
      <div className="container">
        {/* Logo and About */}
        <div className="column">
          <div className="logo">
            <span className="logoIcon"></span>
            <span className="logoText">HomeGuard</span>
            <span className="tagline">Roofing Services</span>
          </div>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.</p>
          <div className="socialIcons">
            <FaFacebookF />
            <FaTwitter />
            <FaPinterestP />
          </div>
        </div>

        {/* Quick Links */}
        <div className="column">
          <h3>Quick Links</h3>
          <ul>
            <li>About Us</li>
            <li>Services</li>
            <li>Projects</li>
            <li>Pricing Plan</li>
            <li>Blog</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="column">
          <h3>Get in Touch</h3>
          <ul className="contactList">
            <li>
              <FaMapMarkerAlt /> 
              <span>99 Roving St., Big City, PKU</span>
            </li>
            <li>
              <FaEnvelope /> 
              <span>hello@diataproofing.com</span>
            </li>
            <li>
              <FaPhoneAlt /> 
              <span>+839-736-9837</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="column">
          <h3>Newsletter</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla mauris mi, efficitur vel nibh pulvina.</p>
        </div>
      </div>

      <div className="bottomBar">
        <p>Copyright 2024 © All Right Reserved Design by Hustle Contractor Agency</p>
      </div>
    </footer>
  );
}
