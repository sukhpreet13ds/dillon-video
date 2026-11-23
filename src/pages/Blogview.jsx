import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  FaArrowRight,
  FaCalendarAlt,
  FaClock,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaCheck
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import useScrollAnimation from '../hooks/useScrollAnimation';
import Footer from '../components/Footer';
import { getBlogBySlugOrId, getRelatedBlogs } from '../data/blogsData';

const SERVICE_OPTIONS = [
  'Video production',
  'Multi-camera live remotes',
  'Live streaming',
  'Sports replay systems',
  'Drones & aerial',
  'Photography',
  '360° virtual tours',
  'Not sure yet'
];

const TIMING_OPTIONS = [
  'Select a timeframe',
  'Within 1–2 weeks',
  'Within 1 month',
  '1–3 months',
  '3+ months',
  'Flexible / Just exploring'
];

const Blogview = () => {
  useScrollAnimation();
  const { id } = useParams();
  const blog = getBlogBySlugOrId(id);
  const relatedPosts = getRelatedBlogs(blog.id, 3);

  // Inquiry Form State (sidebar - matching /inquiry fields)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: 'Video production',
    location: '',
    timing: '',
    details: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <main className="blogview-page-main">
      {/* 1. TOP HEADER & BREADCRUMBS */}
      <section className="blogview-header-section">
        <div className="blogview-container">
          <nav className="blogview-breadcrumb" aria-label="Breadcrumb">
            <Link to="/" className="blogview-breadcrumb-link">HOME</Link>
            <span className="blogview-breadcrumb-sep">/</span>
            <Link to="/blogs" className="blogview-breadcrumb-link">BLOGS</Link>
            <span className="blogview-breadcrumb-sep">/</span>
            <span className="blogview-breadcrumb-active">{blog.title}</span>
          </nav>
        </div>
      </section>

      {/* 2. MAIN LAYOUT: LEFT ARTICLE + RIGHT FIXED SIDEBAR */}
      <section className="blogview-content-section">
        <div className="blogview-container">
          <div className="blogview-grid-layout">
            
            {/* LEFT COLUMN: BLOG ARTICLE CONTENT */}
            <article className="blogview-article-col">
              <header className="blogview-article-header">
                <span className="blogview-tagline">{blog.tagline}</span>
                <h1 className="blogview-title">{blog.title}</h1>

                <div className="blogview-meta-row">
                  <Link to={blog.author.link} className="blogview-author-inline">
                    <img
                      src={blog.author.image}
                      alt={blog.author.name}
                      className="blogview-author-mini-avatar"
                    />
                    <span className="blogview-author-mini-name">{blog.author.name}</span>
                  </Link>
                  <span className="blogview-meta-sep">•</span>
                  <span className="blogview-meta-item">
                    <FaCalendarAlt className="blogview-meta-icon" />
                    {blog.date}
                  </span>
                  <span className="blogview-meta-sep">•</span>
                  <span className="blogview-meta-item">
                    <FaClock className="blogview-meta-icon" />
                    {blog.readTime}
                  </span>
                </div>
              </header>

              {/* Featured Hero Image */}
              <div className="blogview-featured-media">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="blogview-featured-img"
                  loading="eager"
                />
                {blog.imageCaption && (
                  <caption className="blogview-featured-caption">
                    {blog.imageCaption}
                  </caption>
                )}
              </div>

              {/* Article Editorial Body */}
              <div className="blogview-body-content">
                {blog.content ? (
                  blog.content.map((block, idx) => {
                    if (block.type === 'paragraph') {
                      return <p key={idx} className="blogview-paragraph">{block.text}</p>;
                    }
                    if (block.type === 'heading') {
                      return <h2 key={idx} className="blogview-h2">{block.text}</h2>;
                    }
                    if (block.type === 'blockquote') {
                      return (
                        <blockquote key={idx} className="blogview-quote-box">
                          <p className="blogview-quote-text">&ldquo;{block.quote}&rdquo;</p>
                          {block.author && <cite className="blogview-quote-cite">&mdash; {block.author}</cite>}
                        </blockquote>
                      );
                    }
                    if (block.type === 'list') {
                      return (
                        <div key={idx} className="blogview-list-box">
                          {block.title && <h3 className="blogview-list-title">{block.title}</h3>}
                          <ul className="blogview-bullet-list">
                            {block.items.map((item, i) => (
                              <li key={i}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      );
                    }
                    return null;
                  })
                ) : (
                  <p className="blogview-paragraph">{blog.excerpt}</p>
                )}
              </div>

              {/* Tags & Back navigation */}
              <div className="blogview-footer-nav">
                <div className="blogview-tags-row">
                  {blog.tags && blog.tags.map((tag) => (
                    <span key={tag} className="blogview-tag-pill">#{tag}</span>
                  ))}
                </div>
                <Link to="/blogs" className="blogview-back-link">
                  <FaArrowRight className="blogview-back-arrow" />
                  <span>Back to all insights</span>
                </Link>
              </div>
            </article>

            {/* RIGHT COLUMN: FIXED / STICKY SIDEBAR */}
            <aside className="blogview-sidebar-col" aria-label="Article Sidebar">
              <div className="blogview-sidebar-sticky">

                {/* 1. AUTHOR CARD */}
                <Link to={blog.author.link} className="sidebar-card sidebar-author-card sidebar-author-card-link">
                  <div className="sidebar-author-avatar-wrap">
                    <img
                      src={blog.author.image}
                      alt={blog.author.name}
                      className="sidebar-author-img"
                    />
                  </div>
                  <div className="sidebar-author-info">
                    <h3 className="sidebar-author-name">{blog.author.name}</h3>
                    <p className="sidebar-author-role">{blog.author.role}</p>
                  </div>
                </Link>

                {/* 2. INQUIRY FORM CARD (Matches /inquiry form) */}
                <div className="sidebar-card sidebar-inquiry-card">
                  <div className="sidebar-card-header">
                    <span className="sidebar-accent-bar" aria-hidden="true" />
                    <h3 className="sidebar-card-title">PROJECT INQUIRY</h3>
                  </div>

                  {formSubmitted ? (
                    <div className="sidebar-form-success">
                      <div className="sidebar-success-icon-wrap">
                        <FaCheck className="sidebar-success-icon" />
                      </div>
                      <h4 className="sidebar-success-title">Message Received!</h4>
                      <p className="sidebar-success-text">
                        Thank you for reaching out. A member of our production team will contact you shortly.
                      </p>
                      <button
                        type="button"
                        className="sidebar-reset-btn"
                        onClick={() => {
                          setFormSubmitted(false);
                          setFormData({
                            name: '',
                            email: '',
                            company: '',
                            phone: '',
                            service: 'Video production',
                            location: '',
                            timing: '',
                            details: ''
                          });
                        }}
                      >
                        Send another inquiry
                      </button>
                    </div>
                  ) : (
                    <form className="sidebar-inquiry-form" onSubmit={handleFormSubmit} noValidate>
                      <div className="sidebar-form-field">
                        <input
                          type="text"
                          name="name"
                          required
                          placeholder="Your Name *"
                          className="sidebar-input"
                          value={formData.name}
                          onChange={handleInputChange}
                        />
                      </div>

                      <div className="sidebar-form-field">
                        <input
                          type="email"
                          name="email"
                          required
                          placeholder="Email Address *"
                          className="sidebar-input"
                          value={formData.email}
                          onChange={handleInputChange}
                        />
                      </div>

                      <div className="sidebar-form-field">
                        <input
                          type="text"
                          name="company"
                          placeholder="Company (Optional)"
                          className="sidebar-input"
                          value={formData.company}
                          onChange={handleInputChange}
                        />
                      </div>

                      <div className="sidebar-form-field">
                        <input
                          type="tel"
                          name="phone"
                          placeholder="Phone Number (Optional)"
                          className="sidebar-input"
                          value={formData.phone}
                          onChange={handleInputChange}
                        />
                      </div>

                      <div className="sidebar-form-field">
                        <label htmlFor="sidebar-service-select" className="sidebar-field-label">WHAT DO YOU NEED?</label>
                        <select
                          id="sidebar-service-select"
                          name="service"
                          className="sidebar-select"
                          value={formData.service}
                          onChange={handleInputChange}
                        >
                          {SERVICE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                      </div>

                      <div className="sidebar-form-field">
                        <input
                          type="text"
                          name="location"
                          placeholder="Project Location (City, state or remote)"
                          className="sidebar-input"
                          value={formData.location}
                          onChange={handleInputChange}
                        />
                      </div>

                      <div className="sidebar-form-field">
                        <label htmlFor="sidebar-timing-select" className="sidebar-field-label">IDEAL TIMING</label>
                        <select
                          id="sidebar-timing-select"
                          name="timing"
                          className="sidebar-select"
                          value={formData.timing}
                          onChange={handleInputChange}
                        >
                          {TIMING_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                      </div>

                      <div className="sidebar-form-field">
                        <textarea
                          name="details"
                          required
                          rows="3"
                          placeholder="Project Details * (goals, audience, timeline)..."
                          className="sidebar-textarea"
                          value={formData.details}
                          onChange={handleInputChange}
                        />
                      </div>

                      <button type="submit" className="sidebar-submit-btn">
                        <span>SUBMIT INQUIRY</span>
                        <FaArrowRight className="sidebar-submit-arrow" />
                      </button>

                      <span className="sidebar-privacy-note">
                        Please don&apos;t include confidential information.
                      </span>
                    </form>
                  )}
                </div>

                {/* 3. RELATIVE POSTS CARD */}
                <div className="sidebar-card sidebar-related-card">
                  <div className="sidebar-card-header">
                    <span className="sidebar-accent-bar" aria-hidden="true" />
                    <h3 className="sidebar-card-title">RELATIVE POSTS</h3>
                  </div>

                  <div className="sidebar-related-list">
                    {relatedPosts.map((post) => (
                      <Link
                        key={post.id}
                        to={`/blog/${post.slug}`}
                        className="sidebar-related-item"
                      >
                        <div className="sidebar-related-thumb-wrap">
                          <img
                            src={post.image}
                            alt={post.title}
                            className="sidebar-related-thumb"
                            loading="lazy"
                          />
                        </div>
                        <div className="sidebar-related-content">
                          <h4 className="sidebar-related-title">{post.title}</h4>
                          <p className="sidebar-related-excerpt">{post.excerpt}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* 4. CONNECT WITH US CARD */}
                <div className="sidebar-card sidebar-connect-card">
                  <div className="sidebar-card-header">
                    <span className="sidebar-accent-bar" aria-hidden="true" />
                    <h3 className="sidebar-card-title">CONNECT WITH US</h3>
                  </div>

                  <div className="sidebar-social-row">
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sidebar-social-circle"
                      aria-label="Facebook"
                    >
                      <FaFacebookF />
                    </a>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sidebar-social-circle"
                      aria-label="Instagram"
                    >
                      <FaInstagram />
                    </a>
                    <a
                      href="https://twitter.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sidebar-social-circle"
                      aria-label="X (Twitter)"
                    >
                      <FaXTwitter />
                    </a>
                    <a
                      href="https://youtube.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sidebar-social-circle"
                      aria-label="YouTube"
                    >
                      <FaYoutube />
                    </a>
                  </div>
                </div>

              </div>
            </aside>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </main>
  );
};

export default Blogview;
