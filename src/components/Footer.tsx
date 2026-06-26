import { NavLink } from 'react-router-dom';
import { MapPin, Phone, Mail, Globe, Share2 } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <img
            src="/assets/images/logo.png"
            alt="PrintSmart"
            onError={e => { (e.currentTarget as HTMLImageElement).src = '/assets/images/logo-fallback.svg'; }}
          />
          <p>Vaal Triangle's premier large-format printing specialists. Quality you can see, service you can trust.</p>
          <div className="footer-socials">
            <a href="https://www.facebook.com/PrintSmartVaal" target="_blank" rel="noreferrer"><Globe size={20}/></a>
            <a href="#" target="_blank" rel="noreferrer"><Share2 size={20}/></a>
          </div>
        </div>

        <div className="footer-nav">
          <h4>Quick Links</h4>
          <ul>
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/services">Services</NavLink></li>
            <li><NavLink to="/pricelists">Price Lists</NavLink></li>
            <li><NavLink to="/promotions">Promotions</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Contact Us</h4>
          <ul>
            <li><MapPin size={16}/> Vereeniging, Gauteng, South Africa</li>
            <li><Phone size={16}/> <a href="tel:+27000000000">+27 (0) 00 000 0000</a></li>
            <li><Mail size={16}/> <a href="mailto:info@printsmart.co.za">info@printsmart.co.za</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} PrintSmart Vaal. All rights reserved.</p>
        <p>Designed by <a href="https://digitalsolutionssa.co.za" target="_blank" rel="noreferrer">Digital Solutions SA</a></p>
      </div>
    </footer>
  );
}
