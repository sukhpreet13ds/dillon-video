import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaArrowRight, 
  FaCheckCircle, 
  FaAward, 
  FaPhoneAlt,
  FaCalendarAlt
} from 'react-icons/fa';
import useScrollAnimation from '../hooks/useScrollAnimation';
import Footer from '../components/Footer';

import jeffImg from '../assets/jeff.jpg';
import thomasImg from '../assets/thomas.jpg';
import clintonImg from '../assets/clinton.jpg';
import faithImg from '../assets/faith.png';
import kristinaImg from '../assets/kristina.jpg';
import tylerImg from '../assets/tyler.jpg';

const TEAM_MEMBERS = [
  {
    id: 'jeff-dillon',
    name: 'Jeff Dillon',
    shortRole: 'CEO & CFO',
    fullRole: 'CEO & CFO (Videographer, Photographer)',
    experience: '45+ YRS EXPERIENCE',
    image: jeffImg,
    bio: 'Jeff Dillon launched a career in broadcast and video production in 1985. He’s since grown Dillon Media Group into a trusted name in Ocala, supporting local leaders and businesses with high-impact video and media solutions. While he’s traveled around the globe to follow his passion for film, today, Jeff and his wife, Debbie, enjoy time with their family and are often found working on their latest building project.',
    highlights: [
      'Over 40 years of commercial & broadcast cinematography',
      'Winner of more than 15 national Telly Awards',
      'Former photojournalist for ABC & NBC Florida affiliates'
    ]
  },
  {
    id: 'thomas-ready',
    name: 'Thomas (TJ) Ready',
    shortRole: 'OPERATIONS DIRECTOR',
    fullRole: 'DIRECTOR OF OPERATIONS (Videographer, Photographer)',
    experience: '15+ YRS EXPERIENCE',
    image: thomasImg,
    bio: 'Thomas ‘TJ’ Ready has been learning the ropes from Jeff Dillon since 2010, coming to lead some of DMG’s most ambitious productions. As Operations Manager, he oversees everything from on-site shoots to guiding clients through scripts and strategy. When he’s not in production mode, TJ is likely coaching baseball, at a board meeting, or off on a family adventure.',
    highlights: [
      'Multi-camera live switching & arena staging lead',
      'Client strategy, scripting & production scheduling',
      'Advanced field audio & lighting grip coordination'
    ]
  },
  {
    id: 'clinton-grubbs',
    name: 'Clinton Grubbs',
    shortRole: 'MARKETING DIRECTOR',
    fullRole: 'DIRECTOR OF MARKETING (Digital Marketing, Web Design)',
    experience: '15+ YRS IN MEDIA',
    image: clintonImg,
    bio: 'Clinton Grubbs has been with Dillon Media Group since 2020. As Marketing Director, he leads efforts including brand strategy, campaign development, and web design—working closely with clients to find solutions that fit their goals. Outside the office, he’s heavily involved in the community, cooking in the kitchen, or diving into the next DIY project.',
    highlights: [
      'Digital campaign planning & ROI-focused distribution',
      'Custom website architecture & brand positioning',
      'Community media leadership & client partnership strategy'
    ]
  },
  {
    id: 'faith-dominie',
    name: 'Faith Dominie',
    shortRole: 'MARKETING ASST. DIRECTOR',
    fullRole: 'ASSISTANT DIRECTOR OF MARKETING (Assistant Director, Project Management)',
    experience: '10+ YRS EXPERIENCE',
    image: faithImg,
    bio: 'Faith Dominie joined Dillon Media Group in December of 2024. As Assistant Director of Marketing, she manages our day-to-day projects while also serving as a content creator specializing in ad materials and website copy. When she isn’t writing, she’s spending time with her family, at the YMCA, or in the garden.',
    highlights: [
      'Commercial advertising copywriting & script development',
      'Ghostwriting for #1 Amazon best-selling publications',
      'Day-to-day client editorial workflow & project management'
    ]
  },
  {
    id: 'kristina-ackerman',
    name: 'Kristina Ackerman',
    shortRole: 'BRAND DEVELOPMENT DIRECTOR',
    fullRole: 'DIRECTOR OF BRAND DEVELOPMENT (Brand Development, Project Management)',
    experience: '20+ YRS EXPERIENCE',
    image: kristinaImg,
    bio: 'Kristina Ackerman has been part of Dillon Media Group since February of 2021. She leads our graphic design and visual branding efforts, creating the core identity elements that bring our clients’ stories to life across print and digital platforms. When she’s not designing, Kristina’s likely on the water with her family or spending a weekend at a local event.',
    highlights: [
      'Brand identity systems, typography & vector design',
      'Cross-platform graphic design for print & high-res digital',
      'Executive creative direction & brand style consistency'
    ]
  },
  {
    id: 'tyler-bell',
    name: 'Tyler Bell',
    shortRole: 'TECHNICAL DIRECTOR',
    fullRole: 'TECHNICAL DIRECTOR',
    experience: '7+ YRS EXPERIENCE',
    image: tylerImg,
    bio: 'Tyler Bell joined Dillon Media Group in May of 2022. As Technical Director, he helps produce and direct photo and video content in our studio and on location. He plays an important role in making sure each project is captured with creativity and care. Outside the studio, Tyler enjoys spending time at home and cooking for his family.',
    highlights: [
      'Studio soundstage technical operations & rigging',
      'On-location camera operation & live broadcast tech',
      'Equipment quality control & color-calibrated monitoring'
    ]
  }
];

