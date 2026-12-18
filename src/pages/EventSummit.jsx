import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaVideo,
  FaVolumeUp,
  FaLightbulb,
  FaBroadcastTower,
  FaCheckCircle,
  FaChevronDown
} from 'react-icons/fa';
import useScrollAnimation from '../hooks/useScrollAnimation';
import Footer from '../components/Footer';

import stagingThumb from '../assets/staging-thumbnail.png';

const CAPABILITIES = [
  {
    icon: FaLightbulb,
    title: 'Intelligent Lighting & Truss Rigging',
    subtitle: 'THEATRICAL IMPACT MEETS BROADCAST PRECISION',
    desc: 'From dynamic moving heads and warm stage wash to custom branded gobos, we engineer lighting designs that look phenomenal in person and are color-calibrated for high-definition broadcast sensors.'
  },
  {
    icon: FaVideo,
    title: 'Multi-Camera 4K Live Switching',
    subtitle: 'BROADCAST DIRECTING WITH SUB-SECOND CUES',
    desc: 'Deploying synchronized fiber-optic chains, robotic PTZ cameras, handheld stage operators, and live production switchers for seamless multi-angle coverage and instantaneous digital replays.'
  },
  {
    icon: FaVolumeUp,
    title: 'Acoustic Line-Array Pro Audio',
    subtitle: 'CRYSTAL-CLEAR SPEECH & BALANCED ROOM PRESSURE',
    desc: 'Acoustically mapped sound reinforcement ensures every attendee in the front row or the back corner hears flawless vocal presence without microphone feedback, room echo, or uneven dead zones.'
  },
  {
    icon: FaBroadcastTower,
    title: 'Bonded Global Live Streaming',
    subtitle: 'UNCOMPRESSED TRANSMISSION WITH ZERO DROPOUTS',
    desc: 'Enterprise multi-network bonded cellular uplinks, dual-redundant encoders, and custom branded video player embeds capable of supporting thousands of simultaneous worldwide attendees.'
  }
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Site Survey & Engineering',
    desc: 'We inspect venue dimensions, power drops, acoustic reflections, and internet connectivity, drafting 3D CAD stage maps and signal routing diagrams.'
  },
  {
    step: '02',
    title: 'Rigging, Sound Check & Cues',
    desc: 'Our Florida crews rig trusses, calibrate color temperatures, balance line arrays, and conduct cue-to-cue rehearsals with keynote speakers and technical teams.'
  },
  {
    step: '03',
    title: 'Live Show Direction',
    desc: 'During the summit, our director, technical switcher, audio engineer, and camera operators execute in lockstep to keep audiences captivated.'
  },
  {
    step: '04',
    title: 'Instant Cloud Master Delivery',
    desc: 'Receive master recorded archives, full session recordings, executive highlight reels, and bite-sized social clips formatted for post-event marketing.'
  }
];

const PACKAGES = [
  {
    badge: 'CONFERENCES & KEYNOTES',
    title: 'Executive Keynote Package',
    idealFor: 'Annual corporate summits, shareholder meetings, brand reveals (100–1,500 attendees)',
    features: [
      'Multi-camera 4K setup with director and dedicated switcher',
      'Dual wireless lavalier & handheld microphones with acoustic tuning',
      'Intelligent stage wash lighting calibrated for cameras & in-room viewing',
      'Confidence monitors, presenter clickers & slide management',
      'Live stream to YouTube, LinkedIn, or custom private enterprise portal',
      'Same-day edited keynote video cuts for social media'
    ]
  },
  {
    badge: 'ARENA & CONVENTION SCALE',
    title: 'Arena & Convention Scale',
    idealFor: 'Multi-day trade summits, equine auctions, conventions (1,000–5,000+ attendees)',
    features: [
      'Up to 12 synchronized 4K cameras including jib cranes and robotic PTZs',
      'Concert-grade suspended line-array audio system with Dante networking',
      'Heavy-duty truss stage lighting and dynamic moving beam effects',
      'Multi-room breakout audio/video distribution and live feed routing',
      'Satellite bonded cellular broadcast trailer with zero stream dropouts',
      'On-site video editors providing daily sizzle reels and social assets'
    ]
  },
  {
    badge: 'HYBRID & DIGITAL SUMMITS',
    title: 'Hybrid Interactive Summit',
    idealFor: 'Global hybrid summits connecting in-person audiences with remote worldwide delegates',
    features: [
      'Two-way interactive virtual attendee audio and video integration',
      'Dedicated remote presenter return video and audio teleprompting',
      'Custom branded stream portal with live polling and audience Q&A',
      'Full uncompressed ISO recording of every camera angle',
      'Redundant multi-CDN cloud distribution with backup failover',
      'Dedicated technical chat support for remote keynote contributors'
    ]
  }
];

