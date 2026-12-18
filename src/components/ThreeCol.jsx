import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import c1a from '../assets/c1a.png';
import c1b from '../assets/c1b.png';
import c1c from '../assets/c1c.png';
import c1d from '../assets/c1d.png';
import c2a from '../assets/c2a.png';
import c2b from '../assets/c2b.png';
import c2c from '../assets/c2c.png';
import c2d from '../assets/c2d.png';
import c3a from '../assets/c3a.png';
import c3b from '../assets/c3b.png';
import c3c from '../assets/c3c.png';
import c3d from '../assets/c3d.png';

const COLUMN_1_VIDEOS = [
  { id: "1L2bEsOb58mpTa-dI_9dYG09z5wbTebJ0", title: "Production Highlight 1", thumb: c1a },
  { id: "1ZVZSRqKozxniEIKJsXHsT7sFvVDcvPEi", title: "Production Highlight 2", thumb: c1b },
  { id: "1qIlBQTaglE0DQUb9q2NcImHLr0Zm17wv", title: "Production Highlight 3", thumb: c1c },
  { id: "1qdi5vZ0M9jAmD94oSSJg9GDA9Q0rWqO4", title: "Production Highlight 4", thumb: c1d }
];

const COLUMN_2_VIDEOS = [
  { id: "155Sn-2_Xv_NhLQ4eYNScYAlvzqevxpzR", title: "Production Highlight 5", thumb: c2a },
  { id: "12SEOfoP814QeQVKeqiMI5rE2T2NgsHul", title: "Production Highlight 6", thumb: c2b },
  { id: "1OXMwJhIuyjExAjVW5JwmMCahQKkCi2m4", title: "Production Highlight 7", thumb: c2c },
  { id: "16GBwfxrZJNBPtXjRZTj0qCPOQO7kx-C9", title: "Production Highlight 8", thumb: c2d }
];

const COLUMN_3_VIDEOS = [
  { id: "1xJPRs2xZJ2u2j57RkeTsiidBy_ET__UF", title: "Production Highlight 9", thumb: c3a },
  { id: "1Ma2NUwuUqODx8pNR3DPpHqPUK_I_5d_2", title: "Production Highlight 10", thumb: c3b },
  { id: "1QmJvqvmcQ1mvED9KSihgA5PZJ0wN1Cs5", title: "Production Highlight 11", thumb: c3c },
  { id: "1XtRrmhUS5lDLczbCuZlWpi0kpljdGwu1", title: "Production Highlight 12", thumb: c3d }
];

