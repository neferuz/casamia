'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, User, ShoppingBag, Bookmark, Menu, Globe, Phone, X, ArrowUpRight, ChevronDown } from 'lucide-react';

const megaMenuData: Record<string, any> = {
  'FURNITURE': {
    columns: [
      { title: 'ПО ТИПУ', items: ['Диваны', 'Кресла', 'Кровати', 'Столы', 'Стулья', 'Хранение'] },
      { title: 'ПО КОМНАТЕ', items: ['Гостиная', 'Спальня', 'Столовая', 'Кабинет', 'Garden'] },
      { title: 'БРЕНДЫ', items: ['Giorgetti', 'Carpanese Home', 'Tonin Casa', 'Delvis', 'Gallotti&Radice'] },
      { title: 'BESTSELLERS', items: ['Artisanal Tables', 'Iconic Seating', 'Bespoke Beds'] },
    ],
    featured: {
      title: 'Besana Moquette Collection',
      label: 'LATEST CRAFT',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=600&auto=format&fit=crop'
    }
  },
  'LIGHTING': {
    columns: [
      { title: 'CEILING', items: ['Chandeliers', 'Pendants', 'Flush Mounts'] },
      { title: 'WALL & FLOOR', items: ['Sconces', 'Floor Lamps', 'Table Lamps'] },
      { title: 'SPECIAL', items: ['Outdoor Lighting', 'Limited Editions'] },
    ],
    featured: {
      title: 'Venini Murano Glass',
      label: 'ARTISAN SPOTLIGHT',
      image: 'https://images.unsplash.com/photo-1513506491742-1d60a1f47963?q=80&w=600&auto=format&fit=crop'
    }
  },
  'DÉCOR': {
    columns: [
      { title: 'ACCENTS', items: ['Vases', 'Sculptures', 'Trays & Boxes'] },
      { title: 'WALL', items: ['Mirrors', 'Wall Art', 'Clocks'] },
      { title: 'TEXTILES', items: ['Pillows', 'Throws', 'Carpets'] },
    ],
    featured: {
      title: 'Ginori 1735 Porcelain',
      label: 'EDITORIAL PICK',
      image: 'https://images.unsplash.com/photo-1565193298429-f0bb21bdd9d0?q=80&w=600&auto=format&fit=crop'
    }
  },
  'TABLETOP': {
    columns: [
      { title: 'DINING', items: ['Dinnerware', 'Glassware', 'Flatware'] },
      { title: 'SERVICE', items: ['Serving Bowls', 'Platters', 'Pitchers'] },
    ],
    featured: {
      title: 'Tableaux Ceramics',
      label: 'DINING ELEGANCE',
      image: 'https://images.unsplash.com/photo-1577232386696-35bb58f6fe21?q=80&w=600&auto=format&fit=crop'
    }
  },
  'ART': {
    columns: [
      { title: 'PAINTINGS', items: ['Oil on Canvas', 'Abstract', 'Classic'] },
      { title: 'PHOTOGRAPHY', items: ['Black & White', 'Architectural'] },
    ],
    featured: {
      title: 'The Milan Galleria',
      label: 'NEW EXHIBITION',
      image: '/luxury_art_old_money_1775257157754.png'
    }
  }
};

interface HeaderProps {
  variant?: 'light' | 'dark';
}

