import { PageHero } from './Products.jsx';
import React from 'react';

export default function About() {
  return (
    <>
      <PageHero centered label="Our Story" title={<>30 Years of <span>Honest</span> Business</>} text="The story of Rajesh Gupta, Vandana Electricals, and 30 years of trust built one customer at a time in the heart of Delhi." />
      <section className="about-main">
        <div className="photo-stack reveal">
          <div className="photo-main"><div className="placeholder-photo"><img src="/images/rajesh-gupta.jpeg" width="100%" height="100%" alt="Rajesh Gupta" /></div></div>
          <div className="photo-badge"><div className="n">30</div><div className="l">Years</div></div>
        </div>
        <div className="reveal">
          <div className="section-label">The Founder</div>
          <h2 className="section-title">Rajesh <span>Gupta</span></h2>
          <p className="lead-copy">In 1994, Rajesh Gupta walked into Bhagirath Palace with little more than determination and a deep understanding of electrical components. He rented a small counter, stocked it with the essentials - holders, switches, basic wiring accessories - and opened for business.</p>
          <p className="lead-copy">What set him apart was never just the products. It was the advice. Electricians would come confused about which capacitor to use for a pump motor, or which MCB rating was right for a shop's load - and Rajesh would sit with them, explain it clearly, and send them away with exactly what they needed.</p>
          <p className="lead-copy">That reputation for honesty and expertise spread through Delhi's electrician community. Today, Vandana Electricals is one of Bhagirath Palace's most trusted names, and Rajesh Gupta's values have never wavered.</p>
          <div className="mini-stats"><div><strong>30+</strong><span>Years Active</span></div><div><strong>5000+</strong><span>Clients Served</span></div></div>
        </div>
      </section>
      <section className="values-section">
        <div className="center-block reveal"><div className="section-label centered">What We Stand For</div><h2 className="section-title">Our <span>Values</span></h2></div>
        <div className="values-grid">
          <Value icon="🏆" title="Genuine Products Only" text="Every product we sell is sourced from verified manufacturers. We've never compromised on authenticity - not in 30 years." />
          <Value icon="💬" title="Expert Guidance" text="Rajesh Gupta has decades of hands-on electrical knowledge. We don't just sell - we guide you to the right product for your exact need." />
          <Value icon="🤝" title="Fair Pricing, Always" text="Wholesale pricing with transparency. No hidden markups, no running prices - the rate you're quoted is the rate you pay." />
        </div>
      </section>
      <section className="timeline-section">
        <div className="center-block reveal"><div className="section-label centered">Our Journey</div><h2 className="section-title">30 Years, <span>One Mission</span></h2></div>
        <div className="timeline reveal">
          {[
            ['94', '1994', 'The Beginning', 'Vandana Electricals opens at Bhagirath Palace with a focus on lamp holders, basic switches, and genuine service.'],
            ['00', '2000', 'Building a Reputation', 'Word of mouth drives rapid growth. Contractors from across Delhi start making Vandana Electricals their regular stop.'],
            ['07', '2007', 'Expanding the Range', 'Added testers, capacitors, MCBs, and industrial switches to the catalogue.'],
            ['15', '2015', '3,000+ Clients', 'A major trust milestone in the Bhagirath Palace market.'],
            ['24', '2024', '30 Years & Going Digital', "Launching this website to bring Vandana Electricals' trusted catalogue online."]
          ].map(([dot, year, title, desc]) => <div className="tl-item" key={year}><div className="tl-dot">{dot}</div><div><div className="tl-year">{year}</div><div className="tl-title">{title}</div><div className="tl-desc">{desc}</div></div></div>)}
        </div>
      </section>
    </>
  );
}

function Value({ icon, title, text }) {
  return <div className="card value-card reveal"><div className="value-icon">{icon}</div><div className="value-title">{title}</div><div className="value-desc">{text}</div></div>;
}
