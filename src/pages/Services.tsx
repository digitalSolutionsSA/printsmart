import { useScrollReveal } from '../hooks/useScrollReveal';
import './Services.css';

const services = [
  {
    id: 'large-format',
    title: 'Large Format Printing',
    desc: 'We print BIG. From massive outdoor banners to retail posters, our large-format capabilities cover every size you can dream of. Weather-resistant inks and premium media ensure longevity.',
    items: ['Outdoor Banners', 'Indoor Banners', 'Retail Posters', 'Exhibition Displays', 'Window Graphics', 'Building Wraps'],
    icon: '🖨️',
  },
  {
    id: 'vehicle',
    title: 'Vehicle Branding',
    desc: 'Turn every vehicle in your fleet into a mobile billboard. From full wraps to partial graphics and cut vinyl, we transform any vehicle into a powerful marketing machine.',
    items: ['Full Vehicle Wraps', 'Partial Wraps', 'Cut Vinyl Decals', 'Fleet Branding', 'Bakkie Wraps', 'Truck Graphics'],
    icon: '🚗',
  },
  {
    id: 'gazebos',
    title: 'Gazebos & Tents',
    desc: 'Stand out at any event, market, or exhibition with fully branded gazebos and popup tents. Custom printed to your brand specifications with professional-grade materials.',
    items: ['3x3 Gazebos', '4x4 Gazebos', 'Popup Tents', 'Branded Sidewalls', 'Custom Sizes', 'Event Tents'],
    icon: '⛺',
  },
  {
    id: 'stickers',
    title: 'Stickers & Labels',
    desc: 'From small product labels to large vinyl stickers, our print quality is sharp and our materials are durable. Waterproof, UV-resistant options available.',
    items: ['Vinyl Stickers', 'Die-Cut Stickers', 'Product Labels', 'Clear Labels', 'Bumper Stickers', 'Floor Stickers'],
    icon: '🏷️',
  },
  {
    id: 'signage',
    title: 'Boards & Signage',
    desc: 'Professional signage for every environment. Whether indoor or outdoor, we produce durable, eye-catching boards that get your message across.',
    items: ['Corflute Signs', 'Foamboard Signs', 'Aluminium Signs', 'PVC Boards', 'A-Boards', 'Estate Agent Boards'],
    icon: '🪧',
  },
  {
    id: 'branded',
    title: 'Branded Clothing & Merch',
    desc: 'Extend your brand beyond print. Custom branded workwear, promotional products, and branded merchandise printed to order.',
    items: ['T-Shirts', 'Caps & Beanies', 'Branded Bags', 'Promotional Items', 'Workwear', 'Corporate Gifts'],
    icon: '👕',
  },
];

export default function Services() {
  useScrollReveal([
    { selector: '.page-hero-content',         preset: 'fadeUp',    delay: 0.2, duration: 0.8 },
    { selector: '.service-block-0 .service-image-wrap', preset: 'fadeLeft',  duration: 0.8, start: 'top 82%' },
    { selector: '.service-block-0 .service-info',       preset: 'fadeRight', duration: 0.8, start: 'top 82%' },
    { selector: '.service-block-1 .service-image-wrap', preset: 'fadeRight', duration: 0.8, start: 'top 82%' },
    { selector: '.service-block-1 .service-info',       preset: 'fadeLeft',  duration: 0.8, start: 'top 82%' },
    { selector: '.service-block-2 .service-image-wrap', preset: 'fadeLeft',  duration: 0.8, start: 'top 82%' },
    { selector: '.service-block-2 .service-info',       preset: 'fadeRight', duration: 0.8, start: 'top 82%' },
    { selector: '.service-block-3 .service-image-wrap', preset: 'fadeRight', duration: 0.8, start: 'top 82%' },
    { selector: '.service-block-3 .service-info',       preset: 'fadeLeft',  duration: 0.8, start: 'top 82%' },
    { selector: '.service-block-4 .service-image-wrap', preset: 'fadeLeft',  duration: 0.8, start: 'top 82%' },
    { selector: '.service-block-4 .service-info',       preset: 'fadeRight', duration: 0.8, start: 'top 82%' },
    { selector: '.service-block-5 .service-image-wrap', preset: 'fadeRight', duration: 0.8, start: 'top 82%' },
    { selector: '.service-block-5 .service-info',       preset: 'fadeLeft',  duration: 0.8, start: 'top 82%' },
    { selector: '.service-items li',            preset: 'fadeLeft',  stagger: 0.06, start: 'top 88%' },
  ]);

  return (
    <div className="services-page">
      <div className="page-hero">
        <div className="page-hero-overlay" />
        <div className="page-hero-content">
          <p className="section-eyebrow">What We Offer</p>
          <h1 className="section-title">OUR <span>SERVICES</span></h1>
          <div className="red-line" />
          <p>Premium printing solutions for businesses across the Vaal Triangle and beyond.</p>
        </div>
      </div>

      <div className="services-container">
        {services.map((s, i) => (
          <section
            key={s.id}
            className={`service-block service-block-${i} ${i % 2 === 1 ? 'reverse' : ''}`}
            id={s.id}
          >
            <div className="service-image-wrap">
              <div className="service-img-placeholder">
                <span>{s.icon}</span>
                <p>{s.title}</p>
              </div>
              <div className="service-img-tag">Service {String(i + 1).padStart(2, '0')}</div>
            </div>
            <div className="service-info">
              <p className="section-eyebrow">{`0${i + 1}`.slice(-2)}</p>
              <h2 className="section-title">
                {s.title.split(' ').map((w, j, arr) =>
                  j === arr.length - 1
                    ? <span key={j}>{w}</span>
                    : <span key={j} style={{ color: 'var(--white)' }}>{w} </span>
                )}
              </h2>
              <div className="red-line" />
              <p className="service-desc">{s.desc}</p>
              <ul className="service-items">
                {s.items.map(item => (
                  <li key={item}>
                    <span className="item-dot" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