export default function Header({ variant = 'light' }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock scroll when menu/search is open
  useEffect(() => {
    if (isMobileMenuOpen || isSearchOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen, isSearchOpen]);

  const headerColor = isScrolled ? '#111' : (variant === 'dark' ? '#111' : '#fff');
  const headerBg = isScrolled ? 'rgba(255,255,255,0.98)' : 'transparent';
  const borderColor = isScrolled ? 'rgba(0,0,0,0.1)' : (variant === 'dark' ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.3)');

  return (
    <>
      <div className="artemest-top-bar" style={{ position: 'relative', zIndex: 2000, background: '#000', color: '#fff', fontSize: '9px', height: '36px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 40px', letterSpacing: '0.15em', textTransform: 'uppercase', fontFamily: 'var(--font-manrope), sans-serif' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Globe size={14} strokeWidth={1.2} /> USA ($)</div>
           <div style={{ width: '1px', height: '14px', background: '#333' }}></div>
           <div>LANGUAGE: ENG</div>
        </div>
        <div className="desktop-only" style={{ letterSpacing: '0.15em', fontWeight: 600 }}>DISCOVER OUR SELECTION OF READY TO SHIP PIECES! SHOP NOW &gt;</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <a href="#" className="desktop-only" style={{ textDecoration: 'none', color: '#fff' }}>ABOUT CASAMIA</a>
          <a href="#" style={{ textDecoration: 'none', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}><Phone size={14} strokeWidth={1.2} /> CONTACT US</a>
        </div>
      </div>

      <header className="artemest-header" onMouseLeave={() => setActiveMenu(null)} style={{ 
        position: isScrolled ? 'fixed' : 'absolute', 
        top: isScrolled ? 0 : '36px', 
        width: '100%', 
        zIndex: 1500, 
        padding: isScrolled ? '8px 20px' : '16px 20px', 
        background: headerBg, 
        borderBottom: isScrolled ? '1px solid rgba(0,0,0,0.05)' : 'none', 
        display: 'grid', 
        gridTemplateColumns: '1fr auto 1fr', 
        transition: 'all 0.4s ease' 
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
           <Menu className="mobile-only" size={20} color={headerColor} strokeWidth={1.2} onClick={() => setIsMobileMenuOpen(true)} style={{ cursor: 'pointer' }} />
           <a href="#" className="desktop-only" style={{ color: isScrolled ? '#444' : (variant === 'dark' ? '#444' : '#fff'), fontSize: '11px', fontWeight: 600, letterSpacing: '0.15em', textDecoration: 'none', fontFamily: 'var(--font-manrope)', transition: 'color 0.4s ease' }}>TRADE PROGRAM &gt;</a>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: isScrolled ? '4px' : '10px', transition: 'gap 0.4s ease' }}>
          <motion.a 
              className={`brand-logo-text ${isScrolled ? 'scrolled' : ''}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              href="/" 
              style={{ color: headerColor, fontSize: isScrolled ? '1.4rem' : '1.8rem', transition: 'font-size 0.4s ease' }}
          >
            CASAMIA
          </motion.a>
          
          <div className="desktop-only" style={{ display: 'flex', gap: '32px', fontSize: '10px', color: isScrolled ? '#666' : (variant === 'dark' ? '#666' : '#fff'), letterSpacing: '0.15em', textTransform: 'uppercase', fontFamily: 'var(--font-manrope)', opacity: isScrolled ? 0 : 1, transform: isScrolled ? 'translateY(-10px)' : 'translateY(0)', height: isScrolled ? 0 : 'auto', overflow: 'hidden', transition: 'all 0.3s ease' }}>
             <a href="#" style={{ textDecoration: 'none', color: 'inherit', opacity: 0.9 }}>INSPIRATION</a>
             <a href="#" style={{ textDecoration: 'none', color: 'inherit', opacity: 0.9 }}>CHAMPIONS OF CRAFT</a>
             <a href="#" style={{ textDecoration: 'none', color: 'inherit', opacity: 0.9 }}>ARTISANS</a>
          </div>

          <div className="desktop-only" style={{ display: 'flex', gap: '32px', fontSize: '12px', color: headerColor, letterSpacing: '0.1em', fontWeight: 800, fontFamily: 'var(--font-manrope), Arial, sans-serif', transition: 'color 0.4s ease' }}>
             <a href="/category" onMouseEnter={() => setActiveMenu('FURNITURE')} style={{ textDecoration: 'none', color: 'inherit' }}>FURNITURE</a>
             <a href="/category" onMouseEnter={() => setActiveMenu('LIGHTING')} style={{ textDecoration: 'none', color: 'inherit' }}>LIGHTING</a>
             <a href="/category" onMouseEnter={() => setActiveMenu('DÉCOR')} style={{ textDecoration: 'none', color: 'inherit' }}>DÉCOR</a>
             <a href="/category" onMouseEnter={() => setActiveMenu('TABLETOP')} style={{ textDecoration: 'none', color: 'inherit' }}>TABLETOP</a>
             <a href="/category" onMouseEnter={() => setActiveMenu('ART')} style={{ textDecoration: 'none', color: 'inherit' }}>ART</a>
             <a href="/category" style={{ textDecoration: 'none', color: 'inherit' }}>LIFESTYLE</a>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '16px' }}>
           <div 
             className="desktop-only" 
             onClick={() => setIsSearchOpen(true)}
             style={{ display: 'flex', alignItems: 'center', borderBottom: `1px solid ${borderColor}`, paddingBottom: '4px', gap: '8px', cursor: 'pointer', transition: 'border-color 0.4s ease' }}
           >
             <span style={{ color: headerColor, fontSize: '11px', letterSpacing: '0.1em', fontFamily: 'var(--font-manrope)', opacity: 0.8 }}>SEARCH CASAMIA</span>
             <Search size={16} color={headerColor} strokeWidth={1.2} style={{ transition: 'color 0.4s ease' }} />
           </div>
           
           <Search className="mobile-only" onClick={() => setIsSearchOpen(true)} size={18} color={headerColor} strokeWidth={1.2} style={{ cursor: 'pointer', transition: 'color 0.4s ease' }} />
           <User size={18} color={headerColor} strokeWidth={1.2} style={{ cursor: 'pointer', transition: 'color 0.4s ease' }} />
           <Bookmark className="desktop-only" size={20} color={headerColor} strokeWidth={1.2} style={{ cursor: 'pointer', transition: 'color 0.4s ease' }} />
        </div>
      </header>

      {/* MEGA MENU OVERLAY */}
      <div 
        className={`mega-menu-overlay ${activeMenu ? 'active' : ''}`}
        onMouseEnter={() => setActiveMenu(activeMenu)}
        onMouseLeave={() => setActiveMenu(null)}
        style={{ top: isScrolled ? '68px' : '190px', transition: 'top 0.4s ease' }}
      >
        <AnimatePresence>
          {activeMenu && megaMenuData[activeMenu] && (
            <motion.div 
              initial={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0)' }}
              exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mega-menu-container"
            >
              {megaMenuData[activeMenu].columns.map((col: any, idx: number) => (
                <motion.div 
                  key={idx} 
                  className="mega-menu-column"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + idx * 0.05 }}
                >
                  <h3>{col.title}</h3>
                  <ul>
                    {col.items.map((item: string, i: number) => (
                      <li key={i}><a href="/category">{item}</a></li>
                    ))}
                  </ul>
                </motion.div>
              ))}
              
              <motion.div 
                className="featured-mega-item"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
              >
                <img src={megaMenuData[activeMenu].featured.image} alt="Featured" />
                <div className="featured-mega-content">
                  <span>{megaMenuData[activeMenu].featured.label}</span>
                  <h4>{megaMenuData[activeMenu].featured.title}</h4>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* MOBILE DRAWER OVERLAY */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', zIndex: 3000, backdropFilter: 'blur(10px)' }}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              style={{ position: 'fixed', top: 0, left: 0, bottom: 0, width: '100%', background: '#EDEAE4', zIndex: 3001, padding: '40px 32px', display: 'flex', flexDirection: 'column', overflowY: 'auto' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                <span style={{ fontFamily: 'var(--font-brand-logo), serif', fontSize: '2.2rem', color: '#111', letterSpacing: '0.05em' }}>CASAMIA</span>
                <div onClick={() => setIsMobileMenuOpen(false)} style={{ cursor: 'pointer', padding: '12px' }}>
                   <X size={26} strokeWidth={1} color="#111" />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', marginTop: '40px' }}>
                {/* Accordion Categories */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                   <div 
                     onClick={() => setActiveMenu(activeMenu === 'mob-cats' ? null : 'mob-cats')}
                     style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', borderBottom: '1px solid rgba(0,0,0,0.05)', paddingBottom: '16px' }}
                   >
                     <span style={{ fontFamily: 'var(--font-manrope)', fontSize: '1.2rem', fontWeight: 800, letterSpacing: '0.15em', color: '#111' }}>КАТЕГОРИИ</span>
                     <motion.div animate={{ rotate: activeMenu === 'mob-cats' ? 180 : 0 }}>
                        <ChevronDown size={20} strokeWidth={1} color="#111" />
                     </motion.div>
                   </div>
                   
                   <AnimatePresence>
                     {activeMenu === 'mob-cats' && (
                       <motion.div 
                         initial={{ height: 0, opacity: 0, overflow: 'hidden' }}
                         animate={{ height: 'auto', opacity: 1 }}
                         exit={{ height: 0, opacity: 0 }}
                         style={{ display: 'flex', flexDirection: 'column', gap: '20px', paddingLeft: '16px' }}
                       >
                         {['FURNITURE', 'LIGHTING', 'DÉCOR', 'TABLETOP', 'ART'].map(cat => (
                           <a key={cat} href="/category" style={{ fontFamily: 'var(--font-brand-logo), serif', fontSize: '1.4rem', color: '#444', textDecoration: 'none' }}>{cat}</a>
                         ))}
                       </motion.div>
                     )}
                   </AnimatePresence>

                   <a href="/about" style={{ fontFamily: 'var(--font-manrope)', fontSize: '1.2rem', fontWeight: 800, letterSpacing: '0.15em', color: '#111', textDecoration: 'none', borderBottom: '1px solid rgba(0,0,0,0.05)', paddingBottom: '16px' }}>О НАС</a>
                   <a href="#" style={{ fontFamily: 'var(--font-manrope)', fontSize: '1.2rem', fontWeight: 800, letterSpacing: '0.15em', color: '#111', textDecoration: 'none', borderBottom: '1px solid rgba(0,0,0,0.05)', paddingBottom: '16px' }}>КОНТАКТЫ</a>
                </div>

                {/* Footer Section */}
                <div style={{ marginTop: 'auto', paddingTop: '40px' }}>
                  <a href="tel:+998935653801" style={{ display: 'block', fontFamily: 'var(--font-manrope)', fontSize: '1.2rem', fontWeight: 800, color: '#111', textDecoration: 'none', marginBottom: '24px' }}>
                    +998 93 565 38 01
                  </a>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
                    <a href="#" style={{ fontFamily: 'var(--font-manrope)', fontSize: '0.75rem', fontWeight: 800, color: '#111', textDecoration: 'none', letterSpacing: '0.1em' }}>INSTAGRAM</a>
                    <a href="#" style={{ fontFamily: 'var(--font-manrope)', fontSize: '0.75rem', fontWeight: 800, color: '#111', textDecoration: 'none', letterSpacing: '0.1em' }}>TELEGRAM</a>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* LUXURY SEARCH OVERLAY */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            className="search-overlay"
            style={{ position: 'fixed', inset: 0, background: 'rgba(255,255,255,0.98)', zIndex: 5000, backdropFilter: 'blur(50px)', overflowY: 'auto' }}
          >
            <div onClick={() => setIsSearchOpen(false)} style={{ position: 'absolute', top: '24px', right: '24px', cursor: 'pointer', zIndex: 10 }}>
              <X className="search-close-icon" size={24} strokeWidth={1} />
            </div>
            
            <div className="container search-overlay-inner" style={{ paddingTop: '100px', paddingBottom: '60px' }}>
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                <span className="search-label" style={{ fontFamily: 'var(--font-manrope)', fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: '#888', display: 'block', marginBottom: '24px' }}>SEARCH</span>
                
                <div className="search-input-wrap" style={{ position: 'relative', borderBottom: '1px solid #111', paddingBottom: '8px' }}>
                  <input 
                    autoFocus
                    type="text" 
                    placeholder="Furniture, Lighting, Artisans..." 
                    className="luxury-search-input"
                    style={{ 
                      width: '100%', 
                      background: 'transparent', 
                      border: 'none', 
                      fontFamily: 'var(--font-brand-logo), serif', 
                      padding: '12px 0', 
                      outline: 'none', 
                      color: '#111'
                    }} 
                  />
                  <Search className="desktop-only" size={24} style={{ position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)', opacity: 0.3 }} />
                </div>
                
                <div className="search-trending-section" style={{ marginTop: '48px' }}>
                  <span style={{ fontFamily: 'var(--font-manrope)', fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#aaa', display: 'block', marginBottom: '24px' }}>TRENDING KEYWORDS</span>
                  <div className="search-tags-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '16px' }}>
                    {['Modern Sofas', 'Designer Lighting', 'Italian Marble', 'New Arrivals', 'Artisans', 'Trade Program'].map((tag, idx) => (
                      <motion.a 
                        key={idx}
                        href="/category"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + idx * 0.05 }}
                        className="search-tag-item"
                        style={{ color: '#000', textDecoration: 'none', fontSize: '0.75rem', fontFamily: 'var(--font-manrope)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}
                      >
                        <ArrowUpRight size={14} style={{ opacity: 0.3 }} /> {tag}
                      </motion.a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
