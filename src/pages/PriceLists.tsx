import { Download, FileText, Eye } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './PriceLists.css';

const pricelists = [
  {
    id: 'banners',
    title: 'Banners & Large Format',
    desc: 'Full pricing for all banner sizes, substrates, finishing options and quantities.',
    file: '/assets/pricelists/banners-pricelist.pdf',
    icon: '📋',
    pages: 2,
  },
  {
    id: 'vehicle',
    title: 'Vehicle Branding',
    desc: 'Pricing for full wraps, partial wraps, cut vinyl and fleet packages.',
    file: '/assets/pricelists/vehicle-branding-pricelist.pdf',
    icon: '🚗',
    pages: 3,
  },
  {
    id: 'gazebos',
    title: 'Gazebos & Event Tents',
    desc: 'Branded gazebo and event tent pricing with size and options breakdown.',
    file: '/assets/pricelists/gazebos-pricelist.pdf',
    icon: '⛺',
    pages: 1,
  },
  {
    id: 'stickers',
    title: 'Stickers & Labels',
    desc: 'Volume pricing for cut, printed, clear and die-cut stickers and labels.',
    file: '/assets/pricelists/stickers-pricelist.pdf',
    icon: '🏷️',
    pages: 2,
  },
  {
    id: 'signage',
    title: 'Boards & Signage',
    desc: 'Corflute, foamboard, aluminium and PVC board pricing per size and quantity.',
    file: '/assets/pricelists/signage-pricelist.pdf',
    icon: '🪧',
    pages: 2,
  },
  {
    id: 'clothing',
    title: 'Branded Clothing & Merch',
    desc: 'T-shirts, caps, workwear and promotional items with print and embroidery options.',
    file: '/assets/pricelists/clothing-pricelist.pdf',
    icon: '👕',
    pages: 4,
  },
];

export default function PriceLists() {
  useScrollReveal([
    { selector: '.page-hero-content', preset: 'fadeUp',   delay: 0.2, duration: 0.8 },
    { selector: '.pl-intro',          preset: 'fadeUp',   duration: 0.7, start: 'top 85%' },
    { selector: '.pricelist-card',    preset: 'scaleUp',  stagger: 0.1, start: 'top 82%' },
    { selector: '.note-box',          preset: 'fadeUp',   duration: 0.7, start: 'top 88%' },
  ]);

  return (
    <div className="pricelists-page">
      <div className="page-hero">
        <div className="page-hero-overlay" />
        <div className="page-hero-content">
          <p className="section-eyebrow">Pricing</p>
          <h1 className="section-title">PRICE <span>LISTS</span></h1>
          <div className="red-line" />
          <p>Download our latest price lists for all products and services.</p>
        </div>
      </div>

      <div className="pricelists-container">
        <p className="pl-intro">
          All prices are subject to change. For custom quantities, finishes or large orders —
          <a href="/contact"> request a personalised quote</a>.
        </p>

        <div className="pricelists-grid">
          {pricelists.map(pl => (
            <div className="pricelist-card" key={pl.id}>
              <div className="pl-header">
                <span className="pl-icon">{pl.icon}</span>
                <div className="pl-meta">
                  <span className="pl-pages">{pl.pages} page{pl.pages > 1 ? 's' : ''}</span>
                  <span className="pl-type">PDF</span>
                </div>
              </div>
              <h3>{pl.title}</h3>
              <p>{pl.desc}</p>
              <div className="pl-actions">
                <a href={pl.file} download className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                  <Download size={16}/> Download
                </a>
                <a href={pl.file} target="_blank" rel="noreferrer" className="pl-view" title="Preview">
                  <Eye size={18}/>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="note-box">
          <FileText size={22}/>
          <div>
            <h4>Prices subject to change</h4>
            <p>All price lists are updated regularly. For custom quotes or large orders, please <a href="/contact">contact us directly</a> for the most accurate pricing.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
