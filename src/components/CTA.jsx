import React from 'react';
import { Link } from 'react-router-dom';
import ctaBg from '../assets/cta-bg.png';
import logo1 from '../assets/logo1.png';
import logo2 from '../assets/logo2.svg';
import logo3 from '../assets/logo3.svg';
import logo4 from '../assets/logo4.svg';
import logo11 from '../assets/logo11.webp';
import logo22 from '../assets/logo22.png';
import logo33 from '../assets/logo33.png';
import logo44 from '../assets/logo44.webp';

const CTA = () => {
  const logos = [
    { src: logo1, alt: "OBS - Ocala Breeders' Sales" },
    { src: logo2, alt: "Phillips CJDR" },
    { src: logo3, alt: "Ocala Bets" },
    { src: logo4, alt: "Marion County Sheriff" },
    { src: logo11, alt: "Client Partner" },
    { src: logo22, alt: "Client Partner" },
    { src: logo33, alt: "Client Partner" },
    { src: logo44, alt: "Client Partner" },
  ];

  return (
    <section
      className="cta-section"
      id="contact"
      style={{ backgroundImage: `url(${ctaBg})` }}
    >
      <div className="cta-overlay"></div>

      <div className="cta-container">
        {/* Main CTA Content */}
        <div className="cta-content">
          <h2 className="cta-heading animate-on-scroll" data-animation="animate__fadeInUp">
            Have a story<br />
            <span className="cta-heading-red">worth telling?</span>
          </h2>
          <p className="cta-subtitle animate-on-scroll" data-animation="animate__fadeInUp">
            Let's Create Something People Remember.
          </p>
          <Link
            to="/inquiry"
            className="cta-btn animate-on-scroll"
            data-animation="animate__fadeInUp"
          >
            Book a demo
          </Link>
        </div>

        {/* 6 Client Logos Over Background */}
        <div className="cta-logos-grid animate-on-scroll" data-animation="animate__fadeInUp">
          {logos.map((logo, index) => (
            <div key={index} className="cta-logo-item">
              <img src={logo.src} alt={logo.alt} className="cta-logo-img" loading="lazy" decoding="async" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CTA;
