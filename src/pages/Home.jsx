import React, { useEffect, useRef } from 'react';
import ProductCard from '../components/ProductCard.jsx';
import { products } from '../data/products.js';

export default function Home({ navigate }) {
  const canvasRef = useRef(null);
  useHeroCanvas(canvasRef);

  const go = (href) => (event) => {
    event.preventDefault();
    navigate(href);
  };

  return (
    <>
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-grid-bg" />
        <div className="hero-content reveal">
          <div className="hero-eyebrow">⚡ Bhagirath Palace, Delhi · Est. 1994</div>
          <h1 className="hero-title">
            Powering Delhi
            <span className="accent">Since 30</span>
            <span className="outline">Years</span>
          </h1>
          <p className="hero-subtitle">
            Vandana Electricals - your trusted wholesale partner for holders, testers, capacitors, switches and all electrical essentials.
            Rajesh Gupta's legacy, built on honesty and quality.
          </p>
          <div className="hero-actions">
            <a href="/products" className="btn btn-primary" onClick={go('/products')}>Browse Products ↗</a>
            <a href="/contact" className="btn btn-outline" onClick={go('/contact')}>Get a Quote</a>
          </div>
          <div className="hero-stats">
            <Stat number="30" suffix="+" label="Years Experience" />
            <Stat number="50" suffix="+" label="Products" />
            <Stat number="5000" suffix="+" label="Happy Clients" />
          </div>
        </div>
        <div className="hero-visual"><canvas ref={canvasRef} /></div>
      </section>

      <Marquee />

      <section className="stats-band">
        <div className="stats-grid">
          <StatItem number="30" suffix="+" label="Years of Excellence" />
          <StatItem number="50" suffix="+" label="Products Available" />
          <StatItem number="5000" suffix="+" label="Clients Served" />
          <StatItem number="100" suffix="%" label="Genuine Products" />
        </div>
      </section>

      <section className="featured">
        <div className="featured-header reveal">
          <div>
            <div className="section-label">Our Products</div>
            <h2 className="section-title">Popular <span>Catalogue</span></h2>
          </div>
          <a href="/products" className="btn btn-outline" onClick={go('/products')}>View All Products →</a>
        </div>
        <div className="products-grid">
          {products.slice(0, 6).map((product, index) => <ProductCard product={product} key={product.id} delay={index * 0.08} />)}
        </div>
      </section>

      <section className="journey">
        <div className="journey-inner">
          <div className="journey-photo-wrap reveal">
            <div className="journey-photo">
              <div className="placeholder-photo">
                <img src="/images/rajesh-gupta.jpeg" width="100%" height="100%" alt="Rajesh Gupta" />
              </div>
            </div>
            <div className="journey-badge"><div className="years">30</div><div className="label">Years of<br />Trust</div></div>
          </div>
          <div className="reveal">
            <div className="section-label">Our Story</div>
            <h2 className="section-title">From One Small <span>Shop</span> to Delhi's Trust</h2>
            <p className="lead-copy">Rajesh Gupta started Vandana Electricals in 1994 at Bhagirath Palace - Delhi's legendary electrical market. What began as a modest counter selling basic holders and switches has grown into one of the most reliable wholesale electrical suppliers in the region.</p>
            <p className="lead-copy">Over 30 years, thousands of electricians, contractors, and traders have trusted Vandana Electricals for genuine products, fair pricing, and expert advice.</p>
            <Timeline />
            <a href="/about" className="btn btn-primary" onClick={go('/about')}>Read Full Story →</a>
          </div>
        </div>
      </section>

      <section className="testimonials">
        <div className="center-block reveal">
          <div className="section-label centered">What Clients Say</div>
          <h2 className="section-title">Trusted by <span>Thousands</span></h2>
        </div>
        <div className="testi-grid">
          {[
            ['S', 'Suresh Electricals', 'Contractor, Karol Bagh', 'Been buying from Rajesh ji for 15 years. Never once got a fake product. Best capacitor prices in all of Bhagirath Palace.'],
            ['M', 'Mohit Kumar', 'Electrician, Laxmi Nagar', 'He guided me when I was starting out. Not just sells products - gives proper advice. Rare in this market.'],
            ['R', 'Ram Traders', 'Wholesale Buyer, Sadar Bazar', 'Bulk orders, delivered on time, no nonsense. Rajesh bhai has been our go-to for all electrical purchases for a decade.']
          ].map(([avatar, name, role, text]) => (
            <div className="card testi-card reveal" key={name}>
              <div className="testi-stars">★★★★★</div>
              <p className="testi-text">"{text}"</p>
              <div className="testi-author"><div className="testi-avatar">{avatar}</div><div><div className="testi-name">{name}</div><div className="testi-role">{role}</div></div></div>
            </div>
          ))}
        </div>
      </section>

      <Cta navigate={navigate} />
    </>
  );
}

