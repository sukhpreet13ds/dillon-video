import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaSearch,
  FaChevronDown,
  FaPhoneAlt,
  FaEnvelope,
  FaFileAlt,
  FaQuestionCircle
} from 'react-icons/fa';
import useScrollAnimation from '../hooks/useScrollAnimation';
import Footer from '../components/Footer';

const CATEGORIES = [
  'All Questions',
  'Pre-Production & Booking',
  'Pricing & Licensing',
  'Day of Shoot',
  'Post-Production & Delivery',
  'Drone & Streaming'
];

const FAQS_DATA = [
  {
    id: 1,
    category: 'Pre-Production & Booking',
    q: 'How far in advance should we book Dillon Video for a production?',
    a: 'For commercial shoots, corporate documentaries, and multi-camera events, we recommend booking 3 to 6 weeks in advance to allow adequate time for creative scripting, location scouting, and crew scheduling. However, for urgent broadcast remotes or sudden media coverage, our Ocala crews maintain fast-response capabilities and can often deploy on short notice based on availability.'
  },
  {
    id: 2,
    category: 'Pricing & Licensing',
    q: 'How do you price video and photography productions?',
    a: 'Every project is tailored to your exact deliverables. Pricing typically encompasses creative pre-production (scripting, storyboarding), day rates for specialized crew (directors, camera operators, gaffers, audio engineers), equipment packages (cinema cameras, lighting, drones, audio rigs), and post-production (editing, color grading, sound design, licensed music). We provide transparent, itemized proposals with zero hidden costs.'
  },
  {
    id: 3,
    category: 'Pricing & Licensing',
    q: 'Who owns the copyright and commercial rights to the final deliverables?',
    a: 'Upon full invoice completion, your company owns full, perpetual commercial usage rights to all edited video deliverables and final licensed photography. You are free to broadcast, stream, upload, and distribute them worldwide across any marketing channel. Raw footage archival packages and master hard drives are also available upon request.'
  },
  {
    id: 4,
    category: 'Day of Shoot',
    q: 'What is required from our team on the day of the shoot?',
    a: 'To maximize shooting efficiency, we recommend designating a single internal Point of Contact (POC) to assist with on-site building access, room clearance, and greeting interview participants. We handle all equipment load-in, lighting setup, audio placement, and direction. We provide a detailed shoot-day call sheet 48 hours prior so everyone knows the exact timeline.'
  },
  {
    id: 5,
    category: 'Post-Production & Delivery',
    q: 'What is the typical turnaround time for a finished video?',
    a: 'For standard corporate and commercial productions, the first draft (Version 1) is typically delivered via a private review link within 7 to 10 business days following the final shoot day. Two rounds of consolidated client feedback and revisions are included in all standard proposals. Rush delivery (48 to 72 hours) is available for time-sensitive announcements.'
  },
  {
    id: 6,
    category: 'Post-Production & Delivery',
    q: 'In what video formats and resolutions do you deliver?',
    a: 'We deliver primary masters in 4K UHD (3840x2160) and Full HD (1080p) in universal H.264 / H.265 MP4 formats, alongside ProRes 422 HQ archives. Upon request, we also deliver optimized 9:16 vertical cuts for Instagram Reels/TikTok, 1:1 square formats for LinkedIn/Facebook, and high-bitrate broadcast files with closed-captioning (CEA-608/708).'
  },
  {
    id: 7,
    category: 'Drone & Streaming',
    q: 'Are your aerial drone operators licensed and fully insured?',
    a: 'Yes. All Dillon Video drone pilots hold valid FAA Part 107 Commercial Remote Pilot Certifications and possess FAA night and controlled airspace authorizations. Furthermore, we carry comprehensive $5M aviation and general liability insurance policies, and we handle all airspace filings directly with local ATC towers.'
  },
  {
    id: 8,
    category: 'Drone & Streaming',
    q: 'What internet speed is required for a live streaming production?',
    a: 'For standard HD/4K live streaming, an upload speed of at least 15 to 25 Mbps is ideal. However, Dillon Video brings bonded multi-carrier cellular hardware (combining AT&T, Verizon, and T-Mobile signals simultaneously) and satellite failover, allowing us to broadcast live even from remote fields, equestrian farms, and venues without reliable local Wi-Fi.'
  },
  {
    id: 9,
    category: 'Pre-Production & Booking',
    q: 'Can Dillon Video travel for productions outside of Florida?',
    a: 'Yes! While our headquarters and studios are in Ocala, Florida, we travel extensively across the continental United States and internationally. Our fly-pack gear systems are engineered to travel on commercial flights without compromising on cinema-grade quality. Our past productions have taken us to Africa, Tahiti, Central America, and throughout the Caribbean.'
  }
];

const HELP_CARDS = [
  {
    icon: FaFileAlt,
    title: 'Project Inquiry',
    desc: 'Ready to start a new project? Fill out our detailed inquiry form for a prompt proposal.',
    link: '/inquiry',
    linkText: 'Submit Inquiry'
  },
  {
    icon: FaPhoneAlt,
    title: 'Producer Hotline',
    desc: 'Prefer to talk through your project live? Speak directly with our executive producers.',
    link: 'tel:3526200686',
    linkText: '(352) 620-0686'
  },
  {
    icon: FaEnvelope,
    title: 'General Contact',
    desc: 'Have a question about studio visits, invoices, or partnerships? Send us a direct message.',
    link: '/contact',
    linkText: 'Contact Us'
  }
];

