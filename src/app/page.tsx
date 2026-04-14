'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '@/components/Header';
import Reveal from '@/components/Reveal';
import { ArrowRight, ArrowLeft, Globe, Phone, ArrowUpRight } from 'lucide-react';

const slides = [
  { id: 1, image: '/luxury_1.png', title: 'The World of Italian\nCreative Mastery' },
  { id: 2, image: '/luxury_2.png', title: 'Curated Elegance\nfor Modern Living' },
  { id: 3, image: '/luxury_3.png', title: 'Timeless Beauty\nin Every Detail' },
  { id: 4, image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop', title: 'Exquisite Craftsmanship\nfrom Italy' },
  { id: 5, image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=2000&auto=format&fit=crop', title: 'Pure Luxury\nin Every Piece' },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [cursorSide, setCursorSide] = useState<'left' | 'right'>('right');
  const [isHeroHovered, setIsHeroHovered] = useState(false);
  const categoryScrollRef = React.useRef<HTMLDivElement>(null);
  const serviceScrollRef = React.useRef<HTMLDivElement>(null);

  const scrollCategories = (dir: 'left' | 'right') => {
    if (categoryScrollRef.current) {
      const scrollAmount = 240;
      categoryScrollRef.current.scrollBy({ 
        left: dir === 'left' ? -scrollAmount : scrollAmount, 
        behavior: 'smooth' 
      });
    }
  };

  const scrollServices = (dir: 'left' | 'right') => {
    if (serviceScrollRef.current) {
      const scrollAmount = 300;
      serviceScrollRef.current.scrollBy({ 
        left: dir === 'left' ? -scrollAmount : scrollAmount, 
        behavior: 'smooth' 
      });
    }
  };

  // Carousel Logic
  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 8000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  // Mouse Follower
  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
    setCursorSide(e.clientX < window.innerWidth / 2 ? 'left' : 'right');
  };

  return (
    <>
      <Header />
      
      {/* Custom Cursor Trailer */}
      <motion.div
        className="cursor-follower desktop-only"
        animate={{
          x: mousePos.x - 40,
          y: mousePos.y - 40,
          opacity: isHeroHovered ? 1 : 0,
          scale: isHeroHovered ? 1 : 0.5,
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 200, mass: 0.5 }}
      >
        <div className="cursor-content">
          {cursorSide === 'left' ? <ArrowLeft size={20} /> : <ArrowRight size={20} />}
        </div>
      </motion.div>

      <main>
        <div className="luxury-light-leak" />
        {/* WOW HERO SECTION */}
        <section 
          className="hero"
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHeroHovered(true)}
          onMouseLeave={() => setIsHeroHovered(false)}
          onClick={() => (cursorSide === 'left' ? prevSlide() : nextSlide())}
          style={{ cursor: 'auto' }}
        >
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div 
              key={currentSlide}
              custom={direction}
              initial={{ x: direction > 0 ? '100%' : '-100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: direction > 0 ? '-100%' : '100%', opacity: 0 }}
              transition={{ 
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.8 }
              }}
              className="hero-bg" 
              style={{ backgroundImage: `url(${slides[currentSlide].image})` }}
            />
          </AnimatePresence>
          <div className="hero-overlay"></div>
          
          <div className="container hero-content">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              >
                <h1 style={{ whiteSpace: 'pre-line' }}>{slides[currentSlide].title}</h1>
              </motion.div>
            </AnimatePresence>
            
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.8 }}
              style={{ display: 'flex', alignItems: 'center', gap: '32px', marginTop: '24px' }}
            >
              <a href="#" className="btn-discover" style={{ cursor: 'pointer' }}>УЗНАТЬ БОЛЬШЕ &nbsp; <ArrowRight size={13} /></a>
              <p style={{ 
                maxWidth: '360px', 
                fontSize: '0.72rem', 
                color: 'rgba(255,255,255,0.65)', 
                lineHeight: '1.8', 
                margin: 0, 
                fontWeight: 600, 
                letterSpacing: '0.04em',
                fontFamily: 'var(--font-manrope), sans-serif' 
              }}>
                 Luxury Italian furniture multibrand. Ready to ship and bespoke collections for the most refined interiors worldwide.
              </p>
            </motion.div>
          </div>

          {/* Slide Indicators */}
          <div className="hero-indicators">
            {slides.map((_, i) => (
              <div key={i} className={`indicator ${i === currentSlide ? 'active' : ''}`} />
            ))}
          </div>
        </section>

        {/* CATEGORIES SELECTION - CLASSIC OLD MONEY GALLERY */}
        <section className="categories-pure-white" style={{ position: 'relative', overflow: 'hidden' }}>
          <div className="pattern-zen" style={{ opacity: 0.03 }} />
          <div className="container">
            <div className="section-header-left">
              <Reveal>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', width: '100%', marginBottom: '24px' }}>
                  <div style={{ flex: 1 }}>
                    <div className="header-ornament">
                      <span className="line"></span>
                      <span className="diamond">♦</span>
                    </div>
                    <span className="pre-label">ARCHIVE & COLLECTIONS</span>
                    <h2 className="title-zen" style={{ margin: 0 }}>Shop by Category</h2>
                  </div>
                </div>
                <p className="desc-zen" style={{ maxWidth: '400px' }}>
                  Explore our curated selection of bespoke furniture, lighting, and décor born in the most prestigious artisanal workshops across Italy.
                </p>
              </Reveal>
            </div>

            <div className="pure-white-grid" ref={categoryScrollRef}>
              {[
                { num: '01', title: 'SEATING', sub: 'Archive', img: '/category_seating_1775302678125.png' },
                { num: '02', title: 'LIGHTING', sub: 'Collection', img: '/category_lighting_1775302694998.png' },
                { num: '03', title: 'DÉCOR', sub: 'Accents', img: '/category_decor_1775302711952.png' },
                { num: '04', title: 'TABLETOP', sub: 'Dining', img: '/category_tabletop_1775302727576.png' },
              ].map((cat, idx) => (
                <Reveal key={idx} delay={0.1 * idx} direction="up">
                  <a href="/category" className="pure-category-card" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div className="arch-image-box">
                      <img src={cat.img} alt={cat.title} />
                      <div className="arch-overlay">
                        <span>DISCOVER</span>
                      </div>
                    </div>
                    <div className="card-divider" />
                    <div className="pure-text-box">
                      <span className="editorial-num">{cat.num}</span>
                      <div className="text-left">
                        <span className="card-sub">{cat.sub}</span>
                        <h3>{cat.title}</h3>
                      </div>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>

            {/* Carousel Navigation Arrows - MOVED TO BOTTOM ON MOBILE */}
            <div className="mobile-only" style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '8px' }}>
              <div 
                onClick={() => scrollCategories('left')}
                style={{ width: '28px', height: '28px', borderRadius: '50%', border: '1px solid #ddd', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', background: '#fff' }}
              >
                <ArrowLeft size={12} strokeWidth={1.2} color="#111" />
              </div>
              <div 
                onClick={() => scrollCategories('right')}
                style={{ width: '28px', height: '28px', borderRadius: '50%', border: '1px solid #111', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', background: '#fff' }}
              >
                <ArrowRight size={12} strokeWidth={1.2} color="#111" />
              </div>
            </div>
          </div>
        </section>

        <section className="section-arrivals" style={{ background: '#fcfcfc', padding: '40px 0 60px' }}>
          <div className="container">
            <div className="arrivals-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '60px' }}>
               <div style={{ textAlign: 'left', margin: 0 }}>
                 <div className="header-ornament" style={{ marginBottom: '12px' }}>
                   <span className="line" style={{ width: '40px', background: '#000' }}></span>
                   <span className="diamond" style={{ color: '#000' }}>♦</span>
                 </div>
                 <span className="pre-label" style={{ marginBottom: '16px' }}>OUR CURATION</span>
                 <h2 className="title-zen">New Arrivals</h2>
               </div>
               <a href="#" className="view-all-link" style={{ 
                 fontFamily: 'var(--font-brand-nav)', 
                 fontSize: '0.65rem', 
                 letterSpacing: '0.2em', 
                 color: '#000', 
                 textDecoration: 'none', 
                 borderBottom: '1px solid #000', 
                 paddingBottom: '8px',
                 textTransform: 'uppercase'
               }}>
                 VIEW ALL
               </a>
            </div>
            
            <div className="product-grid">
              {[
                { brand: 'Carpanese Home', name: 'ПРИСТАВНОЙ СТОЛИК ИЗ МРАМОРА ONYX', price: '4,320', src: '/luxury_arrival_table_1775260900185.png' },
                { brand: 'Тonin Casa', name: 'БАРХАТНОЕ КРЕСЛО CAMILA LODEN', price: '1,535', src: '/luxury_arrival_chair_1775260912888.png' },
                { brand: 'Delvis Unlimited', name: 'КОМОД DANIELA ИЗ ОРЕХОВОГО ДЕРЕВА', price: '30,745', src: '/luxury_arrival_credenza_1775260925457.png' },
                { brand: 'Giorgetti', name: 'СКУЛЬПТУРНАЯ НАСТОЛЬНАЯ ЛАМПА BLOW', price: '2,890', src: '/luxury_arrival_lamp_1775260938722.png' }
              ].map((p, i) => (
                <Reveal key={i} delay={i * 0.15} direction="up">
                   <div style={{ display: 'flex', flexDirection: 'column', cursor: 'pointer' }} className="artemest-card-hover luxury-card-hover">
                    <div style={{ aspectRatio: '1/1', background: '#fff', marginBottom: '24px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                      {p.src && <img src={p.src} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'contain', transition: 'transform 0.4s ease' }} onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'} onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'} />}
                    </div>
                    
                    <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontFamily: 'var(--font-brand-logo), serif', fontSize: '1rem', color: '#000', marginBottom: '12px' }}>
                        {p.brand}
                      </span>
                      <h3 style={{ fontFamily: 'var(--font-manrope), sans-serif', fontSize: '0.65rem', fontWeight: 800, letterSpacing: '0.05em', color: '#000', textTransform: 'uppercase', marginBottom: '16px', lineHeight: 1.4 }}>
                        {p.name}
                      </h3>
                      <span style={{ fontFamily: 'var(--font-manrope), sans-serif', fontSize: '0.7rem', fontWeight: 800, color: '#000', marginBottom: '16px' }}>
                        USD {p.price}
                      </span>
                      <div style={{ width: '100%', height: '1px', background: '#dcdcdc' }} />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* MEET THE ARTISANS SECTION */}
        <section className="section-artisans" style={{ backgroundColor: '#fff', padding: '60px 0', borderTop: '1px solid #eee', position: 'relative', overflow: 'hidden' }}>
          <div className="pattern-zen" />
          <div className="floating-watermark" style={{ top: '100px', left: '-50px', transform: 'rotate(-4deg)' }}>CRAFT</div>
          <div className="container">
            <div className="ornamental-line" style={{ top: '-40px' }} />
            <div className="artisans-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
              <Reveal direction="right">
                <img src="/artisan_workshop_1775302661255.png" alt="Italian Artisan Workshop" style={{ width: '100%', aspectRatio: '4/5', objectFit: 'cover' }} />
              </Reveal>
              <div className="artisans-content" style={{ paddingRight: '40px' }}>
                <Reveal direction="left">
                   <div className="header-ornament" style={{ marginBottom: '16px' }}>
                    <span className="line" style={{ width: '40px', background: '#000' }}></span>
                    <span className="diamond" style={{ color: '#000' }}>♦</span>
                  </div>
                  <span style={{ fontFamily: 'var(--font-manrope)', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.25em', color: '#666', display: 'block', marginBottom: '24px' }}>
                    CHAMPIONS OF CRAFT
                  </span>
                  <h2 style={{ fontFamily: 'var(--font-brand-logo), serif', fontSize: '3rem', color: '#111', lineHeight: '1.1', marginBottom: '32px' }}>
                    Meet the<br/>Artisans.
                  </h2>
                  <p style={{ fontFamily: 'var(--font-manrope)', fontSize: '0.9rem', color: '#444', lineHeight: '1.8', marginBottom: '40px' }}>
                    Behind every Casamia piece is a story of profound dedication. We traverse the hidden alleyways of Florence and the rolling hills of Tuscany to partner with multi-generational craftsmen. These are the masters who shape, blow, cast, and carve raw materials into transcendent interior masterpieces using techniques passed down over centuries.
                  </p>
                  <a href="#" style={{ display: 'inline-flex', alignItems: 'center', fontFamily: 'var(--font-manrope)', fontSize: '0.7rem', fontWeight: 800, color: '#111', textDecoration: 'none', letterSpacing: '0.2em', textTransform: 'uppercase', borderBottom: '1px solid #111', paddingBottom: '4px' }}>
                    DISCOVER THEIR STORIES <span style={{ marginLeft: '8px' }}>&gt;</span>
                  </a>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* AT YOUR SERVICE SECTION */}
        <section className="section-service" style={{ padding: '60px 0', background: '#F8F8F8', position: 'relative', overflow: 'hidden' }}>
          <div className="pattern-zen" style={{ opacity: 0.03 }} />
          <div className="floating-watermark" style={{ bottom: '40px', right: '-50px', transform: 'rotate(2deg)' }}>SERVICES</div>
          <div className="container">
            <div className="ornamental-line" style={{ top: '-30px' }} />
            <Reveal>
              <h2 className="service-title" style={{ fontFamily: 'var(--font-brand-logo), serif', fontSize: '2.5rem', textAlign: 'center', marginBottom: '40px', color: '#111' }}>
                Casamia at your Service
              </h2>
            </Reveal>

            <div className="service-grid" ref={serviceScrollRef} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px' }}>
              {/* Card 1 */}
              <Reveal>
                <div style={{ display: 'flex', flexDirection: 'column' }} className="service-card">
                  <img src="/service_trade_1775262070682.png" alt="Casamia Trade" style={{ width: '100%', aspectRatio: '16/10', objectFit: 'cover', marginBottom: '24px' }} />
                  <h3 style={{ fontFamily: 'var(--font-brand-logo), serif', fontSize: '2.2rem', marginBottom: '16px', color: '#111', fontWeight: '400' }}>Casamia Trade</h3>
                  <p style={{ fontFamily: 'var(--font-manrope)', fontSize: '0.85rem', color: '#444', lineHeight: '1.6', marginBottom: '24px', letterSpacing: '0.02em', minHeight: '60px' }}>
                    Discover your exclusive Trade benefits and unlock the full Casamia experience for Design professionals.
                  </p>
                  <a href="#" style={{ fontFamily: 'var(--font-manrope), sans-serif', fontSize: '0.65rem', fontWeight: 800, color: '#444', textDecoration: 'none', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                    DISCOVER MORE <span style={{ marginLeft: '4px' }}>&gt;</span>
                  </a>
                </div>
              </Reveal>

              {/* Card 2 */}
              <Reveal>
                <div style={{ display: 'flex', flexDirection: 'column' }} className="service-card">
                  <img src="/service_galleria_1775262085830.png" alt="Casamia Galleria" style={{ width: '100%', aspectRatio: '16/10', objectFit: 'cover', marginBottom: '24px' }} />
                  <h3 style={{ fontFamily: 'var(--font-brand-logo), serif', fontSize: '2.2rem', marginBottom: '16px', color: '#111', fontWeight: '400' }}>Casamia Galleria</h3>
                  <p style={{ fontFamily: 'var(--font-manrope)', fontSize: '0.85rem', color: '#444', lineHeight: '1.6', marginBottom: '24px', letterSpacing: '0.02em', minHeight: '60px' }}>
                    Visit Casamia Galleria in West Chelsea art district, New York, and discover Italian craftsmanship, design and art at its finest.
                  </p>
                  <a href="#" style={{ fontFamily: 'var(--font-manrope), sans-serif', fontSize: '0.65rem', fontWeight: 800, color: '#444', textDecoration: 'none', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                    DISCOVER MORE <span style={{ marginLeft: '4px' }}>&gt;</span>
                  </a>
                </div>
              </Reveal>

              {/* Card 3 */}
              <Reveal>
                <div style={{ display: 'flex', flexDirection: 'column' }} className="service-card">
                  <img src="/service_design_1775262098942.png" alt="Design Service" style={{ width: '100%', aspectRatio: '16/10', objectFit: 'cover', marginBottom: '24px' }} />
                  <h3 style={{ fontFamily: 'var(--font-brand-logo), serif', fontSize: '2.2rem', marginBottom: '16px', color: '#111', fontWeight: '400' }}>Design Service</h3>
                  <p style={{ fontFamily: 'var(--font-manrope)', fontSize: '0.85rem', color: '#444', lineHeight: '1.6', marginBottom: '24px', letterSpacing: '0.02em', minHeight: '60px' }}>
                    Welcome to the Casamia Design Service, a dedicated online destination designed to meet your interior decorating needs, whether big or small.
                  </p>
                  <a href="#" style={{ fontFamily: 'var(--font-manrope), sans-serif', fontSize: '0.65rem', fontWeight: 800, color: '#444', textDecoration: 'none', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                    DISCOVER MORE <span style={{ marginLeft: '4px' }}>&gt;</span>
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Service Carousel Navigation Arrows */}
            <div className="mobile-only" style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '8px' }}>
              <div 
                onClick={() => scrollServices('left')}
                style={{ width: '32px', height: '32px', borderRadius: '50%', border: '1px solid #ddd', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', background: '#fff' }}
              >
                <ArrowLeft size={14} strokeWidth={1.2} color="#111" />
              </div>
              <div 
                onClick={() => scrollServices('right')}
                style={{ width: '32px', height: '32px', borderRadius: '50%', border: '1px solid #111', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', background: '#fff' }}
              >
                <ArrowRight size={14} strokeWidth={1.2} color="#111" />
              </div>
            </div>
          </div>
        </section>

        <footer style={{ background: '#201814', color: '#D5CBBF', padding: '60px 0 30px' }}>
          <div className="container">
            <div className="footer-main" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '40px' }}>
              
              <div className="footer-logo-section" style={{ flex: '1 1 300px' }}>
                <div style={{ fontFamily: 'var(--font-brand-logo), serif', fontSize: '2.5rem', letterSpacing: '0.15em', color: '#E8E1D7', lineHeight: 1, marginBottom: '20px' }}>
                  CASAMIA
                </div>
                <p style={{ fontFamily: 'var(--font-manrope)', fontSize: '0.65rem', color: '#A89B8F', lineHeight: '1.8', letterSpacing: '0.05em', maxWidth: '300px', textTransform: 'uppercase' }}>
                  The premier destination for luxury interior pieces. Curating artistry and architectural excellence.
                </p>
              </div>

              <div className="footer-link-group" style={{ flex: '1 1 150px', display: 'flex', flexDirection: 'column', gap: '16px', fontFamily: 'var(--font-manrope)', fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                <span style={{ color: '#fff', fontWeight: 700, letterSpacing: '0.2em', marginBottom: '8px' }}>CONTACT</span>
                <a href="tel:+998935653801" style={{ color: '#A89B8F', textDecoration: 'none', transition: 'color 0.3s ease' }} onMouseOver={e=>e.currentTarget.style.color='#fff'} onMouseOut={e=>e.currentTarget.style.color='#A89B8F'}>+998 93 565 38 01</a>
                <a href="mailto:concierge@casamia.uz" style={{ color: '#A89B8F', textDecoration: 'none', transition: 'color 0.3s ease' }} onMouseOver={e=>e.currentTarget.style.color='#fff'} onMouseOut={e=>e.currentTarget.style.color='#A89B8F'}>concierge@casamia.uz</a>
                <a href="#" style={{ color: '#A89B8F', textDecoration: 'none', transition: 'color 0.3s ease' }} onMouseOver={e=>e.currentTarget.style.color='#fff'} onMouseOut={e=>e.currentTarget.style.color='#A89B8F'}>Telegram / WhatsApp</a>
              </div>
              
              <div className="footer-link-group" style={{ flex: '1 1 150px', display: 'flex', flexDirection: 'column', gap: '16px', fontFamily: 'var(--font-manrope)', fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                <span style={{ color: '#fff', fontWeight: 700, letterSpacing: '0.2em', marginBottom: '8px' }}>COMPANY</span>
                <a href="/about" style={{ color: '#A89B8F', textDecoration: 'none', transition: 'color 0.3s ease' }} onMouseOver={e=>e.currentTarget.style.color='#fff'} onMouseOut={e=>e.currentTarget.style.color='#A89B8F'}>About Casamia</a>
                <a href="#" style={{ color: '#A89B8F', textDecoration: 'none', transition: 'color 0.3s ease' }} onMouseOver={e=>e.currentTarget.style.color='#fff'} onMouseOut={e=>e.currentTarget.style.color='#A89B8F'}>Our Artisans</a>
                <a href="#" style={{ color: '#A89B8F', textDecoration: 'none', transition: 'color 0.3s ease' }} onMouseOver={e=>e.currentTarget.style.color='#fff'} onMouseOut={e=>e.currentTarget.style.color='#A89B8F'}>Instagram</a>
              </div>

              <div className="footer-link-group" style={{ flex: '1 1 150px', display: 'flex', flexDirection: 'column', gap: '16px', fontFamily: 'var(--font-manrope)', fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                <span style={{ color: '#fff', fontWeight: 700, letterSpacing: '0.2em', marginBottom: '8px' }}>LEGAL</span>
                <a href="#" style={{ color: '#A89B8F', textDecoration: 'none', transition: 'color 0.3s ease' }} onMouseOver={e=>e.currentTarget.style.color='#fff'} onMouseOut={e=>e.currentTarget.style.color='#A89B8F'}>Privacy Policy</a>
                <a href="#" style={{ color: '#A89B8F', textDecoration: 'none', transition: 'color 0.3s ease' }} onMouseOver={e=>e.currentTarget.style.color='#fff'} onMouseOut={e=>e.currentTarget.style.color='#A89B8F'}>Terms of Service</a>
                <a href="#" style={{ color: '#A89B8F', textDecoration: 'none', transition: 'color 0.3s ease' }} onMouseOver={e=>e.currentTarget.style.color='#fff'} onMouseOut={e=>e.currentTarget.style.color='#A89B8F'}>Shipping Info</a>
              </div>
            </div>
            
            <div className="footer-bottom-bar" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '60px', paddingTop: '30px', borderTop: '1px solid rgba(213, 203, 191, 0.1)', fontFamily: 'var(--font-manrope)', fontSize: '0.6rem', letterSpacing: '0.2em' }}>
              <p style={{ color: '#887B6F' }}>
                © 2026 CASAMIA. ALL RIGHTS RESERVED. <span className="hide-mobile" style={{ padding: '0 12px', color: '#555', opacity: 0.5 }}>|</span> 
                MADE BY <span style={{ color: '#E8E1D7', fontWeight: 700, marginLeft: '4px' }}>PRO AI</span>
              </p>
              <div className="footer-locations">
                <span style={{ color: '#A89B8F', opacity: 0.4, letterSpacing: '0.3em' }}>TASHKENT • MILAN • MOSCOW</span>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