function Stat({ number, suffix, label }) {
  return <div className="hero-stat"><div className="hero-stat-num"><Counter target={number} /><sup>{suffix}</sup></div><div className="hero-stat-label">{label}</div></div>;
}

function StatItem({ number, suffix, label }) {
  return <div className="stat-item reveal"><div className="stat-num"><Counter target={number} /><span className="stat-suffix">{suffix}</span></div><div className="stat-label">{label}</div></div>;
}

function Counter({ target }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    const targetValue = parseInt(target, 10);
    const animate = () => {
      const duration = 2000;
      const start = performance.now();
      const update = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = Math.round(eased * targetValue).toLocaleString();
        if (progress < 1) requestAnimationFrame(update);
      };
      requestAnimationFrame(update);
    };

    if (!('IntersectionObserver' in window)) {
      animate();
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate();
          observer.unobserve(entry.target);
        }
      });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref} data-target={target}>0</span>;
}

function Marquee() {
  const items = ['Holders', 'Testers', 'Capacitors', 'Switches', 'Panels', 'Wires', 'Accessories', '30 Years Trust', 'Bhagirath Palace', 'Rajesh Gupta'];
  return (
    <div className="marquee-section">
      <div className="marquee-track">
        {[...items, ...items].map((item, index) => <div className="marquee-item" key={`${item}-${index}`}><span className="marquee-dot" />{item}</div>)}
      </div>
    </div>
  );
}

function Timeline() {
  return (
    <div className="mini-timeline">
      {[
        ['1994', 'Vandana Electricals founded at Bhagirath Palace by Rajesh Gupta.'],
        ['2002', 'Expanded to testers, capacitors, and industrial switches.'],
        ['2015', 'Crossed 3,000+ regular customers. Recognised in Bhagirath Palace market.'],
        ['2024', 'Celebrating 30 years - now going digital with an online catalogue.']
      ].map(([year, text]) => (
        <div className="timeline-item" key={year}><div className="timeline-dot" /><div><div className="timeline-year">{year}</div><div className="timeline-text">{text}</div></div></div>
      ))}
    </div>
  );
}

export function Cta({ navigate }) {
  const go = (href) => (event) => {
    event.preventDefault();
    navigate(href);
  };
  return (
    <div className="cta-band">
      <h2>Need a Quote? We Respond Fast.</h2>
      <p>Call us, WhatsApp us, or fill the form - we reply within the hour during working hours.</p>
      <div className="cta-band-actions">
        <a href="/contact" className="btn btn-outline light-outline" onClick={go('/contact')}>Get a Quote</a>
        <a href="https://wa.me/919999999999" target="_blank" rel="noreferrer" className="btn whatsapp-btn">💬 WhatsApp Now</a>
        <a href="tel:+919999999999" className="btn glass-btn">📞 Call Directly</a>
      </div>
    </div>
  );
}

