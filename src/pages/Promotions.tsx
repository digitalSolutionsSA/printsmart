import { useRef, useState } from 'react';
import { Upload, X, Image as ImageIcon, CheckCircle } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Promotions.css';

interface PromoImage {
  id: string;
  url: string;
  name: string;
  caption: string;
}

const placeholderPromos: PromoImage[] = [
  { id: '1', url: '', name: 'Summer Special', caption: '30% OFF all banners this December!' },
  { id: '2', url: '', name: 'Vehicle Wrap Deal', caption: 'Full wrap + free design. Limited time.' },
  { id: '3', url: '', name: 'Gazebo Bundle', caption: '3x3 Gazebo + 2 flags. Ask for pricing.' },
];

export default function Promotions() {
  const [promos, setPromos] = useState<PromoImage[]>(placeholderPromos);
  const [dragOver, setDragOver] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const [caption, setCaption] = useState('');
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useScrollReveal([
    { selector: '.page-hero-content', preset: 'fadeUp',   delay: 0.2, duration: 0.8 },
    { selector: '.promos-intro',       preset: 'fadeUp',   duration: 0.7, start: 'top 85%' },
    { selector: '.promo-card',         preset: 'scaleUp',  stagger: 0.12, start: 'top 82%' },
    { selector: '.upload-section .section-header', preset: 'fadeUp', duration: 0.7, start: 'top 85%' },
    { selector: '.upload-zone',        preset: 'fadeUp',   duration: 0.7, start: 'top 88%' },
  ]);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    setPreview(URL.createObjectURL(file));
    setFileName(file.name);
    setUploaded(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleSubmit = () => {
    if (!preview) return;
    setPromos(p => [
      { id: Date.now().toString(), url: preview, name: fileName, caption: caption || 'New Promotion' },
      ...p,
    ]);
    setPreview(null);
    setCaption('');
    setFileName('');
    setUploaded(true);
    setTimeout(() => setUploaded(false), 4000);
  };

  return (
    <div className="promotions-page">
      <div className="page-hero">
        <div className="page-hero-overlay" />
        <div className="page-hero-content">
          <p className="section-eyebrow">Deals & Specials</p>
          <h1 className="section-title">CURRENT <span>PROMOTIONS</span></h1>
          <div className="red-line" />
          <p>Check out our latest specials, deals, and limited-time offers.</p>
        </div>
      </div>

      <div className="promotions-container">
        <p className="promos-intro">
          Hot deals running right now — updated regularly. Contact us to lock in any special before it expires.
        </p>

        <div className="promos-grid">
          {promos.map(p => (
            <div className="promo-card" key={p.id}>
              <div className="promo-img">
                {p.url
                  ? <img src={p.url} alt={p.caption} />
                  : (
                    <div className="promo-placeholder">
                      <ImageIcon size={40}/>
                      <span>{p.name}</span>
                    </div>
                  )
                }
                <div className="promo-badge">SPECIAL</div>
              </div>
              <div className="promo-caption"><p>{p.caption}</p></div>
            </div>
          ))}
        </div>

        {/* Upload Section */}
        <div className="upload-section">
          <div className="section-header">
            <p className="section-eyebrow">Share a Promotion</p>
            <h2 className="section-title">UPLOAD <span>YOUR PROMO</span></h2>
            <div className="red-line" />
            <p className="upload-intro">Have a promotion to share? Upload your artwork or promotional image below.</p>
          </div>

          {uploaded && (
            <div className="upload-success">
              <CheckCircle size={20}/> Promotion uploaded successfully!
            </div>
          )}

          {!preview ? (
            <div
              className={`upload-zone ${dragOver ? 'drag-over' : ''}`}
              onClick={() => inputRef.current?.click()}
              onDragOver={e => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
            >
              <Upload size={40}/>
              <h3>Drop your image here</h3>
              <p>or click to browse — JPG, PNG, WebP, GIF</p>
              <span className="upload-hint">Max 10MB</span>
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
              />
            </div>
          ) : (
            <div className="upload-preview">
              <button className="preview-remove" onClick={() => setPreview(null)}><X size={18}/></button>
              <img src={preview} alt="Preview" />
              <div className="preview-form">
                <label>Add a caption (optional)</label>
                <input
                  type="text"
                  placeholder="e.g. 20% OFF banners this month!"
                  value={caption}
                  onChange={e => setCaption(e.target.value)}
                  className="caption-input"
                />
                <button className="btn-primary" onClick={handleSubmit}>
                  <Upload size={16}/> Submit Promotion
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