const ScrollingColumn = ({ videos, direction, colIndex, hoveredId, setHoveredId, isInView }) => {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const offsetRef = useRef(0);
  const velocityRef = useRef(0);
  const singleSetHeightRef = useRef(0);
  const isHoveredColRef = useRef(false);
  const isDraggingRef = useRef(false);
  const hasMovedRef = useRef(false);

  // Triple set for completely seamless looping
  const items = [...videos, ...videos, ...videos];

  const updateHeight = useCallback(() => {
    if (trackRef.current) {
      const height = trackRef.current.scrollHeight / 3;
      if (height > 0) {
        singleSetHeightRef.current = height;
        if (direction === 'down' && offsetRef.current === 0) {
          offsetRef.current = -height;
        }
      }
    }
  }, [direction]);

  useEffect(() => {
    updateHeight();
    const t1 = setTimeout(updateHeight, 200);
    const t2 = setTimeout(updateHeight, 600);
    window.addEventListener('resize', updateHeight);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener('resize', updateHeight);
    };
  }, [updateHeight]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Desktop mouse wheel scrolling
    const onWheel = (e) => {
      e.preventDefault();
      velocityRef.current += e.deltaY * 0.45;
    };

    // Mobile touch scrolling
    let startY = 0;
    let startX = 0;
    let lastY = 0;
    let lastTime = 0;
    let isVerticalGesture = null;

    const onTouchStart = (e) => {
      if (!e.touches || e.touches.length === 0) return;
      isDraggingRef.current = true;
      hasMovedRef.current = false;
      isVerticalGesture = null;
      startY = e.touches[0].clientY;
      startX = e.touches[0].clientX;
      lastY = startY;
      lastTime = Date.now();
      velocityRef.current = 0;
    };

    const onTouchMove = (e) => {
      if (!isDraggingRef.current || !e.touches || e.touches.length === 0) return;
      const currentY = e.touches[0].clientY;
      const currentX = e.touches[0].clientX;
      const deltaY = currentY - lastY;
      const diffY = Math.abs(currentY - startY);
      const diffX = Math.abs(currentX - startX);

      if (diffY > 5 || diffX > 5) {
        hasMovedRef.current = true;
      }

      if (isVerticalGesture === null) {
        if (diffY > 5 || diffX > 5) {
          isVerticalGesture = diffY >= diffX;
        }
      }

      // If user is scrolling vertically on the column, scroll column and prevent scrolling whole section/page
      if (isVerticalGesture) {
        if (e.cancelable) {
          e.preventDefault();
        }
        offsetRef.current += deltaY;

        const now = Date.now();
        const dt = now - lastTime;
        if (dt > 0) {
          const instantV = (deltaY / dt) * 16;
          velocityRef.current = velocityRef.current * 0.3 + instantV * 0.7;
        }
        lastY = currentY;
        lastTime = now;
      }
    };

    const onTouchEnd = () => {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;
      // Cap release velocity for smooth, natural momentum
      velocityRef.current = Math.max(-25, Math.min(25, velocityRef.current));
      setTimeout(() => {
        hasMovedRef.current = false;
      }, 150);
    };

    container.addEventListener('wheel', onWheel, { passive: false });
    container.addEventListener('touchstart', onTouchStart, { passive: true });
    container.addEventListener('touchmove', onTouchMove, { passive: false });
    container.addEventListener('touchend', onTouchEnd, { passive: true });
    container.addEventListener('touchcancel', onTouchEnd, { passive: true });

    return () => {
      container.removeEventListener('wheel', onWheel);
      container.removeEventListener('touchstart', onTouchStart);
      container.removeEventListener('touchmove', onTouchMove);
      container.removeEventListener('touchend', onTouchEnd);
      container.removeEventListener('touchcancel', onTouchEnd);
    };
  }, []);

  useEffect(() => {
    if (!isInView) return;

    let animId;

    const tick = () => {
      let offset = offsetRef.current;
      let velocity = velocityRef.current;

      const isColActive = isHoveredColRef.current || (hoveredId && hoveredId.startsWith(`${colIndex}-`));

      if (!isDraggingRef.current) {
        const baseSpeed = isColActive ? 0 : (direction === 'up' ? -0.8 : 0.8);
        offset += baseSpeed + velocity;
        velocity *= 0.92;
        if (Math.abs(velocity) < 0.01) velocity = 0;
        velocityRef.current = velocity;
      }

      const singleHeight = singleSetHeightRef.current;
      if (singleHeight > 0) {
        if (offset <= -singleHeight) {
          offset += singleHeight;
        } else if (offset >= 0) {
          offset -= singleHeight;
        }
      }

      offsetRef.current = offset;
      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(0, ${offset}px, 0)`;
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [direction, colIndex, hoveredId, isInView]);

  return (
    <div
      className="threecol-column"
      ref={containerRef}
      onMouseEnter={() => { isHoveredColRef.current = true; }}
      onMouseLeave={() => { isHoveredColRef.current = false; }}
    >
      <div className="threecol-column-track" ref={trackRef}>
        {items.map((video, idx) => {
          const cardKey = `${colIndex}-${idx}-${video.id}`;
          const isHovered = hoveredId === cardKey;

          return (
            <div
              key={cardKey}
              className="threecol-card"
              onMouseEnter={() => setHoveredId(cardKey)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => {
                if (!hasMovedRef.current) {
                  setHoveredId(prev => prev === cardKey ? null : cardKey);
                }
              }}
            >
              {isHovered ? (
<div className="threecol-card-video">
  <iframe
    className="threecol-card-iframe"
    src={`https://drive.google.com/file/d/${video.id}/preview?autoplay=1&mute=1`}
    title={video.title}
    frameBorder="0"
    allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
    allowFullScreen
  />
</div>
              ) : (
                <img
                  src={video.thumb}
                  alt={video.title}
                  className="threecol-card-thumb"
                  loading="eager"
                  decoding="async"
                  onLoad={updateHeight}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const ThreeCol = () => {
  const [hoveredId, setHoveredId] = useState(null);
  const sectionRef = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsInView(entry.isIntersecting);
        });
      },
      {
        rootMargin: '150px 0px',
        threshold: 0.01
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="threecol-section" ref={sectionRef} id="trusted">
      <div className="threecol-container">
        {/* Left Editorial Heading and CTA */}
        <div className="threecol-left">
          <div className="threecol-left-content">
            <h2 className="threecol-heading animate-on-scroll" data-animation="animate__fadeInUp">
              Award-Winning.<br />
              Brand-Trusted.<br />
              Market-Leading.
            </h2>
            <Link to="/contact" className="threecol-cta animate-on-scroll" data-animation="animate__fadeInUp">
              <span className="threecol-cta-text">Get In Touch &rarr;</span>
            </Link>
          </div>
        </div>

        {/* Right 3 Moving Columns */}
        <div className="threecol-right animate-on-scroll" data-animation="animate__fadeInUp">
          <ScrollingColumn
            videos={COLUMN_1_VIDEOS}
            direction="up"
            colIndex={0}
            hoveredId={hoveredId}
            setHoveredId={setHoveredId}
            isInView={isInView}
          />
          <ScrollingColumn
            videos={COLUMN_2_VIDEOS}
            direction="down"
            colIndex={1}
            hoveredId={hoveredId}
            setHoveredId={setHoveredId}
            isInView={isInView}
          />
          <ScrollingColumn
            videos={COLUMN_3_VIDEOS}
            direction="up"
            colIndex={2}
            hoveredId={hoveredId}
            setHoveredId={setHoveredId}
            isInView={isInView}
          />
        </div>
      </div>
    </section>
  );
};

export default ThreeCol;
