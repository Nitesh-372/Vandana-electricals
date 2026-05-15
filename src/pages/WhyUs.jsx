import React, { useState } from 'react';
import { Cta } from './Home.jsx';
import { PageHero } from './Products.jsx';

export default function WhyUs({ navigate }) {
  const [openFaq, setOpenFaq] = useState(null);
  const faq = [
    ['Do you sell retail or only wholesale?', "We welcome both retail and wholesale buyers. Whether you need 5 pieces or 5,000, you'll get competitive pricing and the same quality service."],
    ['Where exactly are you located?', "We're at Bhagirath Palace, Chandni Chowk, Delhi - one of India's largest electrical wholesale markets. Update the shop number in the contact page once confirmed."],
    ['What are your working hours?', "We're open Monday to Saturday, 9:00 AM to 7:00 PM. Closed on Sundays and major public holidays."],
    ['Can I get a product not listed on the website?', "Absolutely. The website shows our popular catalogue, but we stock many more items. Call or WhatsApp us with your requirement and we'll check availability immediately."],
    ['Do you offer any guarantee on products?', "All products are genuine and from verified manufacturers who provide their own warranties. We stand behind every item we sell."],
    ['Do you deliver?', 'Currently we are a walk-in shop. For large bulk orders within Delhi NCR, contact us directly and we can discuss delivery arrangements.']
  ];

  return (
    <>
      <PageHero centered label="Why Choose Us" title={<>Delhi's Most <span>Trusted</span><br />Electrical Supplier</>} text="30 years of genuine products, honest pricing, and expert guidance - here's why thousands of electricians and contractors keep coming back." />
      <section className="why-section">
        <div className="center-block reveal"><div className="section-label centered">Our Advantages</div><h2 className="section-title">What Makes Us <span>Different</span></h2></div>
        <div className="why-grid">
          <WhyCard icon="🏆" title="100% Genuine Products" text="We source directly from verified manufacturers and authorised distributors. No grey market, no duplicates." />
          <WhyCard icon="💰" title="Best Wholesale Rates" text="Operating out of Bhagirath Palace for 30 years gives us strong supplier relationships and low overhead." />
          <WhyCard icon="🧠" title="Expert Technical Advice" text="Rajesh Gupta has 30+ years of hands-on knowledge of electrical components. Tell us your problem - we'll recommend exactly what you need." />
          <WhyCard icon="⚡" title="Huge Stock, Ready to Go" text="We maintain deep inventory of fast-moving items so standard products are available when you need them." />
          <WhyCard icon="🤝" title="30 Years of Relationships" text="Many regulars have been buying from us for 10-20+ years. That relationship helps us understand specific needs quickly." />
          <WhyCard icon="📋" title="Full Product Catalogue" text="From fan capacitors to MCBs, from holders to testers - one supplier for the essentials." />
        </div>
      </section>
      <section className="compare-section">
        <div className="center-block reveal"><div className="section-label centered">The Difference</div><h2 className="section-title">Us vs <span>Others</span></h2></div>
        <div className="compare-table reveal">
          <div className="compare-head"><span>Feature</span><span>Other Shops</span><span>Vandana Electricals</span></div>
          {[
            ['Genuine, verified products', 'x', '✓'],
            ['Transparent, fixed pricing', 'x', '✓'],
            ['Expert technical guidance', 'x', '✓'],
            ['30+ years experience', 'x', '✓'],
            ['Deep consistent stock', 'Varies', '✓'],
            ['Wholesale pricing for all buyers', 'MOQ restrictions', '✓']
          ].map(([feature, other, us]) => <div className="compare-row" key={feature}><span>{feature}</span><span className="no">{other}</span><span className="yes">{us}</span></div>)}
        </div>
      </section>
      <section className="process-section">
        <div className="center-block reveal"><div className="section-label centered">How It Works</div><h2 className="section-title">Simple <span>Process</span></h2></div>
        <div className="process-steps reveal">
          {[
            ['1', 'Browse Catalogue', 'Find what you need on this website or call us directly.'],
            ['2', 'Get a Quote', "Fill the contact form or WhatsApp us. We'll respond with pricing."],
            ['3', 'Visit the Shop', "Come to our shop at Bhagirath Palace. We'll have your order ready."],
            ['4', 'Take & Trust', 'Walk away with genuine products, fair billing, and a supplier you can call anytime.']
          ].map(([num, title, desc]) => <div className="process-step" key={num}><div className="step-num">{num}</div><div className="step-title">{title}</div><div className="step-desc">{desc}</div></div>)}
        </div>
      </section>
      <section className="faq-section">
        <div className="center-block reveal"><div className="section-label centered">FAQ</div><h2 className="section-title">Common <span>Questions</span></h2></div>
        <div className="faq-list reveal">
          {faq.map(([question, answer], index) => (
            <div className={`faq-item ${openFaq === index ? 'open' : ''}`} key={question}>
              <button className="faq-q" onClick={() => setOpenFaq(openFaq === index ? null : index)}><span>{question}</span><span className="icon">+</span></button>
              <div className="faq-a"><p>{answer}</p></div>
            </div>
          ))}
        </div>
      </section>
      <Cta navigate={navigate} />
    </>
  );
}

function WhyCard({ icon, title, text }) {
  return <div className="card why-card reveal"><div className="why-icon">{icon}</div><div><div className="why-title">{title}</div><div className="why-desc">{text}</div></div></div>;
}
