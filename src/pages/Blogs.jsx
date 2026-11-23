import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaClock, FaCalendarAlt } from 'react-icons/fa';
import useScrollAnimation from '../hooks/useScrollAnimation';
import Footer from '../components/Footer';
import { BLOGS_DATA } from '../data/blogsData';

const CATEGORIES = [
  'All',
  'Video Production',
  'Live & Broadcast',
  'Product Photography',
  'Short-Form Content',
  'Event Staging'
];

const Blogs = () => {
  useScrollAnimation();
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredBlogs = activeCategory === 'All'
    ? BLOGS_DATA
    : BLOGS_DATA.filter(blog => blog.category === activeCategory);

  return (
    <main className="blogs-page-main">
      {/* 1. HERO SECTION */}
      <section className="blogs-hero-section">
        <div className="blogs-container">
          {/* Breadcrumb */}
          <nav className="blogs-breadcrumb" aria-label="Breadcrumb">
            <Link to="/" className="blogs-breadcrumb-link">HOME</Link>
            <span className="blogs-breadcrumb-sep">/</span>
            <span className="blogs-breadcrumb-active">BLOGS</span>
          </nav>

          <div className="blogs-hero-content animate-on-scroll" data-animation="animate__fadeInUp">
            <span className="blogs-hero-tag">INSIGHTS &amp; CRAFT</span>
            <h1 className="blogs-hero-title">
              Stories told.
              <span className="blogs-hero-title-italic">Craft explored.</span>
            </h1>
            <p className="blogs-hero-intro">
              Articles, production insights, and behind-the-scenes techniques from our Ocala studio and field productions worldwide.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="blogs-filter-bar animate-on-scroll" data-animation="animate__fadeInUp">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`blogs-filter-pill ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. BLOG CARDS GRID SECTION */}
      <section className="blogs-grid-section">
        <div className="blogs-container">
          <div className="blogs-cards-grid">
            {filteredBlogs.map((blog, idx) => (
              <article
                key={blog.id}
                className="blog-card"
                style={{ animationDelay: `${idx * 0.08}s` }}
              >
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
                  <div className="blog-card-author-row">
                    <Link to={blog.author.link} className="blog-card-author-link">
                      <div className="blog-card-author-avatar-wrap">
                        <img
                          src={blog.author.image}
                          alt={blog.author.name}
                          className="blog-card-author-avatar"
                        />
                      </div>
                      <span className="blog-card-author-name">{blog.author.name}</span>
                    </Link>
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
                  </div>

                  <h2 className="blog-card-title">
                    <Link to={`/blog/${blog.slug}`} className="blog-card-title-link">
                      {blog.title}
                    </Link>
                  </h2>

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

      {/* FOOTER */}
      <Footer />
    </main>
  );
};

export default Blogs;
