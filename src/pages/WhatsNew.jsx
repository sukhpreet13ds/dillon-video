import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaCalendarAlt,
  FaAward,
  FaCamera,
  FaBroadcastTower,
  FaTools,
  FaCheckCircle
} from 'react-icons/fa';
import useScrollAnimation from '../hooks/useScrollAnimation';
import Footer from '../components/Footer';

import corporateThumb from '../assets/corporate-thumbnail.png';
import droneThumb from '../assets/drone-thumbnail.webp';
import multiThumb from '../assets/multi-thumbnail.avif';
import thumpThumb from '../assets/thump.webp';
import stagingThumb from '../assets/staging-thumbnail.png';

const UPDATE_CATEGORIES = [
  'All Updates',
  'Equipment & Tech',
  'Milestones & Awards',
  'Studio News'
];

const NEWS_ITEMS = [
  {
    id: 'broadcast-trailer-upgrade',
    category: 'Equipment & Tech',
    date: 'Spring 2026',
    tag: 'INFRASTRUCTURE UPGRADE',
    title: 'Expanded 4K Fiber-Optic Mobile Production Unit Deployed Across Central Florida',
    image: multiThumb,
    summary: 'We have upgraded our mobile broadcast trailer with 12G-SDI fiber multiplexing, expanding our multi-camera capacity to 12 synchronized feeds for arena-scale summits and national sporting events.',
    details: [
      'Zero-latency uncompressed 4K video signal transmission over redundant fiber lines',
      'Dual Blackmagic ATEM Constellation 4K switchers with custom macro control surfaces',
      'Dedicated slow-motion instant replay station for live equine auctions & sporting events',
      'Integrated bonded cellular uplink ensuring continuous broadcast uptime anywhere in the US'
    ]
  },
  {
    id: 'faa-night-drone-expansion',
    category: 'Equipment & Tech',
    date: 'Winter 2026',
    tag: 'AERIAL CINEMA FLEET',
    title: 'Fleet Expansion: Advanced Night Cinema Drones & High-Altitude Telephoto Rigs',
    image: droneThumb,
    summary: 'Dillon Video pilots have secured expanded FAA Part 107 emergency and night waivers, allowing cinematic low-light aerial captures for automotive and documentary commercial productions.',
    details: [
      'Dual-operator heavy-lift cinema drones carrying full-frame ProRes RAW camera bodies',
      'High-precision night navigation systems and infrared obstacle sensing',
      'Stabilized 50mm and 85mm prime lenses capturing unprecedented aerial compression',
      'Fully insured with $5M+ comprehensive aviation liability protection'
    ]
  },
  {
    id: '40-years-anniversary',
    category: 'Milestones & Awards',
    date: 'Late 2025',
    tag: 'COMPANY MILESTONE',
    title: 'Dillon Video Celebrates 40 Years of Craft, Storytelling & Technological Evolution',
    image: corporateThumb,
    summary: 'Founded in 1985 by Jeff Dillon, Dillon Video & Photo Productions marks four full decades of continuous visual craftsmanship, serving local businesses and international broadcast networks.',
    details: [
      'Over 5,000 video projects delivered across Florida and worldwide',
      'Continuous evolution from 3/4-inch broadcast tape to uncompressed 8K digital cinema',
      'Recipient of over 15 regional and national Telly Awards',
      'Deep roots in Ocala, Florida with productions spanning Africa, Tahiti, and the Caribbean'
    ]
  },
  {
    id: 'telly-award-equine',
    category: 'Milestones & Awards',
    date: 'Fall 2025',
    tag: 'INDUSTRY RECOGNITION',
    title: '15th Telly Award Won for Documentary Commercial Celebrating Florida Equine Heritage',
    image: thumpThumb,
    summary: 'Honored at the annual Telly Awards for outstanding cinematography, narrative editing, and sound design in our commercial documentary spotlighting Ocala thoroughbred breeders.',
    details: [
      'Recognized in the Craft - Cinematography and Commercial Storytelling categories',
      'Filmed on location at top breeding farms across Marion County, Florida',
      'Praise for authentic pacing and respect for equine heritage and equestrian workers'
    ]
  },
  {
    id: 'ocala-studio-soundstage',
    category: 'Studio News',
    date: 'Summer 2025',
    tag: 'FACILITY EXPANSION',
    title: 'New Dedicated Soundstage & High-CRI Commercial Lighting Grid Opened in Ocala',
    image: stagingThumb,
    summary: 'Our newly expanded corporate headquarters in Ocala now features a continuous white cyclorama infinity wall, overhead computerized lighting grid, and dedicated client monitoring suites.',
    details: [
      'Soundproofed studio space for pristine acoustic voiceover and interview recording',
      'DMX-controlled RGBWW soft lights with instantaneous color scene recall',
      'Comfortable executive monitoring lounge with live calibrated color displays',
      'Drive-in vehicle access for automotive and large product staging shoots'
    ]
  }
];