function useHeroCanvas(canvasRef) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let angle = 0;
    let t = 0;
    let raf = 0;
    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * 1000,
      y: Math.random() * 700,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      size: Math.random() * 2 + 1,
      opacity: Math.random() * 0.5 + 0.1,
      symbol: Math.random() > 0.7,
      fontSize: Math.random() * 16 + 8,
      color: Math.random() > 0.6 ? '#E8400A' : (Math.random() > 0.5 ? '#F5A623' : 'rgba(245,240,232,0.4)')
    }));
    const resize = () => {
      width = canvas.width = canvas.offsetWidth || 600;
      height = canvas.height = canvas.offsetHeight || 500;
    };
    const project3d = (x, y, z, fov = 400) => {
      const scale = fov / (fov + z);
      return { x: x * scale, y: y * scale };
    };
    const drawBolt = (cx, cy, boltAngle) => {
      const points = [[0, -80], [30, -20], [5, -20], [40, 80], [-10, 20], [15, 20]];
      ctx.beginPath();
      points.forEach(([x, y], index) => {
        const x3 = x * Math.cos(boltAngle);
        const z3 = x * Math.sin(boltAngle);
        const projected = project3d(x3, y, z3 - 100);
        const px = cx + projected.x;
        const py = cy + projected.y;
        if (index) ctx.lineTo(px, py);
        else ctx.moveTo(px, py);
      });
      ctx.closePath();
      const gradient = ctx.createLinearGradient(cx, cy - 80, cx, cy + 80);
      gradient.addColorStop(0, 'rgba(245,166,35,.6)');
      gradient.addColorStop(1, 'rgba(232,64,10,.6)');
      ctx.fillStyle = gradient;
      ctx.fill();
      ctx.strokeStyle = 'rgba(245,166,35,.9)';
      ctx.lineWidth = 2;
      ctx.shadowColor = '#F5A623';
      ctx.shadowBlur = 30;
      ctx.stroke();
      ctx.shadowBlur = 0;
    };
    const drawHexGrid = () => {
      const radius = 40;
      const cols = Math.ceil(width / radius / 1.7) + 2;
      const rows = Math.ceil(height / radius / 1.5) + 2;
      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          const hx = col * radius * 1.73 + (row % 2) * radius * 0.87 - radius;
          const hy = row * radius * 1.5 - radius;
          const pulse = Math.sin(t * 0.5 + row * 0.3 + col * 0.4) * 0.5 + 0.5;
          ctx.strokeStyle = `rgba(232,64,10,${0.04 + pulse * 0.06})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          for (let i = 0; i < 6; i += 1) {
            const cellAngle = (i * 60 - 30) * Math.PI / 180;
            const px = hx + radius * 0.5 * Math.cos(cellAngle);
            const py = hy + radius * 0.5 * Math.sin(cellAngle);
            if (i) ctx.lineTo(px, py);
            else ctx.moveTo(px, py);
          }
          ctx.closePath();
          ctx.stroke();
        }
      }
    };
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      t += 0.02;
      angle += 0.008;
      drawHexGrid();
      particles.forEach((particle) => {
        particle.x = (particle.x + particle.vx + width) % width;
        particle.y = (particle.y + particle.vy + height) % height;
        ctx.globalAlpha = particle.opacity * (0.7 + Math.sin(t + particle.x) * 0.3);
        ctx.fillStyle = particle.color;
        if (particle.symbol) {
          ctx.font = `${particle.fontSize}px sans-serif`;
          ctx.fillText('⚡', particle.x, particle.y);
        } else {
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      ctx.globalAlpha = 1;
      drawBolt(width * 0.5, height * 0.5, angle);
      for (let i = 0; i < 3; i += 1) {
        const radius = 100 + i * 50;
        const orbitAngle = t * (0.4 + i * 0.15) + (i * Math.PI * 2 / 3);
        ctx.beginPath();
        ctx.ellipse(width * 0.5, height * 0.5, radius, radius * 0.35, orbitAngle, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(232,64,10,${0.2 - i * 0.05})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        const ox = width * 0.5 + radius * Math.cos(orbitAngle);
        const oy = height * 0.5 + radius * 0.35 * Math.sin(orbitAngle);
        const glow = ctx.createRadialGradient(ox, oy, 0, ox, oy, 8);
        glow.addColorStop(0, 'rgba(245,166,35,.9)');
        glow.addColorStop(1, 'rgba(232,64,10,0)');
        ctx.beginPath();
        ctx.arc(ox, oy, 8, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    resize();
    window.addEventListener('resize', resize);
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [canvasRef]);
}
