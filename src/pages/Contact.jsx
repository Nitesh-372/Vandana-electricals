import React, { useState } from 'react';
import { PageHero } from './Products.jsx';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', category: '', message: '' });
  const [success, setSuccess] = useState(false);
  const [toast, setToast] = useState('');

  const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));
  const submit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      setToast('Please enter your name and phone number.');
      setTimeout(() => setToast(''), 3000);
      return;
    }
    const waMsg = `Hi Rajesh ji,\n\nName: ${form.name}\nPhone: ${form.phone}${form.email ? `\nEmail: ${form.email}` : ''}${form.category ? `\nCategory: ${form.category}` : ''}\n\nRequirement: ${form.message || '(No details provided)'}`;
    setSuccess(true);
    setToast('Message ready. Opening WhatsApp...');
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'contact_form_submit', {
        event_category: 'Contact',
        event_label: form.category || 'General'
      });
    }
    setTimeout(() => {
      window.open(`https://wa.me/919810862115?text=${encodeURIComponent(waMsg)}`, '_blank', 'noopener,noreferrer');
      setToast('');
    }, 900);
  };

  return (
    <>
      <PageHero label="Get In Touch" title={<>Contact <span>Us</span></>} text="Visit our shop, call us, or fill the form - we'll respond fast with pricing and availability." />
      <section className="contact-main">
        <div>
          <div className="section-label">Reach Us</div>
          <div className="quick-bar">
            <a href="tel:+919810862115" className="quick-item"><div className="qi-icon">📞</div><div className="qi-label">Call Us</div><div className="qi-value">+91 98108 62115</div></a>
            <a href="https://wa.me/919810862115" target="_blank" rel="noreferrer" className="quick-item"><div className="qi-icon">💬</div><div className="qi-label">WhatsApp</div><div className="qi-value">Chat Now</div></a>
            <a href="mailto:rajeshguptavdn@gmail.com" className="quick-item"><div className="qi-icon">✉️</div><div className="qi-label">Email</div><div className="qi-value">Write to Us</div></a>
          </div>
          <div className="contact-info">
            <Info icon="📍" label="Shop Address" value={<>Shop No.2114/13,chah Indara<br />Bhagirath Palace, Chandni Chowk,<br />Delhi - 110006</>} />
            <Info icon="🕐" label="Working Hours" value={<>Monday - Saturday<br />10:00 AM to 7:00 PM<br /><span>Closed Sundays & Public Holidays</span></>} />
            <Info icon="🚇" label="How to Reach" value={<>Nearest Metro: Chandni Chowk (Yellow Line)<br />Nearest Railway Station: Old Delhi Railway Station<br />Bus: Multiple routes to Bhagirath Palace<br />Parking available nearby</>} />
            <Info icon="📦" label="For Bulk Orders" value={<>Call or WhatsApp for bulk pricing.<br />Large orders may be arranged for pickup<br />or local delivery within Delhi NCR.</>} />
          </div>
        </div>
        <form className="contact-form-wrap reveal" onSubmit={submit}>
          <div className="form-title">Send Us a Message</div>
          <div className="form-sub">Fill in your requirement and we'll get back to you with pricing and availability.</div>
          <div className="form-row">
            <Field label="Your Name" value={form.name} onChange={update('name')} placeholder="e.g. Rahul Sharma" />
            <Field label="Phone Number" type="tel" value={form.phone} onChange={update('phone')} placeholder="+91 98765 43210" />
          </div>
          <Field label="Email (Optional)" type="email" value={form.email} onChange={update('email')} placeholder="your@email.com" />
          <div className="form-group">
            <label htmlFor="category">Product Category</label>
            <select id="category" value={form.category} onChange={update('category')}>
              <option value="">- Select Category -</option>
              <option>Holders</option><option>Testers</option><option>Capacitors</option><option>Switches / MCBs</option><option>Wires & Cables</option><option>Other / Not sure</option>
            </select>
          </div>
          <div className="form-group"><label htmlFor="message">Your Requirement</label><textarea id="message" value={form.message} onChange={update('message')} placeholder="Tell us what you need - product name, quantity, specifications, or just describe your problem." /></div>
          <button className="btn btn-primary form-submit">Send Message ↗</button>
          <div className={`success-msg ${success ? 'show' : ''}`}><span>✅</span><span>Thanks! We'll respond to your query within the hour during working hours.</span></div>
          <p className="form-footnote">Or WhatsApp us directly: <a href="https://wa.me/919810862115" target="_blank" rel="noreferrer">+91 98108 62115</a></p>
        </form>
      </section>
      <div className="map-section">
        <div className="section-label">Find Us</div>
        <div className="map-embed">
          <div className="map-placeholder"><div className="map-icon">🗺️</div><p>Bhagirath Palace, Chandni Chowk, Delhi</p><a href="https://maps.google.com/?q=Bhagirath+Palace+Delhi" target="_blank" rel="noreferrer" className="btn btn-primary">Open in Google Maps ↗</a></div>
        </div>
      </div>
      {toast ? <div className="toast show"><span>✅</span>{toast}</div> : null}
    </>
  );
}

function Field({ label, ...props }) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return <div className="form-group"><label htmlFor={id}>{label}</label><input id={id} {...props} /></div>;
}

function Info({ icon, label, value }) {
  return <div className="card info-card reveal"><div className="info-icon">{icon}</div><div><div className="info-label">{label}</div><div className="info-value">{value}</div></div></div>;
}
