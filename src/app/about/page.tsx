'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import { ArrowUpRight, Award, Globe, Users } from 'lucide-react';

const Reveal = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>
);

export default function AboutPage() {
  return (
    <div style={{ backgroundColor: '#FCFCFC', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header variant="dark" />
      
      <main style={{ flex: 1 }}>
        {/* HERO SECTION - REINVENTED SPLIT SCREEN */}
        <section style={{ minHeight: '100vh', position: 'relative', display: 'flex', alignItems: 'center', overflow: 'hidden', backgroundColor: '#F8F6F3', padding: '100px 0' }}>
          <div className="pattern-zen" style={{ opacity: 0.15 }} />
          <div className="luxury-light-leak" />
          
          <div className="container about-hero-grid" style={{ position: 'relative', zIndex: 10 }}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="pre-label" style={{ color: '#888', marginBottom: '32px' }}>
                GENUINE ITALIAN HERITAGE
              </span>
              <h1 className="title-zen" style={{ fontSize: 'clamp(2.5rem, 8vw, 6rem)', lineHeight: 0.95, marginBottom: '40px' }}>
                The <br/> Heritage <br/> of Casamia
              </h1>
              <p className="desc-zen" style={{ maxWidth: '400px', marginBottom: '40px', fontSize: 'clamp(0.85rem, 2vw, 0.95rem)' }}>
                A legacy of curating the world’s most refined artisanal masterpieces for the discerning architecture of your home.
              </p>
              <div style={{ width: '80px', height: '1px', background: '#111', margin: '0 auto 0 0' }} className="mobile-center-margin" />
            </motion.div>

            <motion.div 
              initial={{ scale: 1.05, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
              style={{ position: 'relative', height: 'clamp(300px, 60vh, 80vh)', borderRadius: '4px', overflow: 'hidden', boxShadow: '0 40px 100px rgba(0,0,0,0.1)' }}
            >
              <img 
                src="/luxury_art_old_money_1775257157754.png" 
                alt="Casamia Heritage" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div className="floating-watermark" style={{ bottom: '40px', right: '-60px', color: '#fff', opacity: 0.2, transform: 'rotate(-90deg)', fontSize: '6rem' }}>HERITAGE</div>
            </motion.div>
          </div>
        </section>

        {/* PHILOSOPHY SECTION - TIGHTER COMPOSITION */}
        <section style={{ padding: '80px 0', position: 'relative', backgroundColor: '#fff', borderBottom: '1px solid #eee' }}>
          <div className="pattern-zen" style={{ opacity: 0.05, right: '0', top: '10%' }} />
          <div className="container about-philosophy-grid">
            <Reveal>
              <div style={{ position: 'relative' }}>
                <img 
                  src="/artisan_workshop_1775302661255.png" 
                  alt="Design Philosophy" 
                  style={{ width: '100%', aspectRatio: '1/1', objectFit: 'cover', borderRadius: '2px' }}
                />
                <div className="desktop-only" style={{ position: 'absolute', top: '-30px', right: '-30px', width: '100%', height: '100%', background: '#F8F6F3', zIndex: -1 }}></div>
              </div>
            </Reveal>
            
            <Reveal delay={0.2}>
              <span className="pre-label" style={{ color: '#888', marginBottom: '24px' }}>
                 PHILOSOPHY
              </span>
              <h2 className="title-zen" style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', marginBottom: '32px' }}>
                Curating the Art <br/> of Living well.
              </h2>
              <div className="desc-zen" style={{ fontSize: '0.9rem' }}>
                <p style={{ marginBottom: '24px' }}>
                  Casamia is more than a boutique; it is a bridge between the historical craftsmanship of Italy and the refined interiors of Central Asia. 
                </p>
                <p>
                  We believe that luxury is not just an aesthetic—it is a tactile emotion, a timeless quality that transforms a space into a sanctuary of architectural excellence and cultural heritage.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* NUMBERS / STATS - HIGH DENSITY */}
        <section style={{ padding: '80px 0', backgroundColor: '#111', color: '#fff', position: 'relative', overflow: 'hidden' }}>
          <div className="pattern-zen" style={{ opacity: 0.1 }} />
          <div className="container">
            <div className="about-stats-grid">
              {[
                { label: 'BRANDS', value: '45+', icon: Globe },
                { label: 'YEARS', value: '12', icon: Award },
                { label: 'PROJECTS', value: '800+', icon: ArrowUpRight },
                { label: 'ARTISANS', value: '250+', icon: Users },
              ].map((stat, idx) => (
                <Reveal key={stat.label} delay={idx * 0.1}>
                  <div style={{ textAlign: 'center' }}>
                    <stat.icon size={22} color="#D5CBBF" strokeWidth={1} style={{ marginBottom: '20px' }} />
                    <h3 style={{ fontFamily: 'var(--font-brand-logo), serif', fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', color: '#E8E1D7', margin: '0 0 8px', letterSpacing: '0.05em' }}>{stat.value}</h3>
                    <span style={{ fontFamily: 'var(--font-manrope)', fontSize: '0.65rem', color: '#A89B8F', letterSpacing: '0.2em', fontWeight: 800 }}>{stat.label}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* MASTERY SECTION - ARCHITECTURAL LIST */}
        <section style={{ padding: '80px 0', backgroundColor: '#fff', position: 'relative' }}>
          <div className="pattern-zen" style={{ opacity: 0.1 }} />
          <div className="container about-mastery-grid">
            <Reveal>
              <div style={{ position: 'relative' }} className="sticky-mobile-reset">
                <span className="pre-label" style={{ color: '#888', marginBottom: '24px' }}>
                   OUR PROCESS
                </span>
                <h2 className="title-zen" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', margin: 0 }}>The Hand <br/> of the <br/> Master</h2>
              </div>
            </Reveal>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(40px, 8vw, 80px)' }}>
              {[
                { num: '01', title: 'Curated Selection', text: 'We personally visit the most prestigious workshops in Brianza and beyond to select pieces that meet our uncompromising standards of material, form, and longevity.' },
                { num: '02', title: 'Bespoke Curation', text: 'Our design specialists create compositions that respect the architectural integrity of your space while introducing the soul of Italian heritage.' },
                { num: '03', title: 'Artisanal Preservation', text: 'From climate-controlled logistics to artisanal installation, we ensure that every piece is delivered and maintained as a growing family heirloom.' }
              ].map((step, idx) => (
                <Reveal key={idx} delay={idx * 0.1}>
                  <div style={{ display: 'flex', gap: '30px', borderTop: '1px solid #111', paddingTop: '32px' }}>
                    <span style={{ fontFamily: 'var(--font-brand-logo), serif', fontSize: '1.8rem', color: '#111', opacity: 0.3 }}>{step.num}</span>
                    <div>
                      <h3 style={{ fontFamily: 'var(--font-brand-logo), serif', fontSize: 'clamp(1.5rem, 4vw, 2.2rem)', marginBottom: '16px', color: '#111' }}>{step.title}</h3>
                      <p className="desc-zen" style={{ fontSize: '0.9rem', maxWidth: '500px' }}>
                        {step.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA SECTION - COMPACT & DRAMATIC */}
        <section style={{ padding: '100px 0', textAlign: 'center', backgroundColor: '#F8F6F3', position: 'relative' }}>
          <div className="pattern-zen" style={{ opacity: 0.12 }} />
          <div className="container">
            <Reveal>
              <h2 className="title-zen" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', marginBottom: '60px' }}>
                Visit our Galleria <br/> in Tashkent.
              </h2>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '32px' }}>
                <button className="btn-discover" style={{ 
                  background: '#111', color: '#fff', padding: '20px 48px', border: 'none', 
                  fontFamily: 'var(--font-manrope)', fontSize: '0.75rem', fontWeight: 800, 
                  letterSpacing: '0.25em', textTransform: 'uppercase', cursor: 'pointer' 
                }}>
                  GET DIRECTIONS
                </button>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer style={{ background: '#201814', color: '#D5CBBF', padding: '60px 0 30px' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '40px' }}>
            <div style={{ flex: '1 1 300px' }}>
              <div style={{ fontFamily: 'var(--font-brand-logo), serif', fontSize: '2.5rem', letterSpacing: '0.15em', color: '#E8E1D7', lineHeight: 1, marginBottom: '20px' }}>
                CASAMIA
              </div>
              <p style={{ fontFamily: 'var(--font-manrope)', fontSize: '0.65rem', color: '#A89B8F', lineHeight: '1.8', letterSpacing: '0.05em', maxWidth: '300px', textTransform: 'uppercase' }}>
                The premier destination for luxury interior pieces. Curating artistry and architectural excellence.
              </p>
            </div>
            <div style={{ flex: '1 1 150px', display: 'flex', flexDirection: 'column', gap: '16px', fontFamily: 'var(--font-manrope)', fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              <span style={{ color: '#fff', fontWeight: 700, letterSpacing: '0.2em', marginBottom: '8px' }}>CONTACT</span>
              <a href="tel:+998935653801" style={{ color: '#A89B8F', textDecoration: 'none' }}>+998 93 565 38 01</a>
              <a href="mailto:concierge@casamia.uz" style={{ color: '#A89B8F', textDecoration: 'none' }}>concierge@casamia.uz</a>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '60px', paddingTop: '30px', borderTop: '1px solid rgba(213, 203, 191, 0.1)', fontFamily: 'var(--font-manrope)', fontSize: '0.6rem', letterSpacing: '0.2em' }}>
            <p style={{ color: '#887B6F' }}>© 2026 CASAMIA LUXURY. ALL RIGHTS RESERVED.</p>
            <span style={{ color: '#A89B8F', opacity: 0.4 }}>TASHKENT • MILAN • NEW YORK</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