const HelpCenter = () => {
  useScrollAnimation();
  const [activeCategory, setActiveCategory] = useState('All Questions');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (id) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  const filteredFaqs = FAQS_DATA.filter((faq) => {
    const matchesCategory = activeCategory === 'All Questions' || faq.category === activeCategory;
    const matchesSearch = faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          faq.a.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="help-page-main">
      {/* 1. HERO SECTION */}
      <section className="help-hero-section">
        <div className="help-container">
          <nav className="help-breadcrumb" aria-label="Breadcrumb">
            <Link to="/" className="help-breadcrumb-link">HOME</Link>
            <span className="help-breadcrumb-sep">/</span>
            <span className="help-breadcrumb-active">HELP CENTER</span>
          </nav>

          <div className="help-hero-content animate-on-scroll" data-animation="animate__fadeInUp">
            <span className="help-hero-tag">CLIENT RESOURCES &amp; FAQ</span>
            <h1 className="help-hero-title">
              How can we help?
              <span className="help-hero-title-italic"> Everything you need to know.</span>
            </h1>
            <p className="help-hero-intro">
              Find transparent answers about our production workflows, equipment specifications, turnaround timelines, licensing, and day-of-shoot preparation.
            </p>

            {/* Search Input Box */}
            <div className="help-search-box">
              <FaSearch className="help-search-icon" />
              <input
                type="text"
                placeholder="Search topics (e.g. pricing, drone, turnaround, formats)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="help-search-input"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="help-search-clear-btn"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="help-filter-bar animate-on-scroll" data-animation="animate__fadeInUp">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`help-filter-pill ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. FAQS LIST SECTION */}
      <section className="help-faq-section">
        <div className="help-container">
          <div className="help-faq-header">
            <h2 className="help-faq-heading">
              {activeCategory === 'All Questions' ? 'Frequently Asked Questions' : activeCategory}
            </h2>
            <span className="help-faq-count">Showing {filteredFaqs.length} answers</span>
          </div>

          <div className="help-faq-list">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq) => {
                const isOpen = openFaq === faq.id;
                return (
                  <div key={faq.id} className={`help-faq-card ${isOpen ? 'open' : ''}`}>
                    <button
                      type="button"
                      className="help-faq-question-btn"
                      onClick={() => toggleFaq(faq.id)}
                      aria-expanded={isOpen}
                    >
                      <div className="help-faq-q-left">
                        <FaQuestionCircle className="help-faq-q-icon" />
                        <span className="help-faq-q-text">{faq.q}</span>
                      </div>
                      <FaChevronDown className={`help-faq-chevron ${isOpen ? 'rotated' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="help-faq-answer-wrap">
                        <p className="help-faq-answer-text">{faq.a}</p>
                        <span className="help-faq-category-tag">{faq.category}</span>
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="help-no-results">
                <p>No matching questions found for &ldquo;{searchQuery}&rdquo;.</p>
                <button
                  type="button"
                  onClick={() => { setSearchQuery(''); setActiveCategory('All Questions'); }}
                  className="help-reset-search-btn"
                >
                  Reset Search &amp; View All Questions
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. QUICK ASSISTANCE CARDS */}
      <section className="help-cards-section">
        <div className="help-container">
          <div className="help-cards-header">
            <span className="help-cards-tag">DIRECT ASSISTANCE</span>
            <h2 className="help-cards-title">Need direct assistance from our team?</h2>
          </div>

          <div className="help-cards-grid">
            {HELP_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div key={idx} className="help-support-card">
                  <div className="help-support-icon-wrap">
                    <Icon className="help-support-icon" />
                  </div>
                  <h3 className="help-support-title">{card.title}</h3>
                  <p className="help-support-desc">{card.desc}</p>
                  {card.link.startsWith('tel:') ? (
                    <a href={card.link} className="help-support-link">
                      <span>{card.linkText}</span>
                      <FaArrowRight className="link-arrow" />
                    </a>
                  ) : (
                    <Link to={card.link} className="help-support-link">
                      <span>{card.linkText}</span>
                      <FaArrowRight className="link-arrow" />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. BOTTOM CTA */}
      <section className="help-cta-banner">
        <div className="help-container">
          <div className="help-cta-inner">
            <h2 className="help-cta-title">
              Didn&apos;t find what you&apos;re looking for?
            </h2>
            <p className="help-cta-desc">
              Every production is unique. Connect with Jeff Dillon or Clinton Grubbs to discuss custom setups, dates, or technical questions.
            </p>
            <div className="help-cta-actions">
              <Link to="/inquiry" className="help-primary-btn">
                <span>Start a Project Inquiry</span>
                <FaArrowRight className="btn-arrow" />
              </Link>
              <Link to="/contact" className="help-secondary-btn">
                <span>Contact Our Office</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default HelpCenter;
