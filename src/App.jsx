import React, { useEffect, useMemo, useState } from 'react';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Products from './pages/Products.jsx';
import About from './pages/About.jsx';
import WhyUs from './pages/WhyUs.jsx';
import Contact from './pages/Contact.jsx';
import Admin from './pages/Admin.jsx';

const titles = {
  '/': 'Vandana Electricals — Bhagirath Palace Delhi | Since 1994',
  '/products': 'Products — Vandana Electricals',
  '/about': 'Our Story — Vandana Electricals',
  '/why-us': 'Why Us — Vandana Electricals',
  '/contact': 'Contact — Vandana Electricals',
  '/admin': 'Admin Panel - Vandana Electricals'
};

export default function App() {
  const [location, setLocation] = useState(() => ({
    path: normalizePath(window.location.pathname),
    search: window.location.search
  }));

  useEffect(() => {
    const onPop = () => setLocation({ path: normalizePath(window.location.pathname), search: window.location.search });
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    document.title = titles[location.path] || titles['/'];
    if (typeof window.gtag === 'function') {
      window.gtag('config', 'GA_MEASUREMENT_ID', {
        page_path: `${location.path}${location.search}`,
        page_title: document.title
      });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.path, location.search]);

  const navigate = (href) => {
    const url = new URL(href, window.location.origin);
    window.history.pushState({}, '', url.pathname + url.search);
    setLocation({ path: normalizePath(url.pathname), search: url.search });
  };

  const page = useMemo(() => {
    const props = { navigate, search: location.search };
    switch (location.path) {
      case '/products':
        return <Products {...props} />;
      case '/about':
        return <About navigate={navigate} />;
      case '/why-us':
        return <WhyUs navigate={navigate} />;
      case '/contact':
        return <Contact />;
      case '/admin':
        return <Admin navigate={navigate} />;
      default:
        return <Home navigate={navigate} />;
    }
  }, [location.path, location.search]);

  if (location.path === '/admin') {
    return <Admin navigate={navigate} />;
  }

  return (
    <Layout activePath={location.path} navigate={navigate}>
      <main className="page-shell" key={`${location.path}${location.search}`}>
        {page}
      </main>
    </Layout>
  );
}

function normalizePath(path) {
  if (!path || path === '/index.html') return '/';
  return path.replace(/\/$/, '') || '/';
}
