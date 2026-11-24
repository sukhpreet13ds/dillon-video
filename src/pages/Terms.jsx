import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaFileContract, 
  FaPlane, 
  FaCheckCircle, 
  FaArrowRight, 
  FaPhoneAlt 
} from 'react-icons/fa';
import useScrollAnimation from '../hooks/useScrollAnimation';
import Footer from '../components/Footer';

const SECTIONS = [
  { id: 'acceptance', label: '1. Acceptance & Agreement' },
  { id: 'proposals', label: '2. Estimates, SOWs & Retainers' },
  { id: 'production-scope', label: '3. Shoot Days & Scheduling' },
  { id: 'weather-cancellation', label: '4. Weather Delays & Rescheduling' },
  { id: 'client-responsibilities', label: '5. Client Releases & Access' },
  { id: 'drone-operations', label: '6. FAA Drone Safety & Pilots' },
  { id: 'post-production', label: '7. Revisions & Approvals' },
  { id: 'ip-licensing', label: '8. Copyright & Commercial Usage' },
  { id: 'payments', label: '9. Payment Terms & Invoicing' },
  { id: 'liability', label: '10. Limitation of Liability' },
  { id: 'governing-law', label: '11. Florida Governing Law' },
  { id: 'contact', label: '12. Contact Information' }
];

