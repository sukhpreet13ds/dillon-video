import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaQuoteLeft, FaTrophy, FaCheckCircle, FaGlobe, FaPlay } from 'react-icons/fa';
import useScrollAnimation from '../hooks/useScrollAnimation';
import Footer from '../components/Footer';

import multiThumb from '../assets/multi-thumbnail.avif';
import brandThumb from '../assets/brand-thumbnail.jpg';
import thumpThumb from '../assets/thump.webp';
import stagingThumb from '../assets/staging-thumbnail.png';
import droneThumb from '../assets/drone-thumbnail.webp';
import corporateThumb from '../assets/corporate-thumbnail.png';

import logo1 from '../assets/logo1.svg';
import logo2 from '../assets/logo2.svg';
import logo3 from '../assets/logo3.svg';
import logo4 from '../assets/logo4.svg';
import logo5 from '../assets/logo5.svg';
import logo6 from '../assets/logo6.png';

const CATEGORIES = [
  'All Stories',
  'Live Broadcast',
  'Brand Storytelling',
  'Corporate Events',
  'Commercial & Drone'
];

const STORIES_DATA = [
  {
    id: 'obs-thoroughbred-auction',
    category: 'Live Broadcast',
    client: "Ocala Breeders' Sales (OBS)",
    tagline: 'PREMIER EQUINE AUCTION BROADCAST',
    title: 'Broadcasting Premier Thoroughbred Auctions to Global High-Stakes Buyers in Real Time',
    image: corporateThumb,
    stats: [
      { label: 'Countries Reached', value: '35+' },
      { label: 'Live Bidding Volume', value: '$75M+' },
      { label: 'Broadcast Uptime', value: '100%' }
    ],
    excerpt: 'How Dillon Video deployed a multi-camera fiber optic control system to broadcast high-intensity equine auctions with sub-second latency and uncompressed 4K video feeds.',
    challenge: 'Broadcasting live auctions requires zero room for error: bids occur in milliseconds and millions of dollars exchange hands simultaneously on-site and across international digital streams.',
    solution: 'Engineered an 8-camera synchronized fiber-optic switching setup, dedicated slow-motion instant replays for prospective buyers, and redundant bonded cellular satellite streams.',
    quote: 'Dillon Video has been our trusted broadcast partner for years. Their technical precision and calm under live pressure is why our global auctions run without a hitch.',
    author: 'OBS Executive Team'
  },
  {
    id: 'phillips-cjdr-storytelling',
    category: 'Brand Storytelling',
    client: 'Phillips CJDR',
    tagline: 'AUTOMOTIVE BRAND CINEMATOGRAPHY',
    title: 'Transforming Automotive Commercials into Cinematic Local Legend Narratives',
    image: brandThumb,
    stats: [
      { label: 'Video Engagement', value: '4.2x' },
      { label: 'Showroom Inquiries', value: '+38%' },
      { label: 'Broadcast Runs', value: '120+' }
    ],
    excerpt: 'Moving away from generic car dealer pitches into character-driven films that celebrate craftsmanship, community loyalty, and the freedom of the open road.',
    challenge: 'Cutting through regional automotive advertising noise with meaningful creative that builds long-term prestige rather than short-term price fatigue.',
    solution: 'Produced a series of cinematic broadcast spots featuring custom-built vintage vehicles, natural Florida landscapes, and authentic customer journeys.',
    quote: 'Our showroom traffic reached historic highs after launching the campaign. Customers routinely mention the quality and heart of our commercials.',
    author: 'Marketing Director, Phillips CJDR'
  },
  {
    id: 'wec-corporate-summit',
    category: 'Corporate Events',
    client: 'World Equestrian Center Annual Summit',
    tagline: 'LARGE-SCALE STAGING & MULTI-ROOM HYBRID EVENT',
    title: 'Flawless Staging, Dynamic Lighting & Global Livestream for 4,000+ Keynote Attendees',
    image: stagingThumb,
    stats: [
      { label: 'In-Person Attendees', value: '4,000+' },
      { label: 'Virtual Stream Viewers', value: '18,500' },
      { label: 'Keynote Speakers', value: '24' }
    ],
    excerpt: 'Engineering concert-grade acoustic line-arrays, dynamic LED stage wash, and hybrid interactive Q&A feeds across three simultaneous convention arenas.',
    challenge: 'A massive indoor arena space with echo reverberations that risked muddying speaker speeches and degrading remote audience audio quality.',
    solution: 'Designed an acoustic-mapped sound reinforcement grid, calibrated digital frequency microphone systems, and dual synchronized robotic cameras.',
    quote: 'From keynote transitions to the closing musical performance, Dillon Video delivered absolute production perfection.',
    author: 'Event Director, World Equestrian Center'
  },
  {
    id: 'twisted-garage-commercial',
    category: 'Commercial & Drone',
    client: 'Twisted Garage Florida',
    tagline: 'HIGH-OCTANE COMMERCIAL PRODUCTION',
    title: 'Capturing Raw Horsepower: Hyper-Detailed Craftsmanship in Custom Hot Rods',
    image: thumpThumb,
    stats: [
      { label: 'Social Impressions', value: '1.2M+' },
      { label: 'Watch Completion Rate', value: '78%' },
      { label: 'Client Orders Booked', value: '18 Mos' }
    ],
    excerpt: 'Combining high-speed tracking shots, macro lens detail of chrome engines, and ground-shaking directional audio design to showcase custom automotive artistry.',
    challenge: 'Capturing the sensory intensity of high-revving engines and intricate paint finishes that usually get compressed or washed out in standard video.',
    solution: 'Shot with high-dynamic-range cinema sensors, custom macro lighting rigs, and multi-track audio capture with microphones mounted inside the engine bay and exhaust.',
    quote: 'The video captured the soul of our builds in a way photographs never could. It expanded our customer waiting list by over a year.',
    author: 'Lead Fabricator, Twisted Garage'
  },
  {
    id: 'discovery-remote-aerial',
    category: 'Commercial & Drone',
    client: 'National Broadcast Feature / Discovery',
    tagline: 'FAA-CERTIFIED CINEMATIC AERIAL OPERATIONS',
    title: 'High-Altitude 4K Aerial Cinematography Across Remote Florida Wetlands & Preserves',
    image: droneThumb,
    stats: [
      { label: 'Airtime Logged', value: '65+ Hrs' },
      { label: 'FAA Waivers Granted', value: '100%' },
      { label: 'Broadcast Quality', value: 'ProRes RAW' }
    ],
    excerpt: 'Navigating dense canopy, challenging weather, and wildlife buffers to deliver breathtaking high-resolution aerial perspectives for national television.',
    challenge: 'Capturing wildlife and conservation efforts in inaccessible swampland under tight environmental restrictions and dynamic wind conditions.',
    solution: 'Deployed dual-operator heavy-lift cinema drones with long-range telephoto lenses, operating under full FAA Part 107 emergency and night waivers.',
    quote: 'Dillon Video is our first call whenever we have demanding Florida aerial shoots. Professional, safe, and artistically extraordinary.',
    author: 'Field Producer, National Broadcast Network'
  },
  {
    id: 'first-responders-documentary',
    category: 'Brand Storytelling',
    client: 'Ocala Fire Rescue & Marion County',
    tagline: 'EMOTIONAL COMMUNITY DOCUMENTARY',
    title: 'Behind the Sirens: An Intimate Portrait of Bravery, Preparedness & Community Care',
    image: multiThumb,
    stats: [
      { label: 'Recruitment Inquiries', value: '+140%' },
      { label: 'Community Views', value: '350K+' },
      { label: 'Awards Won', value: '2 Regional' }
    ],
    excerpt: 'An unscripted, deeply moving multi-part video series documenting the emotional weight, camaraderie, and rigorous training of emergency first responders.',
    challenge: 'Filming inside live training burns and emergency dispatch centers with minimal crew footprint without interfering with mission-critical operations.',
    solution: 'Utilized compact cinema rigs, low-light prime lenses, and discreet wireless lavaliers to capture raw, authentic emotional moments without staging.',
    quote: 'This film changed how our community perceives the men and women who serve them. It has become our standard recruitment and orientation centerpiece.',
    author: 'Department Chief, Marion County'
  }
];

