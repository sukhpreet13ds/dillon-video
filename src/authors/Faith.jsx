import React from 'react';
import { Link } from 'react-router-dom';
import { FaLinkedin, FaArrowRight, FaCalendarAlt, FaClock } from 'react-icons/fa';
import useScrollAnimation from '../hooks/useScrollAnimation';
import Footer from '../components/Footer';
import faithImg from '../assets/faith.png';
import { getBlogsByAuthor } from '../data/blogsData';

const FAITH_EXPERTISE_LIST = [
  'Automotive',
  'Legal and professional services',
  'Construction and home services',
  'Health and wellness',
  'Retail and ecommerce',
  'Hospitality and customer service',
  'Events and nonprofits',
  'Consulting and business services',
  'Education and community programs',
  'Branding and digital marketing'
];

const Faith = () => {
  useScrollAnimation();
  const authorBlogs = getBlogsByAuthor('faith');

  return (
    <main className="author-page-main">
      {/* 1. BREADCRUMB */}
      <section className="author-header-section">
        <div className="author-container">
          <nav className="author-breadcrumb" aria-label="Breadcrumb">
            <Link to="/" className="author-breadcrumb-link">HOME</Link>
            <span className="author-breadcrumb-sep">/</span>
            <Link to="/blogs" className="author-breadcrumb-link">BLOGS</Link>
            <span className="author-breadcrumb-sep">/</span>
            <span className="author-breadcrumb-active">FAITH DOMINIE</span>
          </nav>
        </div>
      </section>

      {/* 2. MAIN BIO SECTION (Matching Screenshot) */}
      <section className="author-bio-section">
        <div className="author-container">
          <div className="author-profile-grid">
            
            {/* Left Column: Image Card & Connect */}
            <aside className="author-left-col">
              <div className="author-photo-card animate-on-scroll" data-animation="animate__fadeInUp">
                <img
                  src={faithImg}
                  alt="Faith Dominie"
                  className="author-photo-img"
                />
              </div>

              <div className="author-connect-card animate-on-scroll" data-animation="animate__fadeInUp">
                <span className="author-connect-tag">CONNECT</span>
                <ul className="author-connect-list">
                  <li>
                    <a
                      href="https://www.linkedin.com/in/faith-dominie/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="author-connect-link"
                    >
                      <FaLinkedin className="author-connect-icon" />
                      <span>LinkedIn Profile</span>
                    </a>
                  </li>
                </ul>
              </div>
            </aside>

            {/* Right Column: Bio Content */}
            <div className="author-content-col animate-on-scroll" data-animation="animate__fadeInUp">
              <h1 className="author-display-name">FAITH DOMINIE</h1>
              <p className="author-display-role">
                ASSISTANT DIRECTOR OF MARKETING AT DILLON MEDIA GROUP
              </p>

              {/* Professional Bio */}
              <div className="author-section-block">
                <h2 className="author-section-title">PROFESSIONAL BIO</h2>
                <div className="author-paragraphs">
                  <p>
                    Faith Dominie is an Ocala-based marketing professional, content creator, and Assistant Director of Marketing at Dillon Media Group. Since joining the agency, she has helped create strategic content for clients across a range of industries. Her writing experience also includes ghostwriting for successful business-focused book projects, including titles that became #1 Amazon best-sellers with recognition across multiple categories.
                  </p>
                  <p>
                    Before moving deeper into marketing, Faith developed a strong background in hospitality and customer service. That shaped her people-first approach to communication, giving her a natural ability to listen closely and create messaging that feels approachable and authentic.
                  </p>
                  <p>
                    Today, her work has supported businesses ranging from local service providers and professional firms to ecommerce brands, community organizations, and specialized suppliers.
                  </p>
                </div>
              </div>

              {/* Expertise & Industries */}
              <div className="author-section-block">
                <h2 className="author-section-title">EXPERTISE &amp; INDUSTRIES</h2>
                <p className="author-expertise-intro">
                  Faith has years of experience creating content for businesses in industries such as:
                </p>
                <ul className="author-expertise-list">
                  {FAITH_EXPERTISE_LIST.map((item, idx) => (
                    <li key={idx}>- {item}</li>
                  ))}
                </ul>
                <p className="author-closing-quote">
                  <em>
                    Her areas of expertise include copywriting, social media strategy, email marketing, website content, campaign messaging, blog writing, ghostwriting, and local business branding.
                  </em>
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. ARTICLES BY AUTHOR SECTION */}
      {authorBlogs.length > 0 && (
        <section className="author-articles-section">
          <div className="author-container">
            <div className="author-articles-header">
              <span className="author-articles-tag">PUBLICATIONS</span>
              <h2 className="author-articles-title">Articles by Faith Dominie</h2>
            </div>

            <div className="blogs-cards-grid">
              {authorBlogs.map((blog) => (
                <article key={blog.id} className="blog-card">
                  <Link to={`/blog/${blog.slug}`} className="blog-card-media-link">
                    <div className="blog-card-img-wrap">
                      <img
                        src={blog.image}
                        alt={blog.title}
                        className="blog-card-img"
                        loading="lazy"
                      />
                      {/* <span className="blog-card-badge">{blog.category}</span> */}
                    </div>
                  </Link>

                  <div className="blog-card-body">
                    <div className="blog-card-meta">
                      <span className="blog-meta-item">
                        <FaCalendarAlt className="blog-meta-icon" />
                        {blog.date}
                      </span>
                      <span className="blog-meta-dot">•</span>
                      <span className="blog-meta-item">
                        <FaClock className="blog-meta-icon" />
                        {blog.readTime}
                      </span>
                    </div>

                    <h3 className="blog-card-title">
                      <Link to={`/blog/${blog.slug}`} className="blog-card-title-link">
                        {blog.title}
                      </Link>
                    </h3>

                    <p className="blog-card-excerpt">
                      {blog.excerpt}
                    </p>

                    <div className="blog-card-footer">
                      <Link to={`/blog/${blog.slug}`} className="blog-read-more-btn">
                        <span>Read Article</span>
                        <FaArrowRight className="blog-arrow-icon" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FOOTER */}
      <Footer />
    </main>
  );
};

export default Faith;
