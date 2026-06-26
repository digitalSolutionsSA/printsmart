import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const links = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/pricelists', label: 'Price Lists' },
  { to: '/promotions', label: 'Promotions' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <NavLink to="/" className="nav-logo">
        <img
          src="/assets/images/logo.png"
          alt="PrintSmart"
          onError={e => { (e.currentTarget as HTMLImageElement).src = '/assets/images/logo-fallback.svg'; }}
        />
      </NavLink>

      <ul className={`nav-links ${open ? 'open' : ''}`}>
        {links.map(l => (
          <li key={l.to}>
            <NavLink
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) => isActive ? 'active' : ''}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </NavLink>
          </li>
        ))}
        <li>
          <NavLink to="/contact" className="nav-cta" onClick={() => setOpen(false)}>
            Get A Quote
          </NavLink>
        </li>
      </ul>

      <button className="nav-burger" onClick={() => setOpen(o => !o)}>
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>
    </nav>
  );
}
