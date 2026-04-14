'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Cloud, MessageSquare, Terminal, Zap } from 'lucide-react';

const Reveal = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 15 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>
);

export default function ProposalPage() {
  return (
    <div style={{ backgroundColor: '#fff', minHeight: '100vh', color: '#111', fontFamily: 'var(--font-manrope), sans-serif', padding: '40px 20px' }}>
      <div className="luxury-light-leak" />
      
      <div className="container" style={{ maxWidth: '750px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        {/* BACK LINK */}
        <motion.a 
          href="/"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#999', textDecoration: 'none', fontSize: '0.65rem', fontWeight: 800, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '40px' }}
        >
          <ArrowLeft size={12} /> ВЕРНУТЬСЯ НА САЙТ
        </motion.a>

        {/* HEADER */}
        <header style={{ marginBottom: '50px' }}>
          <Reveal>
            <span style={{ fontSize: '0.6rem', fontWeight: 800, color: '#aaa', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '16px', display: 'block' }}>
              PRO AI AGENCY • 2026
            </span>
            <h1 style={{ fontFamily: 'var(--font-brand-logo), serif', fontSize: 'clamp(2rem, 6vw, 3.5rem)', lineHeight: 1.1, margin: '0 0 24px', letterSpacing: '-0.02em' }}>
              Коммерческое <br/> Предложение <br/> для Casamia.
            </h1>
            <div style={{ width: '60px', height: '2px', background: '#111' }} />
          </Reveal>
        </header>

        {/* PROPOSAL BODY */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          
          <section>
            <Reveal>
              <h2 style={{ fontFamily: 'var(--font-brand-logo), serif', fontSize: '1.6rem', marginBottom: '16px' }}>Наша Миссия.</h2>
              <p style={{ fontSize: '0.9rem', lineHeight: '1.6', color: '#444', fontWeight: 300 }}>
                Наша цель — создать безупречную цифровую среду, которая транслирует ценности Casamia: аристократизм и внимание к деталям. Мы предлагаем законченное решение, объединяющее эстетику классики и мощь ИИ-технологий.
              </p>
            </Reveal>
          </section>

          <section>
            <Reveal>
              <h2 style={{ fontFamily: 'var(--font-brand-logo), serif', fontSize: '1.6rem', marginBottom: '24px' }}>Комплекс Решений.</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }} className="mobile-grid">
                 <div>
                    <h3 style={{ fontFamily: 'var(--font-brand-logo), serif', fontSize: '1.3rem', marginBottom: '10px' }}><Zap size={14} style={{ marginRight: '8px' }} /> Премиум Сайт</h3>
                    <p style={{ fontSize: '0.75rem', color: '#666', lineHeight: 1.5 }}>Архитектурный дизайн в стиле "Old Money" с глубокой проработкой анимаций и полной адаптивностью.</p>
                 </div>
                 <div>
                    <h3 style={{ fontFamily: 'var(--font-brand-logo), serif', fontSize: '1.3rem', marginBottom: '10px' }}><Terminal size={14} style={{ marginRight: '8px' }} /> Система Управления</h3>
                    <p style={{ fontSize: '0.75rem', color: '#666', lineHeight: 1.5 }}>Интуитивная панель для легкого управления ассортиментом, заказами и любым видом контента.</p>
                 </div>
                 <div>
                    <h3 style={{ fontFamily: 'var(--font-brand-logo), serif', fontSize: '1.3rem', marginBottom: '10px' }}><MessageSquare size={14} style={{ marginRight: '8px' }} /> ИИ Консультант</h3>
                    <p style={{ fontSize: '0.75rem', color: '#666', lineHeight: 1.5 }}>Персональный ИИ-агент, обученный на вашем портфолио, для круглосуточной коммуникации с клиентами.</p>
                 </div>
                 <div>
                    <h3 style={{ fontFamily: 'var(--font-brand-logo), serif', fontSize: '1.3rem', marginBottom: '10px' }}><Cloud size={14} style={{ marginRight: '8px' }} /> Телеграм Бот</h3>
                    <p style={{ fontSize: '0.75rem', color: '#666', lineHeight: 1.5 }}>Синхронизация с экосистемой @casa_uzbekistan_bot для мгновенных продаж внутри мессенджера.</p>
                 </div>
              </div>
            </Reveal>
          </section>

          <section style={{ padding: '32px', background: '#F8F6F3', border: '1px solid #111' }}>
            <Reveal>
              <h2 style={{ fontFamily: 'var(--font-brand-logo), serif', fontSize: '1.6rem', marginBottom: '20px' }}>Условия и Срок.</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: '1px solid rgba(0,0,0,0.1)', paddingBottom: '8px' }}>
                  <span style={{ fontSize: '0.85rem' }}>Срок реализации</span>
                  <span style={{ fontFamily: 'var(--font-brand-logo), serif', fontSize: '1.3rem' }}>14 рабочих дней</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: '1px solid rgba(0,0,0,0.1)', paddingBottom: '8px' }}>
                  <span style={{ fontSize: '0.85rem' }}>Полная стоимость</span>
                  <span style={{ fontFamily: 'var(--font-brand-logo), serif', fontSize: '1.3rem' }}>$1,200</span>
                </div>

                <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center', fontSize: '0.75rem' }}>
                    <CheckCircle2 size={12} /> <span>$600 — Предоплата для запуска разработки</span>
                  </div>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center', fontSize: '0.75rem' }}>
                    <CheckCircle2 size={12} /> <span>$600 — Финальный этап и наполнение товарами</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>

          <section>
            <Reveal>
              <h2 style={{ fontFamily: 'var(--font-brand-logo), serif', fontSize: '1.6rem', marginBottom: '20px' }}>Поддержка в комплекте.</h2>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.8rem', color: '#444' }}>
                <li><b>• Техподдержка:</b> 1 год бесплатного обслуживания всей системы.</li>
                <li><b>• Хостинг:</b> Сервер на 1 год предоставляется бесплатно.</li>
                <li><b>• Контент:</b> Мы сами заполним базу товаров при публикации проекта.</li>
              </ul>
            </Reveal>
          </section>

          <section style={{ marginBottom: '20px' }}>
            <Reveal>
              <h2 style={{ fontFamily: 'var(--font-brand-logo), serif', fontSize: '1.6rem', marginBottom: '24px' }}>Контакты.</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <span style={{ fontFamily: 'var(--font-brand-logo), serif', fontSize: '1.4rem' }}>Хасанов Феруз</span>
                <a href="tel:+998935653801" style={{ color: '#111', fontSize: '1rem', textDecoration: 'none', fontWeight: 600 }}>+998 93 565 38 01</a>
                <a href="https://t.me/feruuuz1" target="_blank" style={{ color: '#aaa', fontSize: '0.8rem', textDecoration: 'none', letterSpacing: '0.05em' }}>TELEGRAM: @FERUUUZ1</a>
              </div>
            </Reveal>
          </section>

        </div>
      </div>
    </div>
  );
}
