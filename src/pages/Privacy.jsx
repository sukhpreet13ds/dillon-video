import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaShieldAlt, 
  FaLock, 
  FaPhoneAlt, 
  FaArrowRight, 
  FaCheckCircle 
} from 'react-icons/fa';
import useScrollAnimation from '../hooks/useScrollAnimation';
import Footer from '../components/Footer';

const SECTIONS = [
  { id: 'introduction', label: '1. Introduction & Scope' },
  { id: 'collection', label: '2. Information We Collect' },
  { id: 'usage', label: '3. How We Use Your Information' },
  { id: 'media-privacy', label: '4. Client Footage & Confidentiality' },
  { id: 'drone-filming', label: '5. Aerial Filming & FAA Compliance' },
  { id: 'third-party', label: '6. Third-Party Tools & Embeds' },
  { id: 'retention-security', label: '7. Data Storage & Security' },
  { id: 'your-rights', label: '8. Your Rights & Choices' },
  { id: 'contact', label: '9. Contact Information' }
];

const Privacy = () => {
  useScrollAnimation();
  const [activeSection, setActiveSection] = useState('introduction');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(SECTIONS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -30;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  return (
    <div className="legal-page">
      {/* Hero Header */}
      <section className="legal-hero-section">
        <div className="legal-container">
          <div className="legal-breadcrumb">
            <Link to="/">HOME</Link>
            <span className="breadcrumb-separator">/</span>
            <span>LEGAL</span>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">PRIVACY POLICY</span>
          </div>

          <div className="legal-hero-header">
            <span className="legal-eyebrow">
              <FaShieldAlt className="eyebrow-icon" /> DILLON VIDEO & FILM PRODUCTIONS, INC.
            </span>
            <h1 className="legal-hero-title">Privacy Policy</h1>
            <p className="legal-hero-subtitle">
              Effective Date: November 24, 2026 &bull; Ocala, Marion County, Florida
            </p>
          </div>

          <div className="legal-intro-banner">
            <p>
              At Dillon Video & Film Productions, Inc. (&ldquo;Dillon Video,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;), we take client confidentiality, creative rights, and data protection seriously. Since 1985, our commitment to professional storytelling has been built on mutual trust. This Privacy Policy details how we handle the personal information, production media, shoot specifications, and digital communications entrusted to us through our website and service engagements.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="legal-body-section">
        <div className="legal-container legal-grid-layout">
          {/* Sticky Navigation Sidebar */}
          <aside className="legal-sidebar">
            <div className="legal-sidebar-sticky">
              <div className="legal-toc-card">
                <span className="legal-toc-title">ON THIS PAGE</span>
                <nav className="legal-toc-nav" aria-label="Table of contents">
                  {SECTIONS.map((sec) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className={`legal-toc-link ${activeSection === sec.id ? 'active' : ''}`}
                      onClick={(e) => scrollToSection(e, sec.id)}
                    >
                      {sec.label}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Direct Help Callout */}
              <div className="legal-support-card">
                <span className="support-card-label">QUESTIONS?</span>
                <h4 className="support-card-title">Talk to Production</h4>
                <p className="support-card-text">
                  Need a formal Non-Disclosure Agreement (NDA) or custom data handling rider for your upcoming shoot?
                </p>
                <a href="tel:3526200686" className="support-card-link">
                  <FaPhoneAlt /> (352) 620-0686
                </a>
                <Link to="/contact" className="support-card-cta">
                  <span>Send a message</span>
                  <FaArrowRight />
                </Link>
              </div>
            </div>
          </aside>

          {/* Main Legal Content Column */}
          <main className="legal-content-column">
            {/* 1. Introduction */}
            <article id="introduction" className="legal-article">
              <span className="article-number">01</span>
              <h2 className="article-heading">Introduction & Scope</h2>
              <p>
                This Privacy Policy applies to all services provided by Dillon Video & Film Productions, Inc., including our primary website at <code>dillonvideo.com</code>, project inquiry portals, client review links, production consultations, on-location video and photography shoots, and post-production workflows.
              </p>
              <p>
                By accessing our website, submitting an inquiry, or engaging our crews for video production, live streaming, staging, or commercial photography, you acknowledge the terms outlined in this document. If you have specific enterprise security compliance standards or need an executed mutual Non-Disclosure Agreement prior to sharing proprietary briefs, we are pleased to review and execute your organization&rsquo;s standard documentation.
              </p>
            </article>

            {/* 2. Collection */}
            <article id="collection" className="legal-article">
              <span className="article-number">02</span>
              <h2 className="article-heading">Information We Collect</h2>
              <p>
                We only collect information that is strictly necessary to evaluate project briefs, provide accurate production estimates, coordinate shoot logistics, and deliver broadcast-grade media assets.
              </p>
              
              <h3 className="article-subheading">A. Information You Provide Voluntarily</h3>
              <ul className="legal-bullet-list">
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Contact Details:</strong> Your full name, executive title, business email address, company name, telephone number, and physical billing address.
                  </div>
                </li>
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Project Specifications:</strong> Creative briefs, target audiences, brand guidelines, script drafts, locations, budget ranges, and anticipated delivery schedules submitted through our <Link to="/inquiry">Project Inquiry</Link> forms.
                  </div>
                </li>
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Applicant Information:</strong> Resumes, portfolio reels, equipment inventories, and professional experience submitted through our <Link to="/careers">Careers portal</Link>.
                  </div>
                </li>
              </ul>

              <h3 className="article-subheading">B. Technical & Analytics Information</h3>
              <p>
                When you browse our website, our hosting servers and privacy-conscious analytics tools automatically collect standard connection diagnostics, including your IP address, browser type, device operating system, referring URL, and pages viewed. This data is used solely to monitor site performance, troubleshoot broken links, and optimize mobile responsiveness.
              </p>
            </article>

            {/* 3. Usage */}
            <article id="usage" className="legal-article">
              <span className="article-number">03</span>
              <h2 className="article-heading">How We Use Your Information</h2>
              <p>We use the data we collect exclusively for legitimate commercial production operations:</p>
              <ul className="legal-bullet-list">
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Preparing Accurate Estimates:</strong> Analyzing creative specifications, crew headcounts, camera packages, and travel requirements to provide line-item production budgets.
                  </div>
                </li>
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Production Coordination:</strong> Issuing shoot-day call sheets, coordinating technical site surveys, scheduling talent interviews, and arranging venue power/audio feeds.
                  </div>
                </li>
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Delivering Review Drafts:</strong> Provisioning private, password-protected streaming links (e.g., Frame.io or private Vimeo links) for client editorial review and timecoded notes.
                  </div>
                </li>
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Invoicing & Contracts:</strong> Generating Statements of Work (SOW), issuing invoices, and recording commercial copyright transfer upon final settlement.
                  </div>
                </li>
              </ul>
              <div className="legal-callout-box">
                <FaLock className="callout-icon" />
                <div>
                  <strong>No Sale of Data:</strong> Dillon Video does not sell, rent, monetize, or trade your personal or corporate contact details to any third-party marketing brokers or data clearinghouses. Ever.
                </div>
              </div>
            </article>

            {/* 4. Media Confidentiality */}
            <article id="media-privacy" className="legal-article">
              <span className="article-number">04</span>
              <h2 className="article-heading">Client Footage, Raw Media & Confidentiality</h2>
              <p>
                As a professional production house trusted by Fortune 500 corporations, civic institutions, private aviation facilities, and broadcast networks, we treat all unreleased client media as confidential trade secrets.
              </p>
              <ul className="legal-bullet-list">
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Embargoed Content:</strong> Unreleased product launches, confidential executive interviews, internal company town halls, and private conventions will never be publicized, shared, or referenced in our portfolio without your explicit written approval.
                  </div>
                </li>
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>On-Set Discretion:</strong> Our directors, cinematographers, sound technicians, and gaffers operate with the utmost professionalism and discretion in sensitive corporate and private environments.
                  </div>
                </li>
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Portfolio Usage:</strong> We showcase only publicly released commercial work, broadcast programming, or projects where the client has granted portfolio display authorization.
                  </div>
                </li>
              </ul>
            </article>

            {/* 5. Drone & Aerial Filming */}
            <article id="drone-filming" className="legal-article">
              <span className="article-number">05</span>
              <h2 className="article-heading">Aerial Filming & FAA Part 107 Privacy Compliance</h2>
              <p>
                Dillon Video operates advanced cinema drone aircraft in full adherence to the Federal Aviation Administration (FAA) Part 107 regulations and Florida state privacy statutes (including Florida Statute &sect; 934.50 regarding drone surveillance):
              </p>
              <ul className="legal-bullet-list">
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>FAA Certified Remote Pilots:</strong> All commercial drone flights are conducted by licensed FAA Part 107 remote pilots with active airspace authorizations (LAANC).
                  </div>
                </li>
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Property & Boundary Respect:</strong> Flights are strictly focused on authorized client property, permitted public venues, and consented production sites. We do not conduct unwarranted surveillance over neighboring private residences.
                  </div>
                </li>
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Aviation Safety & Insurance:</strong> Dillon Video carries full aviation and general liability insurance policies protecting client property and public safety during aerial operations.
                  </div>
                </li>
              </ul>
            </article>

            {/* 6. Third-Party Tools */}
            <article id="third-party" className="legal-article">
              <span className="article-number">06</span>
              <h2 className="article-heading">Third-Party Tools & Embedded Content</h2>
              <p>
                To provide high-quality video playback and efficient digital collaboration, our site may utilize trusted third-party providers:
              </p>
              <ul className="legal-bullet-list">
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Vimeo:</strong> We embed Vimeo video players to showcase our portfolio reels. Vimeo may place tracking cookies or collect viewing telemetry in accordance with Vimeo&rsquo;s global privacy policy.
                  </div>
                </li>
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Review Platforms:</strong> During post-production, we may share private review links via Frame.io or secure cloud storage. These platforms maintain enterprise-grade SOC-2 security.
                  </div>
                </li>
              </ul>
            </article>

            {/* 7. Retention & Security */}
            <article id="retention-security" className="legal-article">
              <span className="article-number">07</span>
              <h2 className="article-heading">Data Storage, Raw Media Archiving & Security</h2>
              <p>
                We implement physical, digital, and procedural safeguards to protect your project data and raw production media from unauthorized access, loss, or theft:
              </p>
              <ul className="legal-bullet-list">
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Redundant RAID & Off-Site Vaulting:</strong> Raw camera files are ingested with checksum verification across localized high-speed RAID arrays and mirrored to secure off-site archival vaults.
                  </div>
                </li>
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Archival Policy:</strong> Unless otherwise stipulated in your project contract, final master edits are archived indefinitely, while raw B-roll and scratch audio are retained for a minimum of 90 days following final invoice settlement.
                  </div>
                </li>
              </ul>
            </article>

            {/* 8. Your Rights */}
            <article id="your-rights" className="legal-article">
              <span className="article-number">08</span>
              <h2 className="article-heading">Your Rights & Choices</h2>
              <p>You maintain full control over your personal communication preferences:</p>
              <ul className="legal-bullet-list">
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Access & Correction:</strong> You may request a summary of the contact information we maintain on file for your organization and request immediate corrections.
                  </div>
                </li>
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Media Removal:</strong> If you are a client and wish to update how your completed project is represented in our public portfolio or client list, simply contact our production office.
                  </div>
                </li>
              </ul>
            </article>

            {/* 9. Contact */}
            <article id="contact" className="legal-article">
              <span className="article-number">09</span>
              <h2 className="article-heading">Contact Our Production Office</h2>
              <p>
                If you have questions, wish to submit a privacy request, or require an NDA for an upcoming RFP, please reach out to our team directly:
              </p>
              <div className="legal-contact-card">
                <div className="contact-card-row">
                  <strong>Dillon Video & Film Productions, Inc.</strong>
                </div>
                <div className="contact-card-row">
                  <span>Corporate Office:</span> Ocala, Marion County, Florida, USA
                </div>
                <div className="contact-card-row">
                  <span>Direct Phone:</span> <a href="tel:3526200686">(352) 620-0686</a>
                </div>
                <div className="contact-card-row">
                  <span>General Inquiries:</span> <Link to="/contact">Contact Page</Link>
                </div>
                <div className="contact-card-row">
                  <span>New Projects:</span> <Link to="/inquiry">Project Inquiry Portal</Link>
                </div>
              </div>
            </article>
          </main>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="legal-cta-section">
        <div className="legal-container">
          <div className="legal-cta-box">
            <h3 className="legal-cta-title">Ready to start your next production?</h3>
            <p className="legal-cta-desc">
              From commercial brand films to live summits and FAA-certified aerials, let&rsquo;s talk through your vision.
            </p>
            <div className="legal-cta-actions">
              <Link to="/inquiry" className="legal-btn-primary">
                <span>Start a Project Inquiry</span>
                <FaArrowRight />
              </Link>
              <Link to="/contact" className="legal-btn-secondary">
                <span>Contact Office</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Privacy;
