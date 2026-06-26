import { useEffect, useRef, useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import * as THREE from 'three';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Contact.css';

const services = [
  'Large Format Printing', 'Vehicle Branding', 'Gazebos & Tents',
  'Stickers & Labels', 'Boards & Signage', 'Branded Clothing', 'Other',
];

export default function Contact() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' });

  useScrollReveal([
    { selector: '.page-hero-content', preset: 'fadeUp',    delay: 0.2, duration: 0.8 },
    { selector: '.contact-info',      preset: 'fadeLeft',  duration: 0.8, start: 'top 80%' },
    { selector: '.contact-form-wrap', preset: 'fadeRight', duration: 0.8, start: 'top 80%' },
    { selector: '.info-item',         preset: 'fadeLeft',  stagger: 0.12, start: 'top 82%' },
    { selector: '.map-placeholder',   preset: 'scaleUp',   duration: 0.7, start: 'top 88%' },
  ]);

  useEffect(() => {
    const mount = canvasRef.current;
    if (!mount) return;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.z = 4;

    const geo = new THREE.BufferGeometry();
    const count = 800;
    const pos = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 14;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4;
      const r = Math.random() > 0.5;
      colors[i * 3]     = r ? 0.8 : 1;
      colors[i * 3 + 1] = r ? 0   : 1;
      colors[i * 3 + 2] = r ? 0   : 1;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    scene.add(new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.035, vertexColors: true, transparent: true, opacity: 0.5 })));

    let raf = 0, t = 0;
    const animate = () => {
      t += 0.004;
      scene.rotation.y = t * 0.08;
      scene.rotation.x = Math.sin(t * 0.3) * 0.05;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    return () => { cancelAnimationFrame(raf); renderer.dispose(); if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement); };
  }, []);

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div className="contact-page">
      <div className="page-hero contact-page-hero">
        <div ref={canvasRef} className="contact-canvas" />
        <div className="page-hero-overlay" />
        <div className="page-hero-content">
          <p className="section-eyebrow">Get In Touch</p>
          <h1 className="section-title">CONTACT <span>US</span></h1>
          <div className="red-line" />
          <p>Ready to start your next project? Let's talk.</p>
        </div>
      </div>

      <div className="contact-container">
        <div className="contact-grid">
          <div className="contact-info">
            <h2 className="section-title">LET'S <span>TALK</span></h2>
            <div className="red-line" />
            <div className="info-items">
              <div className="info-item">
                <div className="info-icon"><MapPin size={20}/></div>
                <div><h4>Visit Us</h4><p>Vereeniging, Gauteng<br/>South Africa</p></div>
              </div>
              <div className="info-item">
                <div className="info-icon"><Phone size={20}/></div>
                <div><h4>Call Us</h4><p><a href="tel:+27000000000">+27 (0) 00 000 0000</a></p></div>
              </div>
              <div className="info-item">
                <div className="info-icon"><Mail size={20}/></div>
                <div><h4>Email Us</h4><p><a href="mailto:info@printsmart.co.za">info@printsmart.co.za</a></p></div>
              </div>
              <div className="info-item">
                <div className="info-icon"><Clock size={20}/></div>
                <div><h4>Business Hours</h4><p>Mon–Fri: 08:00 – 17:00<br/>Sat: 08:00 – 13:00</p></div>
              </div>
            </div>
            <div className="map-placeholder">
              <MapPin size={32}/>
              <p>Vereeniging, Gauteng</p>
              <span>Map coming soon</span>
            </div>
          </div>

          <div className="contact-form-wrap">
            {sent ? (
              <div className="form-success">
                <CheckCircle size={48}/>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
                <button className="btn-primary" onClick={() => setSent(false)}>Send Another</button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={e => { e.preventDefault(); setSent(true); }}>
                <h3>Get A Free Quote</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label>Your Name *</label>
                    <input required type="text" placeholder="John Smith" value={form.name} onChange={e => set('name', e.target.value)}/>
                  </div>
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input required type="email" placeholder="john@company.co.za" value={form.email} onChange={e => set('email', e.target.value)}/>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input type="tel" placeholder="+27 82 000 0000" value={form.phone} onChange={e => set('phone', e.target.value)}/>
                  </div>
                  <div className="form-group">
                    <label>Service Required</label>
                    <select value={form.service} onChange={e => set('service', e.target.value)}>
                      <option value="">Select a service…</option>
                      {services.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label>Message *</label>
                  <textarea required rows={5} placeholder="Tell us about your project, size, quantity, deadline…" value={form.message} onChange={e => set('message', e.target.value)}/>
                </div>
                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  <Send size={16}/> Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
