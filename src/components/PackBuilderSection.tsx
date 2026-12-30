import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, RefreshCw, ShoppingBag, Sparkles } from 'lucide-react';
import { PRODUCTS, Product } from '../data/products';
import { useCart } from '../context/CartContext';

type Size = 'S' | 'M' | 'L' | 'XL';

interface PackSlot {
  product: Product | null;
  size: Size;
}

export const PackBuilderSection: React.FC = () => {
  const { addItem } = useCart();
  const [packSize, setPackSize] = useState<2 | 3>(3);
  const [slots, setSlots] = useState<PackSlot[]>([
    { product: PRODUCTS[0], size: 'M' },
    { product: PRODUCTS[1], size: 'L' },
    { product: PRODUCTS[2], size: 'M' },
  ]);
  const [activeSlotIndex, setActiveSlotIndex] = useState<number>(0);
  const [hoveredProduct, setHoveredProduct] = useState<Product | null>(null);
  const [modelViewIndex, setModelViewIndex] = useState<0 | 1>(0);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const visibleSlots = slots.slice(0, packSize);
  const activeProduct =
    hoveredProduct || visibleSlots[activeSlotIndex]?.product || PRODUCTS[0];

  const allFilled = visibleSlots.every((s) => s.product !== null);
  const packPrice = packSize === 2 ? 100 : 140;
  const regularPrice = packSize * 55;
  const savings = regularPrice - packPrice;

  const handleSelectProduct = (product: Product) => {
    setSlots((prev) => {
      const next = [...prev];
      next[activeSlotIndex] = { ...next[activeSlotIndex], product };
      return next;
    });
    if (activeSlotIndex < packSize - 1) {
      setActiveSlotIndex(activeSlotIndex + 1);
    }
  };

  const handleSlotSizeChange = (idx: number, size: Size) => {
    setSlots((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], size };
      return next;
    });
  };

  const handleAddPackToCart = () => {
    if (!allFilled) return;
    visibleSlots.forEach((slot) => {
      if (slot.product) {
        addItem(slot.product.id, slot.size, 1);
      }
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <section
      id="arma-tu-pack"
      className="container-xl"
      style={{ paddingTop: 72, paddingBottom: 48 }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: 16,
          paddingBottom: 22,
          marginBottom: 32,
          borderBottom: '1px solid var(--line)',
        }}
      >
        <div>
          <span
            className="font-mono"
            style={{
              fontSize: '0.72rem',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--accent-hover)',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Sparkles size={13} /> Probador Interactivo
          </span>
          <h2
            className="font-display"
            style={{
              margin: '8px 0 0',
              fontSize: 'clamp(1.7rem, 3.4vw, 2.75rem)',
              fontWeight: 700,
              textTransform: 'uppercase',
              lineHeight: 1.05,
            }}
          >
            Arma Tu Pack
          </h2>
        </div>

        {/* Pack 2 vs Pack 3 Pill Toggle */}
        <div
          style={{
            display: 'inline-flex',
            border: '1px solid var(--line-strong)',
            borderRadius: '999px',
            background: 'var(--surface)',
            padding: 4,
            gap: 4,
          }}
        >
          {([2, 3] as const).map((count) => {
            const active = packSize === count;
            return (
              <button
                key={count}
                type="button"
                onClick={() => {
                  setPackSize(count);
                  if (activeSlotIndex >= count) setActiveSlotIndex(count - 1);
                }}
                style={{
                  position: 'relative',
                  padding: '10px 20px',
                  border: 0,
                  borderRadius: '999px',
                  background: 'transparent',
                  color: active ? '#fff' : 'var(--cream-muted)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  zIndex: 1,
                  transition: 'color 0.2s ease',
                }}
              >
                {active && (
                  <motion.span
                    layoutId="packModePill"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: '999px',
                      background: 'var(--accent)',
                      zIndex: -1,
                    }}
                  />
                )}
                {count} Polos · S/{count === 2 ? 100 : 140}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Studio Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 'clamp(22px, 3.5vw, 40px)',
          alignItems: 'stretch',
        }}
      >
        {/* LEFT: Studio Live Preview */}
        <div
          style={{
            position: 'relative',
            background:
              'radial-gradient(circle at 50% 35%, #ffffff 0%, #edeae3 68%, #ded8cd 100%)',
            borderRadius: '24px',
            border: '1px solid rgba(241, 237, 228, 0.2)',
            minHeight: 520,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            overflow: 'hidden',
            color: '#101012',
          }}
        >
          {/* Top Studio HUD */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '18px 20px',
              zIndex: 3,
              gap: 12,
            }}
          >
            <div>
              <span
                className="font-mono"
                style={{
                  fontSize: '0.66rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#52525b',
                  fontWeight: 700,
                }}
              >
                {hoveredProduct ? 'Vista previa rápida' : `Prenda 0${activeSlotIndex + 1} del pack`}
              </span>
              <div
                className="font-display"
                style={{
                  fontWeight: 700,
                  fontSize: '0.92rem',
                  textTransform: 'uppercase',
                  marginTop: 4,
                  color: '#101012',
                }}
              >
                {activeProduct.shortTitle}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setModelViewIndex((v) => (v === 0 ? 1 : 0))}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                background: '#101012',
                color: '#f1ede4',
                border: 0,
                borderRadius: '999px',
                padding: '8px 14px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                fontWeight: 600,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              <RefreshCw size={12} /> {modelViewIndex === 0 ? 'Ver detalle' : 'Ver puesto'}
            </button>
          </div>

          {/* Model Image */}
          <div
            style={{
              position: 'relative',
              flex: 1,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              padding: '0 16px',
            }}
          >
            <div
              style={{
                position: 'absolute',
                bottom: 18,
                width: '55%',
                height: 22,
                borderRadius: '50%',
                background: 'radial-gradient(ellipse at center, rgba(16,16,18,0.22) 0%, transparent 72%)',
                pointerEvents: 'none',
              }}
            />

            <AnimatePresence mode="wait">
              <motion.img
                key={`${activeProduct.id}-${modelViewIndex}`}
                src={activeProduct.images[modelViewIndex] || activeProduct.images[0]}
                alt={activeProduct.title}
                initial={{ opacity: 0, y: 16, scale: 0.96, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10, scale: 0.98, filter: 'blur(4px)' }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  maxHeight: 450,
                  width: '100%',
                  objectFit: 'contain',
                  mixBlendMode: 'multiply',
                  position: 'relative',
                  zIndex: 2,
                }}
              />
            </AnimatePresence>
          </div>

          {/* Bottom Spec Strip */}
          <div
            className="font-mono"
            style={{
              borderTop: '1px solid rgba(16, 16, 18, 0.1)',
              padding: '12px 20px',
              background: 'rgba(255, 255, 255, 0.55)',
              backdropFilter: 'blur(6px)',
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.72rem',
              color: '#3f3f46',
              zIndex: 3,
            }}
          >
            <span>{activeProduct.fit}</span>
            <span>{activeProduct.color}</span>
          </div>
        </div>

        {/* RIGHT: Dark Pack Slots + Garment Picker */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 22 }}>
          {/* Step 1: Slots */}
          <div>
            <div
              className="font-mono"
              style={{
                fontSize: '0.7rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--cream-muted)',
                marginBottom: 12,
              }}
            >
              01 · Selecciona un espacio y elige tu polo
            </div>

            <div style={{ display: 'grid', gap: 10 }}>
              {visibleSlots.map((slot, idx) => {
                const isSelected = activeSlotIndex === idx;
                return (
                  <motion.div
                    key={idx}
                    onClick={() => setActiveSlotIndex(idx)}
                    whileHover={{ x: 2 }}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '60px 1fr auto',
                      gap: 14,
                      alignItems: 'center',
                      padding: 10,
                      borderRadius: '16px',
                      cursor: 'pointer',
                      border: isSelected ? '1.5px solid var(--accent)' : '1px solid var(--line)',
                      background: isSelected ? 'var(--surface-elevated)' : 'var(--surface)',
                      transition: 'border-color 0.2s ease, background-color 0.2s ease',
                    }}
                  >
                    <div
                      style={{
                        width: 60,
                        height: 62,
                        borderRadius: '12px',
                        background: 'var(--studio-stage)',
                        display: 'grid',
                        placeItems: 'center',
                        padding: 4,
                      }}
                    >
                      {slot.product && (
                        <img
                          src={slot.product.images[0]}
                          alt={slot.product.shortTitle}
                          style={{ width: '100%', height: '100%', objectFit: 'contain', mixBlendMode: 'multiply' }}
                        />
                      )}
                    </div>

                    <div style={{ minWidth: 0 }}>
                      <div
                        className="font-mono"
                        style={{
                          fontSize: '0.64rem',
                          color: isSelected ? '#ff9096' : 'var(--cream-muted)',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                        }}
                      >
                        Polo 0{idx + 1} {isSelected && '· Editando'}
                      </div>
                      <div
                        className="font-display"
                        style={{
                          fontWeight: 600,
                          fontSize: '0.8rem',
                          textTransform: 'uppercase',
                          marginTop: 2,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {slot.product ? slot.product.shortTitle : 'Elige una prenda'}
                      </div>
                    </div>

                    {/* Size selector per slot */}
                    <div style={{ display: 'flex', gap: 4 }} onClick={(e) => e.stopPropagation()}>
                      {(['S', 'M', 'L', 'XL'] as Size[]).map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => handleSlotSizeChange(idx, sz)}
                          className="font-mono"
                          style={{
                            width: 30,
                            height: 30,
                            borderRadius: '999px',
                            fontSize: '0.68rem',
                            fontWeight: 700,
                            border: '1px solid var(--line-strong)',
                            background: slot.size === sz ? 'var(--cream)' : 'transparent',
                            color: slot.size === sz ? 'var(--ink-dark)' : 'var(--cream-soft)',
                            transition: 'all 0.2s ease',
                          }}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Step 2: Garment Picker */}
          <div>
            <div
              className="font-mono"
              style={{
                fontSize: '0.7rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--cream-muted)',
                marginBottom: 12,
              }}
            >
              02 · Toca o pasa el mouse para probarte las prendas
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))',
                gap: 10,
              }}
            >
              {PRODUCTS.map((p) => {
                const isInActiveSlot = visibleSlots[activeSlotIndex]?.product?.id === p.id;
                return (
                  <motion.button
                    key={p.id}
                    type="button"
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.97 }}
                    onMouseEnter={() => setHoveredProduct(p)}
                    onMouseLeave={() => setHoveredProduct(null)}
                    onClick={() => handleSelectProduct(p)}
                    style={{
                      textAlign: 'left',
                      padding: 8,
                      borderRadius: '14px',
                      border: isInActiveSlot ? '1.5px solid var(--accent)' : '1px solid var(--line)',
                      background: isInActiveSlot ? 'var(--surface-elevated)' : 'var(--surface)',
                    }}
                  >
                    <div
                      style={{
                        aspectRatio: '1 / 1.05',
                        borderRadius: '10px',
                        background: 'var(--studio-stage)',
                        padding: 6,
                        marginBottom: 8,
                      }}
                    >
                      <img
                        src={p.images[0]}
                        alt={p.shortTitle}
                        style={{ width: '100%', height: '100%', objectFit: 'contain', mixBlendMode: 'multiply' }}
                      />
                    </div>
                    <div
                      style={{
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        color: 'var(--cream)',
                      }}
                    >
                      {p.shortTitle}
                    </div>
                    <div className="font-mono" style={{ fontSize: '0.62rem', color: 'var(--cream-muted)' }}>
                      {p.color}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Summary & CTA */}
          <div
            style={{
              border: '1px solid rgba(200, 35, 44, 0.45)',
              borderRadius: '20px',
              background: 'linear-gradient(135deg, #1b1213 0%, #141416 100%)',
              color: 'var(--cream)',
              padding: 22,
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
            }}
          >
            <div>
              <div
                className="font-mono"
                style={{
                  fontSize: '0.68rem',
                  color: '#ff9096',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                }}
              >
                ✦ Ahorras S/. {savings.toFixed(2)} con tu pack
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 6 }}>
                <span className="font-display" style={{ fontSize: '1.55rem', fontWeight: 700 }}>
                  S/. {packPrice}
                </span>
                <span
                  className="font-mono"
                  style={{ fontSize: '0.84rem', color: 'var(--cream-muted)', textDecoration: 'line-through' }}
                >
                  S/. {regularPrice}.00
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAddPackToCart}
              className={addedFeedback ? 'btn-primary' : 'btn-accent'}
              style={
                addedFeedback
                  ? {
                      background: '#16a34a',
                      color: '#fff',
                      borderColor: '#16a34a',
                    }
                  : undefined
              }
            >
              {addedFeedback ? (
                <>
                  <Check size={16} /> Pack agregado
                </>
              ) : (
                <>
                  <ShoppingBag size={16} /> Agregar Pack
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
