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
    // Advance to next slot automatically for smooth flow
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
            style={{
              fontSize: '0.74rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--ink-muted)',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Sparkles size={13} color="#b89b6a" /> Probador Interactivo
          </span>
          <h2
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
            Arma Tu Pack
          </h2>
        </div>

        {/* Pack 2 vs Pack 3 Toggle */}
        <div
          style={{
            display: 'inline-flex',
            border: '1px solid var(--ink)',
            background: 'var(--paper-alt)',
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
                  padding: '9px 18px',
                  border: 0,
                  background: 'transparent',
                  color: active ? 'var(--paper)' : 'var(--ink)',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  zIndex: 1,
                }}
              >
                {active && (
                  <motion.span
                    layoutId="packModePill"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'var(--ink)',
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

      {/* Main Studio Grid: Left Standing Model | Right Garment & Slot Builder */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 'clamp(24px, 4vw, 48px)',
          alignItems: 'stretch',
        }}
      >
        {/* LEFT: Standing Model Live Preview */}
        <div
          style={{
            position: 'relative',
            background:
              'radial-gradient(circle at 50% 35%, #ffffff 0%, #eae4dc 65%, #dcd4ca 100%)',
            border: '1px solid var(--ink)',
            minHeight: 520,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            overflow: 'hidden',
          }}
        >
          {/* Top Studio HUD */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '16px 18px',
              zIndex: 3,
            }}
          >
            <div>
              <span
                style={{
                  fontSize: '0.68rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--ink-muted)',
                  fontWeight: 700,
                }}
              >
                {hoveredProduct ? 'Vista previa rápida' : `Prenda 0${activeSlotIndex + 1} del pack`}
              </span>
              <div
                style={{
                  fontWeight: 800,
                  fontSize: '0.95rem',
                  textTransform: 'uppercase',
                  marginTop: 2,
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
                background: 'rgba(244,241,237,0.9)',
                border: '1px solid var(--ink)',
                padding: '7px 12px',
                fontSize: '0.7rem',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              <RefreshCw size={12} /> {modelViewIndex === 0 ? 'Ver detalle' : 'Ver puesto'}
            </button>
          </div>

          {/* Standing Model Image with Surreal Morph */}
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
            {/* Subtle floor shadow */}
            <div
              style={{
                position: 'absolute',
                bottom: 18,
                width: '55%',
                height: 22,
                borderRadius: '50%',
                background: 'radial-gradient(ellipse at center, rgba(18,18,18,0.22) 0%, transparent 72%)',
                pointerEvents: 'none',
              }}
            />

            <AnimatePresence mode="wait">
              <motion.img
                key={`${activeProduct.id}-${modelViewIndex}`}
                src={activeProduct.images[modelViewIndex] || activeProduct.images[0]}
                alt={activeProduct.title}
                initial={{ opacity: 0, y: 18, scale: 0.96, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -12, scale: 0.98, filter: 'blur(4px)' }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  maxHeight: 460,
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
            style={{
              borderTop: '1px solid var(--line)',
              padding: '12px 18px',
              background: 'rgba(244,241,237,0.72)',
              backdropFilter: 'blur(6px)',
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.76rem',
              color: 'var(--ink-muted)',
              zIndex: 3,
            }}
          >
            <span>{activeProduct.fit}</span>
            <span>{activeProduct.color}</span>
          </div>
        </div>

        {/* RIGHT: Pack Slots + Garment Picker */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 22 }}>
          {/* Step 1: Slots */}
          <div>
            <div
              style={{
                fontSize: '0.74rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--ink-muted)',
                marginBottom: 10,
              }}
            >
              1. Selecciona un espacio y elige tu polo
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
                      gridTemplateColumns: '58px 1fr auto',
                      gap: 14,
                      alignItems: 'center',
                      padding: 10,
                      cursor: 'pointer',
                      border: isSelected ? '2px solid var(--ink)' : '1px solid var(--line-strong)',
                      background: isSelected ? '#fff' : 'var(--card-bg)',
                      transition: 'border-color 0.2s ease, background-color 0.2s ease',
                    }}
                  >
                    <div
                      style={{
                        width: 58,
                        height: 62,
                        background: 'var(--paper-alt)',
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

                    <div>
                      <div style={{ fontSize: '0.68rem', color: 'var(--ink-muted)', fontWeight: 700, textTransform: 'uppercase' }}>
                        Polo 0{idx + 1} {isSelected && '· Editando'}
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '0.88rem', textTransform: 'uppercase' }}>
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
                          style={{
                            width: 30,
                            height: 30,
                            fontSize: '0.7rem',
                            fontWeight: 700,
                            border: '1px solid var(--line-strong)',
                            background: slot.size === sz ? 'var(--ink)' : 'transparent',
                            color: slot.size === sz ? 'var(--paper)' : 'var(--ink)',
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
              style={{
                fontSize: '0.74rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--ink-muted)',
                marginBottom: 10,
              }}
            >
              2. Toca o pasa el mouse para probarte las prendas
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(112px, 1fr))',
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
                      border: isInActiveSlot ? '2px solid var(--ink)' : '1px solid var(--line-strong)',
                      background: isInActiveSlot ? '#fff' : 'var(--card-bg)',
                      position: 'relative',
                    }}
                  >
                    <div
                      style={{
                        aspectRatio: '1 / 1.05',
                        background: 'var(--paper)',
                        padding: 6,
                        marginBottom: 6,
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
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {p.shortTitle}
                    </div>
                    <div style={{ fontSize: '0.66rem', color: 'var(--ink-muted)' }}>{p.color}</div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Summary & CTA */}
          <div
            style={{
              border: '1px solid var(--ink)',
              background: 'var(--stone)',
              color: 'var(--paper)',
              padding: 20,
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
            }}
          >
            <div>
              <div style={{ fontSize: '0.74rem', color: 'var(--gold)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Ahorras S/. {savings.toFixed(2)} con tu pack
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 4 }}>
                <span style={{ fontSize: '1.6rem', fontWeight: 800 }}>S/. {packPrice}.00</span>
                <span style={{ fontSize: '0.88rem', color: 'rgba(244,241,237,0.55)', textDecoration: 'line-through' }}>
                  S/. {regularPrice}.00
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAddPackToCart}
              className="btn-primary"
              style={{
                background: addedFeedback ? '#2b6e3f' : 'var(--paper)',
                color: addedFeedback ? '#fff' : 'var(--ink)',
                borderColor: addedFeedback ? '#2b6e3f' : 'var(--paper)',
              }}
            >
              {addedFeedback ? (
                <>
                  <Check size={16} /> Pack agregado
                </>
              ) : (
                <>
                  <ShoppingBag size={16} /> Agregar Pack al Carrito
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