const Terms = () => {
  useScrollAnimation();
  const [activeSection, setActiveSection] = useState('acceptance');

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
            <span className="breadcrumb-current">TERMS & CONDITIONS</span>
          </div>

          <div className="legal-hero-header">
            <span className="legal-eyebrow">
              <FaFileContract className="eyebrow-icon" /> DILLON VIDEO & FILM PRODUCTIONS, INC.
            </span>
            <h1 className="legal-hero-title">Terms & Conditions</h1>
            <p className="legal-hero-subtitle">
              Effective Date: November 24, 2026 &bull; Ocala, Marion County, Florida
            </p>
          </div>

          <div className="legal-intro-banner">
            <p>
              Welcome to Dillon Video & Film Productions, Inc. (&ldquo;Dillon Video,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;). Since 1985, we have delivered broadcast-grade commercial video, multi-camera live remotes, FAA-certified aerial cinematography, staging, and photography. These Terms & Conditions govern your access to our website and define the contractual standards for all creative production proposals, Statements of Work (SOW), and project deliveries.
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
                <span className="legal-toc-title">TERMS NAVIGATION</span>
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
                <span className="support-card-label">CONTRACT QUESTIONS</span>
                <h4 className="support-card-title">Commercial SOWs</h4>
                <p className="support-card-text">
                  Have questions regarding master service agreements, vendor onboarding, or custom licensing terms?
                </p>
                <a href="tel:3526200686" className="support-card-link">
                  <FaPhoneAlt /> (352) 620-0686
                </a>
                <Link to="/contact" className="support-card-cta">
                  <span>Contact Producer</span>
                  <FaArrowRight />
                </Link>
              </div>
            </div>
          </aside>

          {/* Main Legal Content Column */}
          <main className="legal-content-column">
            {/* 1. Acceptance */}
            <article id="acceptance" className="legal-article">
              <span className="article-number">01</span>
              <h2 className="article-heading">Acceptance of Terms</h2>
              <p>
                By commissioning Dillon Video for production services, signing an estimate or Statement of Work, submitting an inquiry through our digital portals, or using this website, you agree to be legally bound by these Terms & Conditions.
              </p>
              <p>
                In the event of an executed separate Master Services Agreement (MSA) or signed project contract between your organization and Dillon Video & Film Productions, Inc., the specific terms of that signed contract shall prevail in any conflict with these general terms.
              </p>
            </article>

            {/* 2. Proposals & Retainers */}
            <article id="proposals" className="legal-article">
              <span className="article-number">02</span>
              <h2 className="article-heading">Estimates, Statements of Work & Retainers</h2>
              <p>
                All production engagements begin with a written proposal or Statement of Work (SOW) outlining creative scope, crew composition, gear packages, shoot days, editing rounds, and deliverables:
              </p>
              <ul className="legal-bullet-list">
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Written Approval:</strong> Estimates are valid for thirty (30) days from issuance. Project work initiates upon receipt of an authorized signature or affirmative electronic approval.
                  </div>
                </li>
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Production Booking Retainer:</strong> To secure crew dates, lock studio soundstage reservations, and reserve high-demand cinema gear, a fifty percent (50%) deposit is required prior to pre-production commencement, unless net-30 terms have been pre-approved in writing.
                  </div>
                </li>
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Scope Adjustments:</strong> Any client-directed expansion of creative scope, additional shoot hours, or extra revision cycles beyond the SOW will be billed at our standard hourly and day rates via a formal change order.
                  </div>
                </li>
              </ul>
            </article>

            {/* 3. Production Scope & Shoot Days */}
            <article id="production-scope" className="legal-article">
              <span className="article-number">03</span>
              <h2 className="article-heading">Production Scope, Shoot Days & Call Sheets</h2>
              <p>
                Professional production requires rigorous coordination. We issue detailed shoot-day call sheets outlining crew arrival, lighting setup, interview schedules, and equipment teardown:
              </p>
              <ul className="legal-bullet-list">
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Standard Production Day:</strong> A full production day covers up to ten (10) consecutive hours on location or in studio, inclusive of gear load-in, setup, and strike. Overtime incurred at client request is billed at standard commercial rates.
                  </div>
                </li>
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Punctuality & Access:</strong> The client is responsible for ensuring prompt access to shooting locations, key personnel availability, and designated interviewees at the times scheduled on the call sheet.
                  </div>
                </li>
              </ul>
            </article>

            {/* 4. Weather & Cancellation */}
            <article id="weather-cancellation" className="legal-article">
              <span className="article-number">04</span>
              <h2 className="article-heading">Weather Delays, Force Majeure & Rescheduling</h2>
              <p>
                Florida weather and outdoor filming conditions can change rapidly. Our cancellation and weather policy is designed to be fair, practical, and safety-focused:
              </p>
              <ul className="legal-bullet-list">
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Weather Contingency:</strong> For outdoor shoots and aerial drone missions, if severe rain, lightning, high winds (&gt;20 knots), or active hurricanes prevent safe filming, Dillon Video will reschedule the shoot day at the earliest mutually agreeable date without penalty.
                  </div>
                </li>
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Client-Initiated Rescheduling:</strong> Rescheduling requests made more than five (5) business days prior to the first shoot day incur no penalty. Rescheduling within forty-eight (48) hours of call time may incur actual non-refundable crew hold and equipment rental expenses.
                  </div>
                </li>
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Cancellation:</strong> If a project is cancelled after confirmation, actual incurred pre-production hours and non-recoverable hard costs will be deducted from the initial retainer, with the remaining balance credited or refunded.
                  </div>
                </li>
              </ul>
            </article>

            {/* 5. Client Responsibilities */}
            <article id="client-responsibilities" className="legal-article">
              <span className="article-number">05</span>
              <h2 className="article-heading">Client Releases, Permissions & Location Access</h2>
              <p>
                To protect all parties legally, the client maintains certain administrative responsibilities regarding filming permissions:
              </p>
              <ul className="legal-bullet-list">
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Location & Property Permissions:</strong> The client must obtain all necessary venue permits, property access rights, and security clearances for private facilities prior to crew arrival.
                  </div>
                </li>
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Talent & Employee Releases:</strong> The client is responsible for securing standard appearance and media releases from its employees, actors, spokespersons, or guests appearing on camera.
                  </div>
                </li>
              </ul>
            </article>

            {/* 6. Drone Operations */}
            <article id="drone-operations" className="legal-article">
              <span className="article-number">06</span>
              <h2 className="article-heading">FAA Drone Operations & Flight Safety Policy</h2>
              <p>
                Aerial cinematography conducted by Dillon Video operates under strict federal aviation guidelines:
              </p>
              <div className="legal-callout-box">
                <FaPlane className="callout-icon" />
                <div>
                  <strong>Pilot-in-Command (PIC) Authority:</strong> Pursuant to FAA Part 107 regulations, our FAA-certified Remote Pilot-in-Command retains absolute, final authority regarding the safety of flight, airspace legality, weather minimums, and proximity to non-consenting individuals. We will not compromise safety or FAA rules under any circumstances.
                </div>
              </div>
            </article>

            {/* 7. Post-Production */}
            <article id="post-production" className="legal-article">
              <span className="article-number">07</span>
              <h2 className="article-heading">Post-Production, Revisions & Editorial Approvals</h2>
              <p>
                We collaborate closely with your marketing and executive leadership through a transparent editorial cycle:
              </p>
              <ul className="legal-bullet-list">
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Editorial Drafts:</strong> Standard proposals include two (2) consolidated rounds of client feedback following the initial rough cut (Version 1).
                  </div>
                </li>
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Consolidated Feedback:</strong> To ensure efficient pacing and prevent conflicting directives, the client agrees to designate a single project lead to consolidate internal team notes prior to submitting revision requests.
                  </div>
                </li>
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Final Approval:</strong> Delivery of final full-resolution masters (4K UHD / 1080p ProRes & H.264) occurs upon written sign-off of the final cut.
                  </div>
                </li>
              </ul>
            </article>

            {/* 8. IP & Licensing */}
            <article id="ip-licensing" className="legal-article">
              <span className="article-number">08</span>
              <h2 className="article-heading">Intellectual Property, Copyright & Commercial Rights</h2>
              <p>
                Our licensing model provides your brand with total commercial distribution freedom:
              </p>
              <ul className="legal-bullet-list">
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Commercial Rights Transfer:</strong> Upon full and final settlement of all project invoices, Dillon Video grants the client a perpetual, worldwide, irrevocable commercial license to broadcast, stream, distribute, publish, and display the final edited deliverables across any public or private marketing channel.
                  </div>
                </li>
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Raw Media & Project Files:</strong> Underlying camera raw files (RAW/log footage, scratch audio, project timeline files, color profiles) remain the working intellectual property of Dillon Video unless a raw footage buyout or archival hard drive transfer is specifically included in your SOW.
                  </div>
                </li>
                <li>
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Portfolio Promotion:</strong> Dillon Video reserves the non-exclusive right to display excerpts of completed commercial work in our creative demo reel, website portfolio, and award entries, unless a formal confidentiality rider or NDA explicitly restricts public display.
                  </div>
                </li>
              </ul>
            </article>

            {/* 9. Payment Terms */}
            <article id="payments" className="legal-article">
              <span className="article-number">09</span>
              <h2 className="article-heading">Payment Terms, Invoicing & Delivery</h2>
              <p>
                Standard payment terms are net-fifteen (15) days from invoice date for approved accounts, or upon delivery for non-account clients. Invoices may be settled via corporate check, direct ACH bank wire, or credit card. Late payments exceeding thirty (30) days from due date are subject to a standard 1.5% monthly finance charge.
              </p>
            </article>

            {/* 10. Liability */}
            <article id="liability" className="legal-article">
              <span className="article-number">10</span>
              <h2 className="article-heading">Limitation of Liability & Equipment Redundancy</h2>
              <p>
                Dillon Video operates top-tier cinema and broadcast gear with redundant audio recorders, backup camera bodies, and dual-card recording media on all critical shoots. In the improbable event of an unforeseen equipment failure, technical loss, or casualty that prevents project completion, our total aggregate liability shall be strictly limited to the monetary sum received from the client for that specific production engagement.
              </p>
            </article>

            {/* 11. Governing Law */}
            <article id="governing-law" className="legal-article">
              <span className="article-number">11</span>
              <h2 className="article-heading">Governing Law & Jurisdiction</h2>
              <p>
                These Terms & Conditions and any dispute arising from production services shall be governed by and construed in accordance with the laws of the State of Florida, without regard to its conflict of law principles. Any legal proceeding shall be filed exclusively in the state or federal courts located in Marion County, Florida.
              </p>
            </article>

            {/* 12. Contact */}
            <article id="contact" className="legal-article">
              <span className="article-number">12</span>
              <h2 className="article-heading">Contact for Contract & Legal Inquiries</h2>
              <p>
                If you have questions regarding these terms, master service agreements, or vendor onboarding requirements:
              </p>
              <div className="legal-contact-card">
                <div className="contact-card-row">
                  <strong>Dillon Video & Film Productions, Inc.</strong>
                </div>
                <div className="contact-card-row">
                  <span>Executive Offices:</span> Ocala, Marion County, Florida, USA
                </div>
                <div className="contact-card-row">
                  <span>Telephone:</span> <a href="tel:3526200686">(352) 620-0686</a>
                </div>
                <div className="contact-card-row">
                  <span>Contract Questions:</span> <Link to="/contact">Contact Page</Link>
                </div>
                <div className="contact-card-row">
                  <span>New Projects:</span> <Link to="/inquiry">Project Inquiry Form</Link>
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
            <h3 className="legal-cta-title">Ready to bring your next story to life?</h3>
            <p className="legal-cta-desc">
              Four decades of hands-on production expertise, creative crews, and reliable turnaround.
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

export default Terms;