const TECH_SPECS = [
  {
    icon: FaCamera,
    title: 'Cinema Sensors & Glass',
    desc: 'Sony Venice & FX-series cinema cameras paired with Zeiss and G-Master prime lenses for exceptional dynamic range and skin tone rendition.'
  },
  {
    icon: FaBroadcastTower,
    title: 'Fiber & Bonded Streaming',
    desc: '12G-SDI tactical optical fiber links paired with Teradek multi-carrier bonded cellular encoders for flawless remote broadcasting.'
  },
  {
    icon: FaTools,
    title: 'Dante Pro Audio Ecosystem',
    desc: 'Shure Axient Digital wireless microphones and Yamaha digital mixers networked over redundant Cat6/fiber cables.'
  },
  {
    icon: FaAward,
    title: 'FAA Part 107 Fleet',
    desc: 'Enterprise DJI Inspire and Mavic Cine platforms certified for night flights, over-people operations, and tight urban corridors.'
  }
];

const WhatsNew = () => {
  useScrollAnimation();
  const [activeCategory, setActiveCategory] = useState('All Updates');

  const filteredNews = activeCategory === 'All Updates'
    ? NEWS_ITEMS
    : NEWS_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <main className="whatsnew-page-main">
      {/* 1. HERO SECTION */}
      <section className="whatsnew-hero-section">
        <div className="whatsnew-container">
          <nav className="whatsnew-breadcrumb" aria-label="Breadcrumb">
            <Link to="/" className="whatsnew-breadcrumb-link">HOME</Link>
            <span className="whatsnew-breadcrumb-sep">/</span>
            <span className="whatsnew-breadcrumb-active">WHAT&apos;S NEW</span>
          </nav>

          <div className="whatsnew-hero-content animate-on-scroll" data-animation="animate__fadeInUp">
            <span className="whatsnew-hero-tag">NEWS &amp; STUDIO UPDATES</span>
            <h1 className="whatsnew-hero-title">
              The latest from
              <span className="whatsnew-hero-title-italic"> Dillon Video &amp; Photo.</span>
            </h1>
            <p className="whatsnew-hero-intro">
              New equipment investments, newly wrapped commercial productions, company milestones, and the evolving tools shaping our craft in 2026.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="whatsnew-filter-bar animate-on-scroll" data-animation="animate__fadeInUp">
            {UPDATE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`whatsnew-filter-pill ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. NEWS FEED GRID */}
      <section className="whatsnew-feed-section">
        <div className="whatsnew-container">
          <div className="whatsnew-timeline-grid">
            {filteredNews.map((item) => (
              <article key={item.id} className="whatsnew-card">
                <div className="whatsnew-card-media">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="whatsnew-card-img"
                    loading="lazy"
                  />
                  {/* <span className="whatsnew-card-badge">{item.tag}</span> */}
                </div>

                <div className="whatsnew-card-body">
                  <div className="whatsnew-card-meta">
                    <span className="whatsnew-meta-date">
                      <FaCalendarAlt className="meta-icon" />
                      {item.date}
                    </span>
                    <span className="whatsnew-meta-dot">•</span>
                    <span className="whatsnew-meta-cat">{item.category}</span>
                  </div>

                  <h2 className="whatsnew-card-title">{item.title}</h2>
                  <p className="whatsnew-card-summary">{item.summary}</p>

                  <div className="whatsnew-details-box">
                    <span className="whatsnew-details-heading">HIGHLIGHTS:</span>
                    <ul className="whatsnew-details-list">
                      {item.details.map((detail, dIdx) => (
                        <li key={dIdx}>
                          <FaCheckCircle className="detail-check-icon" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="whatsnew-card-footer">
                    <Link to="/inquiry" className="whatsnew-link-btn">
                      <span>Inquire About This Capability</span>
                      <FaArrowRight className="link-arrow" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TECH HIGHLIGHTS GRID */}
      <section className="whatsnew-tech-section">
        <div className="whatsnew-container">
          <div className="whatsnew-section-header">
            <span className="whatsnew-section-tag">CUTTING-EDGE TOOLSET</span>
            <h2 className="whatsnew-section-title">The Technology Powering Our Productions</h2>
            <p className="whatsnew-section-desc">
              We continually invest in the world&apos;s leading camera, audio, lighting, and streaming hardware so your production always looks and sounds peerless.
            </p>
          </div>

          <div className="whatsnew-tech-grid">
            {TECH_SPECS.map((spec, sIdx) => {
              const Icon = spec.icon;
              return (
                <div key={sIdx} className="whatsnew-tech-card">
                  <div className="whatsnew-tech-icon-wrap">
                    <Icon className="whatsnew-tech-icon" />
                  </div>
                  <h3 className="whatsnew-tech-title">{spec.title}</h3>
                  <p className="whatsnew-tech-desc">{spec.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. BOTTOM CTA */}
      <section className="whatsnew-cta-banner">
        <div className="whatsnew-container">
          <div className="whatsnew-cta-inner">
            <h2 className="whatsnew-cta-title">
              Put our modern equipment to work on your next project.
            </h2>
            <p className="whatsnew-cta-desc">
              Schedule a visit to our Ocala studio or speak with an experienced producer about equipment packages for your shoot.
            </p>
            <div className="whatsnew-cta-actions">
              <Link to="/inquiry" className="whatsnew-primary-btn">
                <span>Start Project Inquiry</span>
                <FaArrowRight className="btn-arrow" />
              </Link>
              <Link to="/contact" className="whatsnew-secondary-btn">
                <span>Visit Our Studio</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default WhatsNew;
