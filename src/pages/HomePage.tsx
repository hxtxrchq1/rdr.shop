import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Layers, MessageCircle, ShieldCheck, Truck } from 'lucide-react';
import {
  BRAND_LOGO_BG,
  BRAND_LOGO_TRANSPARENT,
  BRAND_NAME,
  PRODUCTS,
  WHATSAPP_URL,
} from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { PackBuilderSection } from '../components/PackBuilderSection';

const EASE_CINEMATIC: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const HomePage: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const lookbookRef = useRef<HTMLElement>(null);
  const collectionRef = useRef<HTMLElement>(null);

  // Hero scroll progress (smoothed with spring for silky wheel/trackpad motion)
  const { scrollYProgress: rawHeroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroProgress = useSpring(rawHeroProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  // Multi-layer hero depth parallax
  const bgY = useTransform(heroProgress, [0, 1], ['0%', '26%']);
  const bgScale = useTransform(heroProgress, [0, 1], [1.05, 1.18]);
  const bgOpacity = useTransform(heroProgress, [0, 1], [1, 0.35]);

  const orbitScale = useTransform(heroProgress, [0, 1], [1, 1.24]);
  const orbitOpacity = useTransform(heroProgress, [0, 0.85], [1, 0]);

  const auraY = useTransform(heroProgress, [0, 1], ['0%', '35%']);
  const logoY = useTransform(heroProgress, [0, 1], ['0%', '34%']);
  const logoScale = useTransform(heroProgress, [0, 1], [1, 0.88]);
  const logoOpacity = useTransform(heroProgress, [0, 0.72], [1, 0]);
  const scrollCueOpacity = useTransform(heroProgress, [0, 0.18], [1, 0]);

  // Collection header subtle parallax
  const { scrollYProgress: rawCollectionProgress } = useScroll({
    target: collectionRef,
    offset: ['start end', 'end start'],
  });
  const collectionProgress = useSpring(rawCollectionProgress, {
    stiffness: 100,
    damping: 28,
    restDelta: 0.001,
  });
  const collectionHeaderX = useTransform(collectionProgress, [0, 0.5], [-18, 0]);
  const marqueeShiftX = useTransform(collectionProgress, [0, 1], ['0%', '-6%']);

  // Lookbook image continuous window parallax
  const { scrollYProgress: rawLookbookProgress } = useScroll({
    target: lookbookRef,
    offset: ['start end', 'end start'],
  });
  const lookbookProgress = useSpring(rawLookbookProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });
  const lookbookImgY = useTransform(lookbookProgress, [0, 1], ['-9%', '9%']);
  const lookbookImgScale = useTransform(lookbookProgress, [0, 1], [1.18, 1.06]);
  const badgeY = useTransform(lookbookProgress, [0, 1], [14, -14]);

  return (
    <div>
      {/* MOVA CINEMATIC HERO */}
      <section
        ref={heroRef}
        style={{
          position: 'relative',
          height: '100svh',
          minHeight: 620,
          maxHeight: 980,
          paddingTop: 108,
          paddingBottom: 28,
          display: 'grid',
          gridTemplateRows: '1fr auto 1fr auto',
          alignItems: 'center',
          justifyItems: 'center',
          overflow: 'hidden',
          background: 'var(--bg-deep)',
          color: 'var(--cream)',
        }}
      >
        {/* Atmospheric campaign backdrop (rich twilight visibility + silky parallax) */}
        <motion.img
          src="/images/castle-campaign.png"
          alt={`${BRAND_NAME} Campaign`}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 28%',
            y: bgY,
            scale: bgScale,
            opacity: bgOpacity,
            filter: 'brightness(0.56) contrast(1.08) saturate(0.84)',
            willChange: 'transform, opacity',
          }}
        />

        {/* Editorial twilight scrim + subtle crimson aura */}
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            y: auraY,
            background:
              'radial-gradient(ellipse 52% 40% at 50% 48%, rgba(200, 35, 44, 0.22) 0%, transparent 72%), linear-gradient(180deg, rgba(6,6,7,0.72) 0%, rgba(6,6,7,0.18) 32%, rgba(6,6,7,0.34) 64%, rgba(11,11,12,0.98) 100%)',
            pointerEvents: 'none',
            willChange: 'transform',
          }}
        />

        {/* Subtle corner frame glow ring on scroll (kept ultra-clean, far outside logo) */}
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            scale: orbitScale,
            opacity: orbitOpacity,
            background:
              'radial-gradient(circle at 50% 50%, transparent 38%, rgba(6,6,7,0.32) 100%)',
            willChange: 'transform, opacity',
          }}
        />

        {/* Top optical spacer */}
        <div />

        {/* Centerpiece Stack — fits cleanly above the fold with zero gap */}
        <motion.div
          className="container-xl"
          style={{
            position: 'relative',
            zIndex: 3,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 'clamp(16px, 2.4vh, 24px)',
            width: '100%',
            y: logoY,
            scale: logoScale,
            opacity: logoOpacity,
            willChange: 'transform, opacity',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE_CINEMATIC }}
            style={{
              width: 'min(84vw, 560px)',
              margin: '0 auto',
            }}
          >
            <img
              src={BRAND_LOGO_TRANSPARENT}
              alt={BRAND_NAME}
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
                objectFit: 'contain',
                filter: 'drop-shadow(0 18px 48px rgba(0, 0, 0, 0.72))',
              }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.26, ease: EASE_CINEMATIC }}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 12,
              justifyContent: 'center',
              marginTop: 8,
            }}
          >
            <Link to="/collections/all" className="btn-accent">
              Ver Colección <ArrowRight size={16} />
            </Link>
            <a href="#arma-tu-pack" className="btn-primary">
              Arma Tu Pack
            </a>
          </motion.div>
        </motion.div>

        {/* Bottom optical spacer */}
        <div />

        {/* Minimal Scroll Cue */}
        <motion.div
          style={{
            position: 'relative',
            zIndex: 3,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
            opacity: scrollCueOpacity,
            pointerEvents: 'none',
          }}
        >
          <span
            className="font-mono"
            style={{
              fontSize: '0.62rem',
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: 'rgba(241, 237, 228, 0.72)',
            }}
          >
            Desliza
          </span>
          <div
            style={{
              width: 1,
              height: 32,
              background: 'rgba(241, 237, 228, 0.2)',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <motion.div
              animate={{ y: ['-100%', '200%'] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                width: '100%',
                height: '55%',
                background: 'linear-gradient(180deg, transparent, var(--accent), var(--cream))',
              }}
            />
          </div>
        </motion.div>
      </section>

      {/* KINETIC MARQUEE WITH SCROLL DRIFT */}
      <div className="marquee-strip">
        <motion.div style={{ x: marqueeShiftX, willChange: 'transform' }}>
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <div key={dup} style={{ display: 'flex' }}>
                {[
                  'MOVA® DROP 01',
                  '2 POLOS POR S/100',
                  '3 POLOS POR S/140',
                  'ALGODÓN HEAVYWEIGHT 250-260 GSM',
                  'ENVÍOS A TODO EL PERÚ POR SHALOM',
                  'CONTRAENTREGA EN LIMA',
                ].map((text, idx) => (
                  <span key={`${dup}-${idx}`} className="marquee-item">
                    <span>{text}</span>
                    <span className="marquee-star">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* COLLECTION GRID */}
      <section ref={collectionRef} className="container-xl" style={{ paddingTop: 80, paddingBottom: 40 }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 16,
            paddingBottom: 24,
            marginBottom: 34,
            borderBottom: '1px solid var(--line)',
          }}
        >
          <motion.div style={{ x: collectionHeaderX, willChange: 'transform' }}>
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: EASE_CINEMATIC }}
              className="font-mono"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: '0.72rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--accent-hover)',
                fontWeight: 600,
              }}
            >
              ✦ Polos Boxy Oversize · 01—05
            </motion.span>
            <motion.h2
              initial={{ y: 26, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
              className="font-display"
              style={{
                margin: '10px 0 0',
                fontSize: 'clamp(1.75rem, 3.6vw, 2.9rem)',
                fontWeight: 700,
                textTransform: 'uppercase',
                lineHeight: 1.05,
              }}
            >
              Colección
            </motion.h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE_CINEMATIC }}
          >
            <Link to="/collections/all" className="btn-outline" style={{ padding: '10px 20px', fontSize: '0.76rem' }}>
              Ver todo el catálogo <ArrowUpRight size={15} />
            </Link>
          </motion.div>
        </div>

        <div className="collection-grid">
          {PRODUCTS.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      {/* INTERACTIVE ARMA TU PACK STUDIO */}
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.8, ease: EASE_CINEMATIC }}
      >
        <PackBuilderSection />
      </motion.div>

      {/* EDITORIAL LOOKBOOK BENTO SPLIT WITH CONTINUOUS PARALLAX */}
      <section ref={lookbookRef} className="container-xl" style={{ paddingTop: 64, paddingBottom: 48 }}>
        <div
          className="mova-panel"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            overflow: 'hidden',
            background: 'linear-gradient(135deg, #141416 0%, #0e0e10 100%)',
          }}
        >
          <div style={{ position: 'relative', minHeight: 440, overflow: 'hidden' }}>
            <motion.img
              src="/images/lookbook-editorial.jpg"
              alt={`${BRAND_NAME} Lookbook`}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                y: lookbookImgY,
                scale: lookbookImgScale,
                willChange: 'transform',
              }}
            />
            <motion.div
              style={{
                position: 'absolute',
                top: 20,
                left: 20,
                width: 68,
                height: 68,
                borderRadius: 16,
                overflow: 'hidden',
                border: '1px solid rgba(241, 237, 228, 0.25)',
                boxShadow: '0 12px 28px rgba(0,0,0,0.55)',
                y: badgeY,
                willChange: 'transform',
              }}
            >
              <img
                src={BRAND_LOGO_BG}
                alt={BRAND_NAME}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: EASE_CINEMATIC }}
            style={{
              padding: 'clamp(28px, 5vw, 56px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <span className="mova-pill mova-pill-accent" style={{ alignSelf: 'flex-start', marginBottom: 18 }}>
              Identidad {BRAND_NAME}
            </span>
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(1.6rem, 3vw, 2.5rem)',
                lineHeight: 1.12,
                margin: '0 0 18px',
                textTransform: 'uppercase',
              }}
            >
              Prendas hechas para moverse contigo.
            </h2>
            <p style={{ color: 'var(--cream-muted)', lineHeight: 1.72, marginBottom: 28, fontSize: '0.96rem' }}>
              Cada polo {BRAND_NAME} nace en Lima con algodón heavyweight de 250 a 260 GSM, hombros caídos y cuello rib de 3 cm. Una silueta estructurada que destaca de día y de noche.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link to="/blogs/noticias" className="btn-primary">
                Ver Lookbook <ArrowRight size={15} />
              </Link>
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn-outline">
                <MessageCircle size={15} /> WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BRAND PILLARS */}
      <section className="container-xl" style={{ paddingTop: 16 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: 20,
          }}
        >
          {[
            {
              icon: Layers,
              num: '01',
              title: 'Heavyweight 250–260 GSM',
              desc: 'Algodón peruano de alto gramaje con caída boxy oversize y cuello rib reforzado.',
            },
            {
              icon: Truck,
              num: '02',
              title: 'Envíos por Shalom & Lima',
              desc: 'Despachos a todo el Perú vía Shalom y contraentrega en Lima previa coordinación.',
            },
            {
              icon: ShieldCheck,
              num: '03',
              title: 'Packs Automáticos',
              desc: 'Llévate 2 polos por S/100 o 3 por S/140 directamente en el carrito y checkout.',
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: idx * 0.1, ease: EASE_CINEMATIC }}
                whileHover={{ y: -5 }}
                className="mova-panel"
                style={{ padding: 28 }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      background: 'var(--accent-soft)',
                      border: '1px solid rgba(200, 35, 44, 0.35)',
                      color: '#ff9096',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <Icon size={20} />
                  </div>
                  <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--cream-muted)' }}>
                    /{item.num}
                  </span>
                </div>
                <h3
                  className="font-display"
                  style={{
                    fontSize: '0.92rem',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    marginBottom: 8,
                    marginTop: 0,
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--cream-muted)', lineHeight: 1.62 }}>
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