const CLIENT_LOGOS = [
  { src: logo1, alt: "OBS - Ocala Breeders' Sales Company" },
  { src: logo2, alt: "Phillips CJDR" },
  { src: logo3, alt: "OcalaBets" },
  { src: logo4, alt: "Marion County Sheriff" },
  { src: logo5, alt: "Twisted Garage" },
  { src: logo6, alt: "Ocala Fire Rescue" }
];

const CustomerStories = () => {
  useScrollAnimation();
  const [activeCategory, setActiveCategory] = useState('All Stories');

  const filteredStories = activeCategory === 'All Stories'
    ? STORIES_DATA
    : STORIES_DATA.filter((s) => s.category === activeCategory);

  return (
    <main className="stories-page-main">
      {/* 1. HERO SECTION */}
      <section className="stories-hero-section">
        <div className="stories-container">
          <nav className="stories-breadcrumb" aria-label="Breadcrumb">
            <Link to="/" className="stories-breadcrumb-link">HOME</Link>
            <span className="stories-breadcrumb-sep">/</span>
            <span className="stories-breadcrumb-active">CUSTOMER STORIES</span>
          </nav>

          <div className="stories-hero-content animate-on-scroll" data-animation="animate__fadeInUp">
            <span className="stories-hero-tag">PROOF OF CRAFT</span>
            <h1 className="stories-hero-title">
              Real clients.
              <span className="stories-hero-title-italic">Transformative results.</span>
            </h1>
            <p className="stories-hero-intro">
              From global equine auctions and national broadcast features to local community staples, explore how our collaborative approach solves complex production challenges and elevates brand authority.
            </p>
          </div>

          {/* Metric Highlights Pill Row */}
          <div className="stories-metrics-row animate-on-scroll" data-animation="animate__fadeInUp">
            <div className="stories-metric-badge">
              <FaTrophy className="metric-badge-icon" />
              <span>40+ Years of Production Craft</span>
            </div>
            <div className="stories-metric-badge">
              <FaCheckCircle className="metric-badge-icon" />
              <span>15+ Telly Awards Won</span>
            </div>
            <div className="stories-metric-badge">
              <FaGlobe className="metric-badge-icon" />
              <span>99.9% Live Broadcast Reliability</span>
            </div>
            <div className="stories-metric-badge">
              <FaPlay className="metric-badge-icon" />
              <span>500+ Cinematic Projects Delivered</span>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="stories-filter-bar animate-on-scroll" data-animation="animate__fadeInUp">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`stories-filter-pill ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. CASE STUDIES GRID */}
      <section className="stories-grid-section">
        <div className="stories-container">
          <div className="stories-cards-grid">
            {filteredStories.map((story) => (
              <article key={story.id} className="story-card">
                {/* Media Image */}
                <div className="story-card-media-wrap">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="story-card-img"
                    loading="lazy"
                  />
                  {/* <span className="story-card-category-badge">{story.category}</span> */}
                </div>

                {/* Content */}
                <div className="story-card-body">
                  <div className="story-card-client-tag">
                    <span>{story.client}</span>
                    <span className="story-card-tagline">• {story.tagline}</span>
                  </div>

                  <h2 className="story-card-title">{story.title}</h2>
                  <p className="story-card-excerpt">{story.excerpt}</p>

                  {/* Impact Stats */}
                  <div className="story-stats-grid">
                    {story.stats.map((stat, i) => (
                      <div key={i} className="story-stat-item">
                        <span className="story-stat-value">{stat.value}</span>
                        <span className="story-stat-label">{stat.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Challenge & Solution Accordion Box */}
                  <div className="story-breakdown-box">
                    <div className="story-breakdown-item">
                      <span className="story-breakdown-title">THE CHALLENGE:</span>
                      <p className="story-breakdown-text">{story.challenge}</p>
                    </div>
                    <div className="story-breakdown-item">
                      <span className="story-breakdown-title">OUR SOLUTION:</span>
                      <p className="story-breakdown-text">{story.solution}</p>
                    </div>
                  </div>

                  {/* Client Quote */}
                  <div className="story-quote-box">
                    <FaQuoteLeft className="story-quote-icon" />
                    <p className="story-quote-text">&ldquo;{story.quote}&rdquo;</p>
                    <span className="story-quote-author">&mdash; {story.author}</span>
                  </div>

                  <div className="story-card-footer">
                    <Link to="/inquiry" className="story-cta-btn">
                      <span>Start a Similar Project</span>
                      <FaArrowRight className="story-cta-arrow" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CLIENT LOGOS SECTION */}
      <section className="stories-logos-section">
        <div className="stories-container">
          <span className="stories-logos-tag">TRUSTED BY INDUSTRY LEADERS</span>
          <div className="stories-logos-grid">
            {CLIENT_LOGOS.map((logo, index) => (
              <div key={index} className="stories-logo-item">
                <img src={logo.src} alt={logo.alt} className="stories-logo-img" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BOTTOM CTA BANNER */}
      <section className="stories-cta-section">
        <div className="stories-container">
          <div className="stories-cta-box">
            <span className="stories-cta-tag">LET&apos;S COLLABORATE</span>
            <h2 className="stories-cta-title">
              Ready to write your next
              <span className="stories-cta-title-italic"> success story?</span>
            </h2>
            <p className="stories-cta-desc">
              Whether you need live broadcast switching, a cinematic commercial, or full-scale event staging, our Ocala crews are ready to elevate your story.
            </p>
            <div className="stories-cta-actions">
              <Link to="/inquiry" className="stories-primary-btn">
                <span>Start a Project Inquiry</span>
                <FaArrowRight className="btn-arrow" />
              </Link>
              <a href="tel:3526200686" className="stories-secondary-btn">
                <span>Call (352) 620-0686</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default CustomerStories;
