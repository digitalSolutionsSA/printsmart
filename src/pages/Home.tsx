import { useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowRight, Zap, Award, Clock, Truck } from 'lucide-react';
import HeroCanvas from '../components/HeroCanvas';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Home.css';

const stats = [
  { value: '10+', label: 'Years Experience' },
  { value: '5000+', label: 'Projects Completed' },
  { value: '24h', label: 'Turnaround' },
  { value: '100%', label: 'Satisfaction' },
];

const services = [
  { icon: '🖨️', title: 'Large Format Printing', desc: 'Banners, posters, and signage at any scale.' },
  { icon: '🚗', title: 'Vehicle Branding', desc: 'Full wraps, partial wraps, and decals.' },
  { icon: '⛺', title: 'Gazebos & Tents', desc: 'Branded gazebos for events and exhibitions.' },
  { icon: '🏷️', title: 'Stickers & Labels', desc: 'Cut stickers, vinyl labels, product stickers.' },
  { icon: '🪧', title: 'Boards & Signs', desc: 'Corflute, foamboard, aluminium, and more.' },
  { icon: '👕', title: 'Branded Clothing', desc: 'Workwear, t-shirts, caps and corporate gifts.' },
];

const whyUs = [
  { icon: <Zap size={28}/>, title: 'Fast Turnaround', desc: 'Same-day & next-day options available.' },
  { icon: <Award size={28}/>, title: 'Premium Quality', desc: 'Industry-grade inks, materials, and finishes.' },
  { icon: <Clock size={28}/>, title: 'Always On Time', desc: 'We respect your deadlines. Every time.' },
  { icon: <Truck size={28}/>, title: 'Delivery Available', desc: 'We deliver across the Vaal Triangle.' },
];

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);

  useScrollReveal([
    { selector: '.hero-badge',     preset: 'fadeDown',  delay: 0.3, duration: 0.6 },
    { selector: '.hero-title',     preset: 'clipUp',    delay: 0.5, duration: 0.9 },
    { selector: '.hero-sub',       preset: 'fadeUp',    delay: 0.8, duration: 0.7 },
    { selector: '.hero-actions',   preset: 'fadeUp',    delay: 1.1, duration: 0.6 },
    { selector: '.stat-item',      preset: 'scaleUp',   stagger: 0.12, start: 'top 88%' },
    { selector: '.section-eyebrow.srv', preset: 'fadeLeft',  duration: 0.6, start: 'top 85%' },
    { selector: '.section-title.srv',   preset: 'clipLeft',  duration: 0.8, start: 'top 85%' },
    { selector: '.service-card',   preset: 'fadeUp',    stagger: 0.1, start: 'top 82%' },
    { selector: '.section-cta',    preset: 'fadeIn',    duration: 0.6, start: 'top 90%' },
    { selector: '.section-eyebrow.why', preset: 'fadeLeft', duration: 0.6, start: 'top 85%' },
    { selector: '.section-title.why',   preset: 'clipLeft', duration: 0.8, start: 'top 85%' },
    { selector: '.why-card',       preset: 'fadeLeft',  stagger: 0.15, start: 'top 82%' },
    { selector: '.cta-section',    preset: 'scaleUp',   duration: 0.8, start: 'top 85%' },
  ]);

  return (
    <div className="home">
      {/* HERO */}
      <section className="hero" ref={heroRef}>
        <HeroCanvas />
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot" />
            Vaal Triangle's #1 Print Specialists
          </div>
          <h1 className="hero-title">
            PRINT<span>SMART</span><br />
            <span className="hero-title-sub">PRINT BOLD</span>
          </h1>
          <p className="hero-sub">
            Large-format printing, vehicle branding, gazebos, signage & more.<br />
            Built for businesses that refuse to go unnoticed.
          </p>
          <div className="hero-actions">
            <NavLink to="/services" className="btn-primary">
              Our Services <ArrowRight size={18}/>
            </NavLink>
            <NavLink to="/contact" className="btn-outline">
              Get A Quote
            </NavLink>
          </div>
        </div>
        <div className="hero-scroll">
          <span>Scroll</span>
          <div className="scroll-line" />
        </div>
      </section>

      {/* STATS */}
      <section className="stats-section">
        <div className="stats-row">
          {stats.map(s => (
            <div className="stat-item" key={s.label}>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="section services-section">
        <div className="container">
          <div className="section-header">
            <p className="section-eyebrow srv">What We Do</p>
            <h2 className="section-title srv">OUR <span>SERVICES</span></h2>
            <div className="red-line" />
          </div>
          <div className="services-grid">
            {services.map(s => (
              <div className="service-card" key={s.title}>
                <div className="service-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <NavLink to="/services" className="service-link">
                  Learn More <ArrowRight size={14}/>
                </NavLink>
              </div>
            ))}
          </div>
          <div className="section-cta">
            <NavLink to="/services" className="btn-outline">View All Services</NavLink>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="section why-section">
        <div className="container">
          <div className="section-header">
            <p className="section-eyebrow why">Why PrintSmart</p>
            <h2 className="section-title why">THE <span>SMART</span> CHOICE</h2>
            <div className="red-line" />
          </div>
          <div className="why-grid">
            {whyUs.map(w => (
              <div className="why-card" key={w.title}>
                <div className="why-icon">{w.icon}</div>
                <div>
                  <h3>{w.title}</h3>
                  <p>{w.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="cta-section">
        <div className="cta-bg" />
        <div className="cta-content">
          <h2 className="section-title">READY TO <span>PRINT SMART</span>?</h2>
          <p>Contact us today for a free quote on any of our products or services.</p>
          <NavLink to="/contact" className="btn-primary">
            Contact Us Now <ArrowRight size={18}/>
          </NavLink>
        </div>
      </section>
    </div>
  );
}
