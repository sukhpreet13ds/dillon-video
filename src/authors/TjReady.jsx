import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaCalendarAlt, FaClock } from 'react-icons/fa';
import useScrollAnimation from '../hooks/useScrollAnimation';
import Footer from '../components/Footer';
import tjReadyImg from '../assets/tjready.webp';
import { getBlogsByAuthor } from '../data/blogsData';

const EXPERTISE_LIST = [
  'Commercial video production',
  'Creative direction and visual storytelling',
  'Video marketing strategy',
  'Script development and pre-production planning',
  'On-location video production',
  'Production management and logistics',
  'Branded video content'
];

const TjReady = () => {
  useScrollAnimation();
  const authorBlogs = getBlogsByAuthor('tjready');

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
            <span className="author-breadcrumb-active">THOMAS &lsquo;TJ&rsquo; READY</span>
          </nav>
        </div>
      </section>

      {/* 2. MAIN BIO SECTION */}
      <section className="author-bio-section">
        <div className="author-container">
          <div className="author-profile-grid">
            {/* Left Column: Image Card */}
            <aside className="author-left-col">
              <div className="author-photo-card animate-on-scroll" data-animation="animate__fadeInUp">
                <img
                  src={tjReadyImg}
                  alt="Thomas ‘TJ’ Ready"
                  className="author-photo-img"
                />
              </div>
            </aside>

            {/* Right Column: Bio Content */}
            <div className="author-content-col animate-on-scroll" data-animation="animate__fadeInUp">
              <h1 className="author-display-name">THOMAS &lsquo;TJ&rsquo; READY</h1>
              <p className="author-display-role">
                OPERATIONS MANAGER | VIDEO PRODUCTION PROFESSIONAL | DILLON MEDIA GROUP
              </p>

              {/* Professional Bio */}
              <div className="author-section-block">
                <h2 className="author-section-title">PROFESSIONAL BIO</h2>
                <div className="author-paragraphs">
                  <p>
                    Thomas &lsquo;TJ&rsquo; Ready has worked in the video production industry for over a decade. Working alongside Jeff Dillon since 2010, TJ has developed extensive hands-on experience in commercial video production, creative direction, visual storytelling and production management.
                  </p>
                  <p>
                    As Operations Manager at Dillon Media Group in Ocala, Florida, TJ oversees some of the agency&rsquo;s most ambitious productions. He works directly with businesses to develop creative concepts, guide script development, coordinate on-location shoots and ensure each production aligns with the client&rsquo;s broader marketing objectives.
                  </p>
                  <p>
                    His experience behind the camera and working directly with business owners gives him a strong understanding of what goes into producing effective video content.
                  </p>
                  <p>
                    Through his articles, TJ shares industry knowledge, practical advice and insights to help businesses make more informed decisions about video production and incorporating video into their marketing strategies.
                  </p>
                </div>
              </div>

              {/* Expertise and Industry Experience */}
              <div className="author-section-block">
                <h2 className="author-section-title">AREAS OF EXPERTISE</h2>
                <ul className="author-expertise-list">
                  {EXPERTISE_LIST.map((item, idx) => (
                    <li key={idx}>- {item}</li>
                  ))}
                </ul>
                <p className="author-closing-quote">
                  <em>
                    Outside of Dillon Media Group, TJ enjoys coaching baseball, serving his community and spending time with his family.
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
              <h2 className="author-articles-title">Articles by Thomas &lsquo;TJ&rsquo; Ready</h2>
              <p className="author-expertise-intro">
                Explore TJ&rsquo;s insights on video production, storytelling and how businesses can use video to connect with their audiences.
              </p>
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

export default TjReady;