const FAQS = [
  {
    q: 'How far in advance do we need to book our event or summit production?',
    a: 'For major annual summits and large-scale multi-camera conferences, we recommend reserving your dates 2 to 6 months in advance. However, our Ocala-based production teams maintain dedicated fly-packs and can accommodate shorter timelines based on calendar availability.'
  },
  {
    q: 'Do you provide our speakers with confidence monitors and slide coordination?',
    a: 'Yes. We provide complete DSM (Downstage Monitors), presenter clickers, teleprompters, timer countdown clocks, and seamless graphics switching (Keynote, PowerPoint, and video roll-ins) with dedicated backup laptops.'
  },
  {
    q: 'What happens if venue internet fails during a live broadcast?',
    a: 'We never rely solely on venue internet. Our broadcast trailer and mobile flight packs utilize bonded multi-SIM cellular uplinks (combining multiple carriers simultaneously) alongside satellite failover to guarantee uninterrupted livestreaming.'
  },
  {
    q: 'Can you handle multiple breakout rooms in addition to the main keynote stage?',
    a: 'Absolutely. We routinely handle multi-room convention spaces with centralized master control, individual room recording pods, and unified audio distribution across the facility.'
  }
];

const EventSummit = () => {
  useScrollAnimation();
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <main className="events-page-main">
      {/* 1. HERO SECTION */}
      <section className="events-hero-section">
        <div className="events-container">
          <nav className="events-breadcrumb" aria-label="Breadcrumb">
            <Link to="/" className="events-breadcrumb-link">HOME</Link>
            <span className="events-breadcrumb-sep">/</span>
            <span className="events-breadcrumb-active">EVENTS &amp; SUMMITS</span>
          </nav>

          <div className="events-hero-grid">
            <div className="events-hero-left animate-on-scroll" data-animation="animate__fadeInLeft">
              <span className="events-hero-tag">LIVE PRODUCTION &amp; STAGING</span>
              <h1 className="events-hero-title">
                Flawless execution.
                <span className="events-hero-title-italic">On the biggest stages.</span>
              </h1>
              <p className="events-hero-intro">
                High-stakes conventions, keynotes, and live broadcasts leave zero room for second takes. We engineer concert-grade staging, multi-camera switching, intelligent lighting, and seamless stream distribution for audiences of 50 to 5,000+.
              </p>

              <div className="events-hero-actions">
                <Link to="/inquiry" className="events-primary-btn">
                  <span>Schedule a Production Consult</span>
                  <FaArrowRight className="btn-arrow" />
                </Link>
                <a href="tel:3522292711" className="events-secondary-btn">
                  <span>Direct: (352) 229-2711</span>
                </a>
              </div>
            </div>

            <div className="events-hero-right animate-on-scroll" data-animation="animate__fadeInRight">
              <div className="events-hero-img-wrap">
                <img
                  src={stagingThumb}
                  alt="Live summit stage lighting and production"
                  className="events-hero-img"
                  loading="eager"
                />
                <div className="events-hero-badge">
                  <FaCheckCircle className="badge-icon" />
                  <span>Concert-Grade Staging &amp; 4K Broadcast</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CORE CAPABILITIES (4 Pillars) */}
      <section className="events-capabilities-section">
        <div className="events-container">
          <div className="events-section-header">
            <span className="events-section-tag">ENGINEERED FOR PERFECTION</span>
            <h2 className="events-section-title">Complete Live Event Production Capabilities</h2>
            <p className="events-section-desc">
              Every detail coordinated under one roof—eliminating vendor confusion and guaranteeing unified visual and acoustic excellence.
            </p>
          </div>

          <div className="events-capabilities-grid">
            {CAPABILITIES.map((cap, i) => {
              const Icon = cap.icon;
              return (
                <div key={i} className="events-capability-card">
                  <div className="events-capability-icon-wrap">
                    <Icon className="events-capability-icon" />
                  </div>
                  <span className="events-capability-subtitle">{cap.subtitle}</span>
                  <h3 className="events-capability-title">{cap.title}</h3>
                  <p className="events-capability-desc">{cap.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. WORKFLOW TIMELINE */}
      <section className="events-workflow-section">
        <div className="events-container">
          <div className="events-section-header">
            <span className="events-section-tag">HOW WE WORK</span>
            <h2 className="events-section-title">The Four-Phase Summit Production Process</h2>
          </div>

          <div className="events-workflow-grid">
            {WORKFLOW_STEPS.map((step) => (
              <div key={step.step} className="events-workflow-card">
                <div className="events-step-number">{step.step}</div>
                <h3 className="events-step-title">{step.title}</h3>
                <p className="events-step-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SUMMIT PACKAGES */}
      <section className="events-packages-section">
        <div className="events-container">
          <div className="events-section-header">
            <span className="events-section-tag">SCALABLE SOLUTIONS</span>
            <h2 className="events-section-title">Tailored Packages for Every Venue &amp; Scale</h2>
          </div>

          <div className="events-packages-grid">
            {PACKAGES.map((pkg, i) => (
              <div key={i} className="events-package-card">
                <div className="events-package-header">
                  <span className="events-package-badge">{pkg.badge}</span>
                  <h3 className="events-package-title">{pkg.title}</h3>
                  <p className="events-package-ideal">{pkg.idealFor}</p>
                </div>

                <ul className="events-package-features">
                  {pkg.features.map((feat, fIdx) => (
                    <li key={fIdx}>
                      <FaCheckCircle className="feat-check-icon" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="events-package-footer">
                  <Link to="/inquiry" className="events-package-btn">
                    <span>Inquire About This Package</span>
                    <FaArrowRight className="pkg-arrow" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ORGANIZER FAQ ACCORDION */}
      <section className="events-faq-section">
        <div className="events-container">
          <div className="events-faq-grid">
            <div className="events-faq-left">
              <span className="events-section-tag">COMMON QUESTIONS</span>
              <h2 className="events-section-title">Frequently Asked Questions for Event Organizers</h2>
              <p className="events-faq-intro">
                Have specific venue constraints or technical questions? Our production engineers are available to review your site specs.
              </p>
              <Link to="/contact" className="events-faq-contact-btn">
                <span>Talk with an Event Engineer</span>
                <FaArrowRight className="btn-arrow" />
              </Link>
            </div>

            <div className="events-faq-right">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className={`events-faq-item ${isOpen ? 'open' : ''}`}>
                    <button
                      type="button"
                      className="events-faq-question-btn"
                      onClick={() => toggleFaq(idx)}
                      aria-expanded={isOpen}
                    >
                      <span>{faq.q}</span>
                      <FaChevronDown className={`faq-chevron ${isOpen ? 'rotated' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="events-faq-answer">
                        <p>{faq.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. BOTTOM CTA */}
      <section className="events-cta-banner">
        <div className="events-container">
          <div className="events-cta-inner">
            <h2 className="events-cta-heading">
              Ready to elevate your next summit?
            </h2>
            <p className="events-cta-subtext">
              Let&apos;s map out your stage layout, lighting designs, and broadcast requirements today.
            </p>
            <div className="events-cta-actions">
              <Link to="/inquiry" className="events-primary-btn">
                <span>Request a Custom Quote</span>
                <FaArrowRight className="btn-arrow" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default EventSummit;