const OurPeople = () => {
  useScrollAnimation();
  const [activeIndex, setActiveIndex] = useState(0);

  const activeMember = TEAM_MEMBERS[activeIndex] || TEAM_MEMBERS[0];

  return (
    <div className="people-page">
      {/* Hero / Breadcrumb Section */}
      <section className="people-hero-section">
        <div className="people-container">
          <div className="people-breadcrumb">
            <Link to="/">HOME</Link>
            <span className="breadcrumb-separator">/</span>
            <Link to="/about">ABOUT</Link>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">OUR PEOPLE</span>
          </div>

          <div className="people-hero-header">
            <span className="people-eyebrow">
              <FaAward className="eyebrow-icon" /> THE TEAM BEHIND THE PICTURE
            </span>
            <h1 className="people-hero-title">Our People</h1>
            <p className="people-hero-subtitle">
              Experienced people. A hands-on approach. Meet the dedicated directors, cinematographers, and brand strategists behind Dillon Video.
            </p>
          </div>
        </div>
      </section>

      {/* Main Two-Column Split Layout */}
      <section className="people-body-section">
        <div className="people-container people-grid-layout">
          {/* Left Column: Team Members Roster */}
          <div className="people-roster-column">
            <div className="people-roster-header">
              <h2 className="people-roster-heading">
                Built by leaders who understand the profession
              </h2>
              <p className="people-roster-hint">
                Select a team member to explore their background, industry tenure, and production leadership.
              </p>
            </div>

            {/* Roster List (Vertical on Desktop, Horizontal on Mobile) */}
            <div className="people-list" role="tablist" aria-label="Team member selector">
              {TEAM_MEMBERS.map((member, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={member.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`person-detail-${member.id}`}
                    className={`people-list-item ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveIndex(idx)}
                  >
                    <div className="people-avatar-wrapper">
                      <img
                        src={member.image}
                        alt={member.name}
                        className={`people-avatar-img ${isActive ? 'active-img' : 'inactive-img'}`}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="people-item-info">
                      <h3 className="people-item-name">{member.name}</h3>
                      <p className="people-item-role">{member.shortRole}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Active Member Detail */}
          <div className="people-detail-column" id={`person-detail-${activeMember.id}`}>
            {/* Top Intro Paragraph (as in reference screenshot) */}
            <div className="people-detail-lead-intro">
              <p>
                Our team brings decades of experience in broadcast television, commercial cinematography, sound engineering, and visual branding. Together, we&rsquo;re designing productions that are intelligent, connected, and human-centered.
              </p>
            </div>

            {/* Active Person Detail Card */}
            <div className="people-detail-card" key={activeMember.id}>
              <div className="people-detail-badge-row">
                <span className="people-exp-badge">
                  <FaCalendarAlt className="badge-icon" /> {activeMember.experience}
                </span>
                <span className="people-firm-tag">DILLON MEDIA GROUP</span>
              </div>

              <h2 className="people-detail-name">{activeMember.name}</h2>
              <p className="people-detail-fullrole">{activeMember.fullRole}</p>

              <div className="people-detail-bio-box">
                <p className="people-detail-bio-text">{activeMember.bio}</p>
              </div>

              {/* Key Contributions & Core Capabilities */}
              <div className="people-highlights-box">
                <span className="highlights-label">CORE CAPABILITIES & FOCUS</span>
                <ul className="people-highlights-list">
                  {activeMember.highlights.map((h, hIdx) => (
                    <li key={hIdx}>
                      <FaCheckCircle className="highlight-icon" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="people-action-row">
                <Link to="/inquiry" className="people-inquire-btn">
                  <span>Work With {activeMember.name.split(' ')[0]} & Our Team</span>
                  <FaArrowRight />
                </Link>
                <a href="tel:3526200686" className="people-phone-link">
                  <FaPhoneAlt />
                  <span>(352) 620-0686</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="people-cta-section">
        <div className="people-container">
          <div className="people-cta-box">
            <span className="people-cta-eyebrow">READY TO COLLABORATE?</span>
            <h2 className="people-cta-title">
              Let&rsquo;s talk about your next production.
            </h2>
            <p className="people-cta-desc">
              From high-impact branding films to live multi-camera broadcasts and drone cinematography, our Ocala crews are ready to bring your vision to life.
            </p>
            <div className="people-cta-actions">
              <Link to="/inquiry" className="people-btn-primary">
                <span>Start a Project Inquiry</span>
                <FaArrowRight />
              </Link>
              <Link to="/contact" className="people-btn-secondary">
                <span>Contact Our Office</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default OurPeople;
