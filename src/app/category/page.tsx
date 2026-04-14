'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, ChevronDown, Search, User, Bookmark, ShoppingBag } from 'lucide-react';
import Header from '@/components/Header';
import Reveal from '@/components/Reveal';

export default function CategoryPage() {
  const products = [
    { id: 1, name: 'Tobia Scarpa Armchair', brand: 'CASSINA', price: '4,500', img: '/category_seating_1775302678125.png' },
    { id: 2, name: 'Murano Glass Chandelier', brand: 'BAROVIER & TOSO', price: '12,900', img: '/category_lighting_1775302694998.png' },
    { id: 3, name: 'Marble Curvature Vase', brand: 'SALVATORI', price: '1,200', img: '/category_decor_1775302711952.png' },
    { id: 4, name: 'Crystal Dining Set', brand: 'BACCARAT', price: '3,800', img: '/category_tabletop_1775302727576.png' },
    { id: 5, name: 'Bouclé Lounge Chair', brand: 'MINOTTI', price: '5,100', img: '/luxury_arrival_chair_1775260912888.png' },
    { id: 6, name: 'Canaletto Walnut Credenza', brand: 'PORADA', price: '8,400', img: '/luxury_arrival_credenza_1775260925457.png' },
    { id: 7, name: 'Brass sculptural Lamp', brand: 'FLOS', price: '2,900', img: '/luxury_arrival_lamp_1775260938722.png' },
    { id: 8, name: 'Travertine Coffee Table', brand: 'B&B ITALIA', price: '6,200', img: '/luxury_arrival_table_1775260900185.png' },
  ];

  return (
    <div style={{ backgroundColor: '#FCFCFC', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header variant="dark" />
      
      <main style={{ flex: 1 }}>
        <div className="luxury-light-leak" />
        
        {/* CATEGORY BANNER */}
        <div className="category-hero" style={{ backgroundColor: '#EDEAE4', borderBottom: '1px solid #D5CBBF', position: 'relative', overflow: 'hidden' }}>
          <div className="pattern-zen" style={{ opacity: 0.05 }} />
          
          <div className="container">
            <div style={{ display: 'flex', gap: '8px', fontFamily: 'var(--font-manrope)', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: '#666', marginBottom: '24px' }}>
               <a href="/" style={{ textDecoration: 'none', color: '#666' }}>HOME</a>
               <span>/</span>
               <span style={{ color: '#111', fontWeight: 600 }}>FURNITURE</span>
            </div>
            <h1 style={{ fontFamily: 'var(--font-brand-logo), serif', fontSize: 'clamp(2.5rem, 8vw, 4rem)', color: '#111', margin: '0 0 16px', lineHeight: 1 }}>
              Furniture
            </h1>
            <p style={{ fontFamily: 'var(--font-manrope)', fontSize: 'clamp(0.7rem, 3vw, 0.85rem)', color: '#444', maxWidth: '600px', lineHeight: '1.8', fontWeight: 500, letterSpacing: '0.02em' }}>
              Explore our extensive catalog of Italian luxury furniture. From timeless heritage pieces to 
              avant-garde contemporary designs, curated for the most refined aesthetics.
            </p>
          </div>
        </div>

        {/* MAIN CONTENT AREA */}
        <div className="container" style={{ padding: '60px 0', display: 'flex', gap: '60px', position: 'relative' }}>
          <div className="pattern-zen" style={{ opacity: 0.02, top: '200px' }} />
          
          {/* LEFTHAND FILTER */}
          <aside className="desktop-only" style={{ width: '280px', flexShrink: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '40px', borderBottom: '1px solid #111', paddingBottom: '16px' }}>
               <h3 style={{ fontFamily: 'var(--font-brand-logo), serif', fontSize: '1.8rem', color: '#111', margin: 0 }}>Filter</h3>
               <Filter size={18} color="#111" strokeWidth={1.2} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', fontFamily: 'var(--font-manrope)' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', marginBottom: '16px' }}>
                  <h4 style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', margin: 0, color: '#111' }}>CATEGORY</h4>
                  <ChevronDown size={16} color="#111" />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {['Seating (43)', 'Tables (28)', 'Storage (15)', 'Beds (9)'].map(item => (
                    <label key={item} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.8rem', color: '#444', cursor: 'pointer' }}>
                      <input type="checkbox" style={{ width: '16px', height: '16px', accentColor: '#111' }} /> {item}
                    </label>
                  ))}
                </div>
              </div>
              <div style={{ height: '1px', backgroundColor: '#e0e0e0' }} />
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', marginBottom: '16px' }}>
                  <h4 style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', margin: 0, color: '#111' }}>DESIGNER</h4>
                  <ChevronDown size={16} color="#111" />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {['Visionnaire', 'Minotti', 'Baxter', 'Poltrona Frau'].map(item => (
                    <label key={item} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.8rem', color: '#444', cursor: 'pointer' }}>
                      <input type="checkbox" style={{ width: '16px', height: '16px', accentColor: '#111' }} /> {item}
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* RIGHTHAND PRODUCT GRID */}
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', marginTop: '24px' }}>
              <span style={{ fontFamily: 'var(--font-manrope)', fontSize: '0.75rem', color: '#444' }}>8 Products</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontFamily: 'var(--font-manrope)', fontSize: '0.75rem' }}>
                 <span className="desktop-only" style={{ color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Sort:</span>
                 <select style={{ border: 'none', background: 'transparent', outline: 'none', fontWeight: 800, fontSize: '0.75rem', cursor: 'pointer', fontFamily: 'var(--font-manrope)', textTransform: 'uppercase' }}>
                   <option>Featured</option>
                   <option>Price: Low to High</option>
                   <option>Price: High to Low</option>
                   <option>Newest Arrivals</option>
                 </select>
              </div>
            </div>

            <div className="product-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '40px' }}>
              {products.map((p, idx) => (
                <Reveal key={p.id} delay={idx * 0.1}>
                  <div style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column' }} className="artemest-card-hover luxury-card-hover">
                    <div style={{ width: '100%', aspectRatio: '1/1', overflow: 'hidden', background: '#fff', marginBottom: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <img 
                        src={p.img} 
                        alt={p.name} 
                        style={{ width: '100%', height: '100%', objectFit: 'contain', transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)' }} 
                      />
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

            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '80px' }}>
               <button className="btn-discover" style={{ background: 'transparent', border: '1px solid #111', padding: '16px 48px', fontFamily: 'var(--font-manrope)', fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.2em', cursor: 'pointer', transition: 'all 0.3s ease', color: '#111' }}>
                 LOAD MORE
               </button>
            </div>
          </div>
        </div>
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
