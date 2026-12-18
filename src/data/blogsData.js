import multiThumb from '../assets/multi-thumbnail.avif';
import productThumb from '../assets/product-thumbnail.webp';
import shortThumb from '../assets/short-thumbnail.webp';
import stagingThumb from '../assets/staging-thumbnail.png';
import thumpThumb from '../assets/thump.webp';
import clintonImg from '../assets/clinton.jpg';
import faithImg from '../assets/faith.png';
import tjReadyImg from '../assets/tjready.webp';

export const AUTHORS = {
  clinton: {
    id: 'clinton',
    slug: 'clinton',
    name: 'CLINTON GRUBBS',
    role: 'DIRECTOR OF SALES AND MARKETING AT DILLON MEDIA GROUP',
    image: clintonImg,
    link: '/author/clinton'
  },
  faith: {
    id: 'faith',
    slug: 'faith',
    name: 'FAITH DOMINIE',
    role: 'ASSISTANT DIRECTOR OF MARKETING AT DILLON MEDIA GROUP',
    image: faithImg,
    link: '/author/faith'
  },
  tjready: {
    id: 'tjready',
    slug: 'tjready',
    name: 'THOMAS ‘TJ’ READY',
    role: 'OPERATIONS MANAGER AT DILLON MEDIA GROUP',
    image: tjReadyImg,
    link: '/author/tj-ready'
  }
};

