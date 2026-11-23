import React from 'react';
import { Link } from 'react-router-dom';
import { FaLinkedin, FaFacebook, FaArrowRight, FaCalendarAlt, FaClock } from 'react-icons/fa';
import useScrollAnimation from '../hooks/useScrollAnimation';
import Footer from '../components/Footer';
import clintonImg from '../assets/clinton.jpg';
import { getBlogsByAuthor } from '../data/blogsData';

const EXPERTISE_LIST = [
  'Digital marketing strategy',
  'Brand development',
  'Website strategy and design',
  'Campaign planning and execution',
  'Small business growth',
  'Lead generation',
  'Communications and media',
  'Customer experience',
  'Business operations',
  'Hospitality and service-based industries',
  'Local and regional marketing strategy'
];

const Clinton = () => {
  useScrollAnimation();
  const authorBlogs = getBlogsByAuthor('clinton');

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
            <span className="author-breadcrumb-active">CLINTON GRUBBS</span>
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
                  src={clintonImg}
                  alt="Clinton Grubbs"
                  className="author-photo-img"
                />
              </div>

              <div className="author-connect-card animate-on-scroll" data-animation="animate__fadeInUp">
                <span className="author-connect-tag">CONNECT</span>
                <ul className="author-connect-list">
                  <li>
                    <a
                      href="https://www.linkedin.com/in/clintonagrubbs"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="author-connect-link"
                    >
                      <FaLinkedin className="author-connect-icon" />
                      <span>LinkedIn Profile</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.facebook.com/clinton.grubbs.1"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="author-connect-link"
                    >
                      <FaFacebook className="author-connect-icon" />
                      <span>Facebook Profile</span>
                    </a>
                  </li>
                </ul>
              </div>
            </aside>

            {/* Right Column: Bio Content */}
            <div className="author-content-col animate-on-scroll" data-animation="animate__fadeInUp">
              <h1 className="author-display-name">CLINTON GRUBBS</h1>
              <p className="author-display-role">
                DIRECTOR OF SALES AND MARKETING AT DILLON MEDIA GROUP
              </p>

              {/* Professional Bio */}
              <div className="author-section-block">
                <h2 className="author-section-title">PROFESSIONAL BIO</h2>
                <div className="author-paragraphs">
                  <p>
                    Clinton Grubbs is the Director of Marketing at Dillon Media Group, where he leads digital marketing strategy, brand development, campaign planning, and web design projects for businesses serving Ocala, Central Florida, and markets nationwide.
                  </p>
                  <p>
                    Since joining Dillon Media Group in 2020, Clinton has worked closely with clients to understand their goals and build strategies that help strengthen their presence. His background combines marketing leadership, business ownership, communications, media, and hospitality, giving him a well-rounded perspective on both customer experience and business growth.
                  </p>
                  <p>
                    Before joining Dillon Media Group, Clinton owned a digital solutions company focused on helping small businesses generate more sales through custom websites and online marketing. His earlier experience also includes communications and media work in the petrochemical industry, as well as more than 15 years in hospitality, where he gained a strong sense for detail, service, operations, and customer relationships. That background brings depth to how he helps clients move toward their goals today.
                  </p>
                </div>
              </div>

              {/* Expertise and Industry Experience */}
              <div className="author-section-block">
                <h2 className="author-section-title">EXPERTISE AND INDUSTRY EXPERIENCE</h2>
                <p className="author-expertise-intro">
                  Clinton has decades of experience in areas such as:
                </p>
                <ul className="author-expertise-list">
                  {EXPERTISE_LIST.map((item, idx) => (
                    <li key={idx}>- {item}</li>
                  ))}
                </ul>
                <p className="author-closing-quote">
                  <em>
                    Clinton&apos;s work brings together strategy and technical execution, allowing him to help businesses build stronger brands, improve their digital presence, and create marketing systems that support long-term growth.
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
              <h2 className="author-articles-title">Articles by Clinton Grubbs</h2>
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

export default Clinton;
