import React, { useEffect, useRef, useState } from 'react';
import ProductModal from './ProductModal.jsx';

const links = [
  ['/', 'Home'],
  ['/products', 'Products'],
  ['/about', 'Our Story'],
  ['/why-us', 'Why Us'],
  ['/contact', 'Contact']
];

export default function Layout({ activePath, navigate, children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [loaderFilled, setLoaderFilled] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const cursorRef = useRef(null);
  const followerRef = useRef(null);

  useEffect(() => {
    const fillTimer = window.setTimeout(() => setLoaderFilled(true), 30);
    const doneTimer = window.setTimeout(() => setLoaded(true), 1400);
    return () => {
      window.clearTimeout(fillTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach((element) => element.classList.add('visible'));
      return undefined;
    }

    const observed = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -8% 0px' }
    );

    const observe = (element) => {
      if (observed.has(element) || element.classList.contains('visible')) return;
      observed.add(element);
      observer.observe(element);
    };

    document.querySelectorAll('.reveal').forEach(observe);

    const mutationObserver = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches('.reveal')) observe(node);
          node.querySelectorAll?.('.reveal').forEach(observe);
        });
      });
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });
    return () => {
      mutationObserver.disconnect();
      observer.disconnect();
    };
  }, [activePath, children]);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower || window.matchMedia('(pointer: coarse)').matches) return undefined;
    let mx = -100;
    let my = -100;
    let fx = -100;
    let fy = -100;
    let raf = 0;
    const move = (event) => {
      mx = event.clientX;
      my = event.clientY;
      cursor.style.left = `${mx}px`;
      cursor.style.top = `${my}px`;
    };
    const animate = () => {
      fx += (mx - fx) * 0.12;
      fy += (my - fy) * 0.12;
      follower.style.left = `${fx}px`;
      follower.style.top = `${fy}px`;
      raf = requestAnimationFrame(animate);
    };
    const hoverIn = () => {
      cursor.classList.add('hover');
      follower.classList.add('hover');
    };
    const hoverOut = () => {
      cursor.classList.remove('hover');
      follower.classList.remove('hover');
    };
    const interactive = document.querySelectorAll('a,button,.card,.btn,input,textarea,select');
    interactive.forEach((el) => {
      el.addEventListener('mouseenter', hoverIn);
      el.addEventListener('mouseleave', hoverOut);
    });
    document.addEventListener('mousemove', move);
    animate();
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('mousemove', move);
      interactive.forEach((el) => {
        el.removeEventListener('mouseenter', hoverIn);
        el.removeEventListener('mouseleave', hoverOut);
      });
    };
  }, [children]);

  const go = (href) => (event) => {
    event.preventDefault();
    setMenuOpen(false);
    navigate(href);
  };

  return (
    <>
      <div className={`loader ${loaded ? 'done' : ''}`} id="loader" aria-hidden="true">
        <div className="loader-logo"><img src="/images/converted.svg" alt="" /></div>
        <div className="loader-bar"><div className="loader-fill" style={{ width: loaderFilled ? '100%' : '0%' }} /></div>
      </div>
      <div className="cursor" ref={cursorRef} />
      <div className="cursor-follower" ref={followerRef} />
      <a href="https://wa.me/919810862115" target="_blank" rel="noreferrer" className="whatsapp-float" title="Chat on WhatsApp">
        💬
      </a>

      <nav className={scrolled ? 'scrolled' : ''}>
        <a href="/" className="nav-logo" onClick={go('/')}>
          <div className="nav-logo-icon"><img src="\images\converted.svg" width="44px" height="34px" alt="" /></div>
          <div className="nav-logo-text">
            <div className="brand">VANDANA ELECTRICALS</div>
            <div className="tagline">Since 1994 · Bhagirath Palace, Delhi</div>
          </div>
        </a>
        <ul className="nav-links">
          {links.map(([href, label]) => (
            <li key={href}>
              <a href={href} className={activePath === href ? 'active' : ''} onClick={go(href)}>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <a href="/contact" className="nav-cta" onClick={go('/contact')}>
          Get Quote
        </a>
        <button type="button" className="hamburger" onClick={() => setMenuOpen(true)} aria-label="Menu">
          <span />
          <span />
          <span />
        </button>
      </nav>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <button type="button" className="mobile-close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
          x
        </button>
        {links.map(([href, label]) => (
          <a href={href} key={href} onClick={go(href)}>
            {label}
          </a>
        ))}
        <a href="/contact" onClick={go('/contact')} className="primary-link">
          Get Quote
        </a>
      </div>

      <ProductModal navigate={navigate} />
      {children}
      <Footer navigate={navigate} />
    </>
  );
}

function Footer({ navigate }) {
  const go = (href) => (event) => {
    event.preventDefault();
    navigate(href);
  };
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="footer-grid">
        <div className="footer-brand">
          <a href="/" className="nav-logo" onClick={go('/')}>
            <div className="nav-logo-icon"><img src="\images\converted.svg" height="34px" width="44px" alt="" /></div>
            <div className="nav-logo-text">
              <div className="brand">VANDANA ELECTRICALS</div>
              <div className="tagline">Since 1994 · Delhi</div>
            </div>
          </a>
          <p>Trusted electrical wholesale supplier at Bhagirath Palace, Delhi since 1994. Quality products, genuine rates, 30 years of expertise.</p>
          <div className="social-row">
            <a href="https://wa.me/919810862115" target="_blank" rel="noreferrer">💬</a>
            <a href="tel:+919810862115">📞</a>
          </div>
        </div>
        <FooterColumn title="Quick Links" items={[['/', 'Home'], ['/products', 'Products'], ['/about', 'Our Story'], ['/why-us', 'Why Us'], ['/contact', 'Contact'], ['/admin', 'Admin Panel']]} navigate={navigate} />
        <FooterColumn title="Categories" items={[['/products?cat=Holders', 'Holders'], ['/products?cat=Testers', 'Testers'], ['/products?cat=Capacitors', 'Capacitors'], ['/products?cat=Switches', 'Switches'], ['/products?cat=Others', 'Others']]} navigate={navigate} />
        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li>Shop No.2114/13,chah Indara , Bhagirath Palace</li>
            <li>Chandni Chowk, Delhi - 110006</li>
            <li><a href="tel:+919810862115">+91 98108 62115</a></li>
            <li><a href="mailto:rajeshguptavdn@gmail.com">rajeshguptavdn@gmail.com</a></li>
            <li>Mon-Sat: 10 AM - 7 PM</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {year} Vandana Electricals. All rights reserved. Rajesh Gupta, Proprietor.</p>
        <p>Made for 30 years of trust</p>
      </div>
    </footer>
  );
}

function FooterColumn({ title, items, navigate }) {
  const go = (href) => (event) => {
    event.preventDefault();
    navigate(href);
  };
  return (
    <div className="footer-col">
      <h4>{title}</h4>
      <ul>
        {items.map(([href, label]) => (
          <li key={href}>
            <a href={href} onClick={go(href)}>{label}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