export const BLOGS_DATA = [
  {
    id: 'cinematic-corporate-video-storytelling',
    slug: 'cinematic-corporate-video-storytelling',
    title: 'The Art of Cinematic Corporate Video: How Authentic Stories Drive Real Value',
    tagline: 'VIDEO PRODUCTION & STORYTELLING',
    category: 'Video Production',
    date: 'Nov 18, 2026',
    readTime: '5 min read',
    author: AUTHORS.clinton,
    image: thumpThumb,
    imageCaption: 'On location filming corporate documentary storytelling in Ocala, Florida.',
    excerpt: 'Explore how authentic human stories, cinematic lighting, and deliberate sound design transform ordinary corporate messaging into lasting brand equity.',
    tags: ['Video Production', 'Branding', 'Storytelling', 'Commercials'],
    content: [
      {
        type: 'paragraph',
        text: 'In today\'s crowded digital landscape, corporate video has evolved far beyond dry executive interviews and generic slide presentations. Viewers and decision-makers are inundated with content every single day. What separates memorable brands from the noise is not just resolution or equipment—it is the art of authentic human storytelling.'
      },
      {
        type: 'heading',
        text: '1. Moving Beyond Features: Emotion Drives Action'
      },
      {
        type: 'paragraph',
        text: 'Too many corporate videos make the mistake of rattling off technical specifications, office perks, or bullet points. While facts inform, emotions persuade. When a company shares the genuine challenges their clients overcame, or the relentless dedication of their craftspeople, the audience connects on a psychological level.'
      },
      {
        type: 'blockquote',
        quote: 'Every frame should carry purpose. A great video doesn\'t just display what you do—it makes the viewer feel why it matters.',
        author: 'Jeff Dillon, Founder'
      },
      {
        type: 'heading',
        text: '2. The Technical Craft: Cinematic Lighting & Sound'
      },
      {
        type: 'paragraph',
        text: 'Cinematic quality isn\'t an accident; it is the deliberate application of contrast, spatial depth, and acoustic texture. High-end productions rely on three-point shaping, controlled diffusion, and dedicated field audio recording to elevate ordinary corporate settings into immersive cinematic spaces.'
      },
      {
        type: 'list',
        title: 'Key pillars of high-converting corporate films:',
        items: [
          'Intentional narrative pacing that retains over 80% audience engagement throughout.',
          'Dedicated directional audio capture to ensure voice clarity in any acoustic environment.',
          'Color grading that honors brand palette while preserving authentic skin tones.',
          'Scalable deliverables formatted for broadcast, website heroes, and vertical digital campaigns.'
        ]
      },
      {
        type: 'heading',
        text: '3. Long-Term Brand Equity'
      },
      {
        type: 'paragraph',
        text: 'A well-crafted corporate film is not an expense—it is a perennial digital asset. Whether deployed in client pitches, investor presentations, or recruitment campaigns, a cinematic story continues to build trust long after the shoot wraps.'
      }
    ]
  },
  {
    id: 'inside-multi-camera-live-broadcasts',
    slug: 'inside-multi-camera-live-broadcasts',
    title: 'Inside Multi-Camera Live Broadcasts: Technical Precision & Real-Time Direction',
    tagline: 'LIVE & BROADCAST PRODUCTION',
    category: 'Live & Broadcast',
    date: 'Nov 12, 2026',
    readTime: '6 min read',
    author: AUTHORS.tjready,
    image: multiThumb,
    imageCaption: 'Multi-camera switcher control and live broadcast monitoring truck.',
    excerpt: 'What it takes to coordinate 8+ cameras, live graphics, and instant replay without missing a split-second moment in live television and streaming.',
    tags: ['Multi-Camera', 'Live Streaming', 'Technical Direction', 'Sports & Events'],
    content: [
      {
        type: 'paragraph',
        text: 'Live multi-camera production is high-wire filmmaking without a safety net. When producing live broadcasts for network television, national summits, or equine auctions, there are no second takes. Every cut, camera tally, and audio mix must be executed in real time.'
      },
      {
        type: 'heading',
        text: 'The Command Center: The Video Switcher'
      },
      {
        type: 'paragraph',
        text: 'At the heart of every multi-camera broadcast is the production switcher. The technical director translates the director\'s commands into instant visual transitions, orchestrating wide master shots, tight close-ups, and sweeping robotic cams across the venue.'
      },
      {
        type: 'blockquote',
        quote: 'In live broadcasting, preparation isn\'t just important—it is the entire production. By the time the red tally light turns on, everyone must act as one synchronized unit.',
        author: 'Dillon Production Team'
      },
      {
        type: 'paragraph',
        text: 'Redundant fiber optic signal paths, uncompressed SDI feeds, and intercom matrix communications allow our crew to maintain flawless coordination, delivering broadcast-grade reliability across Florida and beyond.'
      }
    ]
  },
  {
    id: 'commercial-product-photography-lighting',
    slug: 'commercial-product-photography-lighting',
    title: 'Commercial & Product Photography: Crafting Lighting That Sells',
    tagline: 'COMMERCIAL & PRODUCT CRAFT',
    category: 'Product Photography',
    date: 'Nov 05, 2026',
    readTime: '4 min read',
    author: AUTHORS.faith,
    image: productThumb,
    imageCaption: 'Controlled studio strobe lighting shaping reflections on commercial products.',
    excerpt: 'Mastering highlight control, shadow gradients, and macro precision to create captivating commercial imagery that elevates e-commerce conversions.',
    tags: ['Photography', 'Studio Lighting', 'Commercial', 'Product Design'],
    content: [
      {
        type: 'paragraph',
        text: 'Commercial photography is all about controlling the physics of light. Whether shooting polished automotive chrome, glassware, or intricate medical components, how light wraps around an object determines perceived value and buyer confidence.'
      },
      {
        type: 'heading',
        text: 'Gradient Strips & Specular Highlights'
      },
      {
        type: 'paragraph',
        text: 'By utilizing large scrim diffusers, custom bounce reflectors, and calibrated strobe heads, our studio artists carve clean specular lines and subtle fall-offs that make products leap off the screen.'
      },
      {
        type: 'blockquote',
        quote: 'When someone cannot hold a product in their hands, the photograph must do the tactile work for them.',
        author: 'Faith Dominie'
      }
    ]
  },
  {
    id: 'shift-to-short-form-video',
    slug: 'shift-to-short-form-video',
    title: 'The Shift to Short-Form Video: Engaging Modern Audiences on Digital Channels',
    tagline: 'DIGITAL & SOCIAL STRATEGY',
    category: 'Short-Form Content',
    date: 'Oct 28, 2026',
    readTime: '4 min read',
    author: AUTHORS.faith,
    image: shortThumb,
    imageCaption: 'High-speed vertical capture designed for social retention and algorithmic reach.',
    excerpt: 'Why 15-to-60-second vertical video is crucial for brand discovery—and how to produce it without sacrificing cinematic prestige.',
    tags: ['Short-Form', 'Social Media', 'Reels', 'TikTok', 'Strategy'],
    content: [
      {
        type: 'paragraph',
        text: 'Short-form vertical video has fundamentally disrupted the marketing funnel. What was once considered casual social media clip creation is now a primary driver of top-of-funnel customer acquisition for enterprises, real estate developers, and national brands.'
      },
      {
        type: 'heading',
        text: 'The 3-Second Hook Rule'
      },
      {
        type: 'paragraph',
        text: 'Viewers make a micro-decision to keep watching or swipe within 1.5 to 3 seconds. High-production short-form video marries broadcast-level camera clarity with dynamic sound effects, rhythmic cuts, and immediately compelling visual hooks.'
      }
    ]
  },
  {
    id: 'mastering-staging-lighting-audio-events',
    slug: 'mastering-staging-lighting-audio-events',
    title: 'Mastering Staging, Lighting & Audio for High-Impact Corporate Events',
    tagline: 'EVENT STAGING & PRODUCTION',
    category: 'Event Staging',
    date: 'Oct 19, 2026',
    readTime: '7 min read',
    author: AUTHORS.clinton,
    image: stagingThumb,
    imageCaption: 'Concert-grade truss lighting and acoustic line-array rigging at major corporate summit.',
    excerpt: 'Key strategies for concert-grade staging and balanced acoustic audio systems that keep live audiences fully immersed from keynote to closing ceremony.',
    tags: ['Staging', 'Lighting', 'Audio Systems', 'Live Events'],
    content: [
      {
        type: 'paragraph',
        text: 'A great keynote can fall completely flat if the lighting washes out the speaker or the audio suffers from room feedback. True event production balances the theatrical spectacle of a concert with the intelligible precision required for executive presentations.'
      },
      {
        type: 'heading',
        text: 'Acoustic Tuning & Line Arrays'
      },
      {
        type: 'paragraph',
        text: 'Uniform sound distribution ensures every attendee—from the front VIP row to the back corner of the arena—experiences crystal-clear vocal presence without excessive volume spikes.'
      }
    ]
  }
];

export const getBlogBySlugOrId = (identifier) => {
  if (!identifier) return BLOGS_DATA[0];
  const found = BLOGS_DATA.find(b => b.slug === identifier || b.id === identifier);
  return found || BLOGS_DATA[0];
};

export const getRelatedBlogs = (currentId, limit = 3) => {
  return BLOGS_DATA.filter(b => b.id !== currentId).slice(0, limit);
};

export const getBlogsByAuthor = (authorId) => {
  return BLOGS_DATA.filter(b => b.author.id === authorId || b.author.slug === authorId);
};
