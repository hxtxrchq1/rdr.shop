import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Layers, ShieldCheck, Truck } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { PackBuilderSection } from '../components/PackBuilderSection';

export const HomePage: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const navigate = useNavigate();

  const [heroHovered, setHeroHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(hover: none), (pointer: coarse), (max-width: 820px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, {
    stiffness: isMobile ? 42 : 320,
    damping: isMobile ? 18 : 28,
    mass: isMobile ? 1.2 : 0.4,
  });
  const smoothY = useSpring(mouseY, {
    stiffness: isMobile ? 42 : 320,
    damping: isMobile ? 18 : 28,
    mass: isMobile ? 1.2 : 0.4,
  });

  // On mobile, smoothly wander the glowing spotlight across the hero at random positions
  useEffect(() => {
    if (!isMobile) return;
    setHeroHovered(false);

    const pickTarget = () => {
      const rect = heroRef.current?.getBoundingClientRect();
      if (!rect || rect.width === 0 || rect.height === 0) return;
      const x = rect.width * (0.18 + Math.random() * 0.64);
      const y = rect.height * (0.18 + Math.random() * 0.56);
      mouseX.set(x);
      mouseY.set(y);
    };

    // Start centered, then drift smoothly
    const rect = heroRef.current?.getBoundingClientRect();
    if (rect) {
      mouseX.set(rect.width * 0.5);
      mouseY.set(rect.height * 0.42);
    }

    const firstMove = setTimeout(pickTarget, 400);
    const interval = setInterval(pickTarget, 2400);
    return () => {
      clearTimeout(firstMove);
      clearInterval(interval);
    };
  }, [isMobile, mouseX, mouseY]);

  const lightActive = isMobile || heroHovered;

  // Portal / Spotlight glow radius expands smoothly on hover (or stays softly pulsing on mobile)
  const lightRadius = useSpring(isMobile ? 210 : heroHovered ? 320 : 120, {
    stiffness: 180,
    damping: 24,
  });
  const lightMask = useMotionTemplate`radial-gradient(circle ${lightRadius}px at ${smoothX}px ${smoothY}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.65) 42%, rgba(0,0,0,0) 100%)`;
  const lightAura = useMotionTemplate`radial-gradient(circle ${lightRadius}px at ${smoothX}px ${smoothY}px, rgba(255, 245, 225, 0.36) 0%, rgba(184, 155, 106, 0.16) 45%, rgba(0, 0, 0, 0) 78%)`;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroImgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const heroImgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const wordmarkY = useTransform(scrollYProgress, [0, 1], ['0%', '32%']);
  const wordmarkOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.12]);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <div>
      {/* SURREAL CASTLE HERO WITH PORTAL REVEAL & CIRCULAR BUY CURSOR */}
      <section
        ref={heroRef}
        onMouseEnter={(e) => {
          if (isMobile) return;
          const rect = e.currentTarget.getBoundingClientRect();
          mouseX.set(e.clientX - rect.left);
          mouseY.set(e.clientY - rect.top);
          setHeroHovered(true);
        }}
        onMouseLeave={() => {
          if (isMobile) return;
          setHeroHovered(false);
        }}
        onMouseMove={handleHeroMouseMove}
        onClick={() => navigate('/collections/all')}
        style={{
          position: 'relative',
          height: '100vh',
          minHeight: 620,
          overflow: 'hidden',
          background: '#11100f',
          color: '#fff',
          cursor: !isMobile && heroHovered ? 'none' : 'pointer',
        }}
      >
        {/* LAYER 1 (Base): Moody Twilight Castle Campaign */}
        <motion.img
          src="/images/castle-campaign.png"
          alt="RDREST. Castle Campaign"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            y: heroImgY,
            scale: heroImgScale,
            filter: lightActive
              ? 'brightness(0.46) contrast(1.12) saturate(0.85)'
              : 'brightness(0.72) contrast(1.06)',
            transition: 'filter 0.6s ease',
          }}
        />

        {/* LAYER 2 (Illuminated Image Reveal): Brightened Castle Campaign masked by soft radial light */}
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            maskImage: lightMask,
            WebkitMaskImage: lightMask,
            pointerEvents: 'none',
            zIndex: 1,
          }}
        >
          <motion.img
            src="/images/castle-campaign.png"
            alt=""
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              y: heroImgY,
              scale: heroImgScale,
              filter: 'brightness(1.38) contrast(1.06) saturate(1.15)',
            }}
          />
        </motion.div>

        {/* LAYER 3 (Volumetric Warm Light Aura following the mouse / drifting on mobile) */}
        <motion.div
          animate={{ opacity: lightActive ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          style={{
            position: 'absolute',
            inset: 0,
            background: lightAura,
            mixBlendMode: 'screen',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />

        {/* Editorial Vignette */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(10,10,10,0.42) 0%, rgba(10,10,10,0.05) 40%, rgba(10,10,10,0.22) 72%, rgba(10,10,10,0.72) 100%)',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />

        {/* Giant Centered RDREST. Wordmark */}
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'grid',
            placeItems: 'center',
            padding: '0 4vw',
            pointerEvents: 'none',
            y: wordmarkY,
            opacity: wordmarkOpacity,
            zIndex: 3,
          }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="rdrest-wordmark"
            style={{
              margin: 0,
              fontSize: 'clamp(2.8rem, 12.2vw, 11.5rem)',
              color: '#fff',
              textShadow: '0 8px 40px rgba(0,0,0,0.35)',
              whiteSpace: 'nowrap',
            }}
          >
            RDREST.
          </motion.h1>
        </motion.div>

        {/* Bottom Minimal CTA */}
        <div
          className="container-xl"
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 'clamp(28px, 6vh, 52px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 20,
            zIndex: 4,
          }}
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.78 }}
            transition={{ delay: 0.5 }}
            style={{
              fontSize: '0.72rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              fontWeight: 600,
            }}
          >
          </motion.span>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            onClick={(e) => e.stopPropagation()}
          >
            <Link
              to="/collections/all"
              className="btn-primary"
              style={{
                background: '#fff',
                color: 'var(--ink)',
                borderColor: '#fff',
              }}
            >
              Explorar colección <ArrowRight size={15} />
            </Link>
          </motion.div>
        </div>

        {/* SURREAL CIRCULAR "COMPRAR" CURSOR (desktop only) */}
        {!isMobile && (
        <motion.div
          animate={{
            opacity: heroHovered ? 1 : 0,
            scale: heroHovered ? 1 : 0.4,
          }}
          transition={{ type: 'spring', stiffness: 360, damping: 26 }}
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            x: smoothX,
            y: smoothY,
            translateX: '-50%',
            translateY: '-50%',
            width: 112,
            height: 112,
            pointerEvents: 'none',
            zIndex: 10,
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <svg
            viewBox="0 0 120 120"
            className="cursor-spin-ring"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
          >
            <defs>
              <path
                id="buyCirclePath"
                d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
              />
            </defs>
            <text
              fill="#f4f1ed"
              fontSize="8.6"
              fontWeight="700"
              letterSpacing="2.4"
              style={{ textTransform: 'uppercase' }}
            >
              <textPath href="#buyCirclePath">
                • COMPRAR AHORA • RDREST. • VER DROP
              </textPath>
            </text>
          </svg>

          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: '50%',
              background: 'rgba(244, 241, 237, 0.94)',
              color: '#121212',
              display: 'grid',
              placeItems: 'center',
              boxShadow: '0 8px 28px rgba(0,0,0,0.45)',
            }}
          >
            <span
              className="rdrest-wordmark"
              style={{
                fontSize: '1.35rem',
                lineHeight: 1,
                letterSpacing: '-0.04em',
              }}
            >
              R
            </span>
          </div>
        </motion.div>
        )}
      </section>

      {/* KINETIC MARQUEE */}
      <div className="marquee-strip">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} style={{ display: 'flex' }}>
              {[
                '2 POLOS POR S/100',
                '3 POLOS POR S/140',
                'ALGODÓN HEAVYWEIGHT 250-260 GSM',
                'ENVÍOS A TODO EL PERÚ POR SHALOM',
                'CONTRAENTREGA EN LIMA',
                'RDREST. STREETWEAR PERÚ',
              ].map((text, idx) => (
                <span key={`${dup}-${idx}`} className="marquee-item">
                  <span>{text}</span>
                  <span className="marquee-dot" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* COLLECTION GRID */}
      <section className="container-xl" style={{ paddingTop: 64, paddingBottom: 40 }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 16,
            paddingBottom: 24,
            marginBottom: 32,
            borderBottom: '1px solid var(--line)',
          }}
        >
          <div style={{ overflow: 'hidden' }}>
            <motion.span
              initial={{ y: '100%', opacity: 0 }}
              whileInView={{ y: '0%', opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              style={{
                display: 'block',
                fontSize: '0.74rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--ink-muted)',
                fontWeight: 600,
              }}
            >
              Polos Boxy Oversize
            </motion.span>
            <motion.h2
              initial={{ y: '100%', opacity: 0 }}
              whileInView={{ y: '0%', opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-display"
              style={{
                margin: '6px 0 0',
                fontSize: 'clamp(1.8rem, 3.6vw, 3rem)',
                fontWeight: 800,
                letterSpacing: '-0.04em',
                textTransform: 'uppercase',
                lineHeight: 1,
              }}
            >
              Colección
            </motion.h2>
          </div>

          <Link
            to="/collections/all"
            className="nav-link"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            Ver colección completa <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="collection-grid">
          {PRODUCTS.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}


        </div>
      </section>

      {/* INTERACTIVE ARMA TU PACK STUDIO */}
      <PackBuilderSection />

      {/* EDITORIAL LOOKBOOK SPLIT */}
      <section className="container-xl" style={{ paddingTop: 56, paddingBottom: 48 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            border: '1px solid var(--line)',
            background: 'var(--paper-alt)',
            overflow: 'hidden',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 1.06 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: 'relative', minHeight: 420, overflow: 'hidden' }}
          >
            <motion.img
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.7 }}
              src="/images/lookbook-editorial.jpg"
              alt="RDREST. Lookbook Editorial"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{
              padding: 'clamp(28px, 5vw, 60px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <span
              style={{
                fontSize: '0.74rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--ink-muted)',
                fontWeight: 600,
              }}
            >
              Identidad RDREST.
            </span>
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(1.8rem, 3.2vw, 2.8rem)',
                lineHeight: 1.02,
                margin: '12px 0 18px',
                textTransform: 'uppercase',
              }}
            >
              Prendas diseñadas para durar, no solo para posar.
            </h2>
            <p style={{ color: 'var(--ink-muted)', lineHeight: 1.7, marginBottom: 28 }}>
              Cada polo RDREST. nace en Lima con algodón heavyweight de 250 a 260 GSM, hombros caídos y cuello rib de 3 cm. Silueta estructurada que mantiene su forma todo el día.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link to="/blogs/noticias" className="btn-primary">
                Ver Lookbook <ArrowRight size={15} />
              </Link>
              <Link to="/pages/contact" className="btn-outline">
                Escribirnos
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BRAND PILLARS */}
      <section className="container-xl" style={{ paddingTop: 24 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 20,
          }}
        >
          {[
            {
              icon: Layers,
              title: 'Heavyweight 250–260 GSM',
              desc: 'Algodón peruano de alto gramaje con caída boxy oversize y cuello rib reforzado.',
            },
            {
              icon: Truck,
              title: 'Envíos por Shalom & Lima',
              desc: 'Despachos a todo el Perú vía Shalom y contraentrega en Lima previa coordinación.',
            },
            {
              icon: ShieldCheck,
              title: 'Packs Automáticos',
              desc: 'Llévate 2 polos por S/100 o 3 por S/140 directamente en el carrito y checkout.',
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -4 }}
                style={{
                  border: '1px solid var(--line)',
                  background: 'var(--card-bg)',
                  padding: 28,
                  transition: 'border-color 0.25s ease',
                }}
              >
                <Icon size={22} style={{ marginBottom: 14 }} />
                <h3
                  style={{
                    fontSize: '0.95rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    marginBottom: 8,
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-muted)', lineHeight: 1.6 }}>
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
