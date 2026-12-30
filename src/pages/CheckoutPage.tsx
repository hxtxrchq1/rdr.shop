import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, CheckCircle2, Copy, Lock, MessageCircle, ShieldCheck, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { BRAND_LOGO_BG, BRAND_LOGO_TRANSPARENT, BRAND_NAME, WHATSAPP_LABEL, WHATSAPP_URL } from '../data/products';

export const CheckoutPage: React.FC = () => {
  const { items, pricing, getProduct, clearCart } = useCart();

  const [deliveryType, setDeliveryType] = useState<'shalom' | 'lima'>('lima');
  const [paymentMethod, setPaymentMethod] = useState<'yape' | 'card' | 'contraentrega'>('yape');
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    dni: '',
    city: 'Lima',
    addressOrAgency: '',
    notes: '',
  });
  const [orderCode, setOrderCode] = useState<string | null>(null);
  const [orderSnapshot, setOrderSnapshot] = useState<{ total: number; summary: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const shippingCost = deliveryType === 'shalom' ? 12 : 0;
  const grandTotal = pricing.finalTotal + shippingCost;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = `MOVA-${Math.floor(10000 + Math.random() * 90000)}`;
    const lines = items
      .map((i) => {
        const p = getProduct(i.productId);
        return `${i.quantity}x ${p?.shortTitle || i.productId} (Talla ${i.size})`;
      })
      .join(', ');

    setOrderSnapshot({ total: grandTotal, summary: lines });
    setOrderCode(code);
    clearCart();
  };

  if (orderCode && orderSnapshot) {
    const orderMessage = `Hola ${BRAND_NAME}! Acabo de registrar mi pedido ${orderCode}.\nPrendas: ${orderSnapshot.summary}\nTotal: S/. ${orderSnapshot.total.toFixed(2)}\nNombre: ${form.fullName}\nModalidad: ${deliveryType === 'shalom' ? 'Envío Shalom' : 'Contraentrega Lima'}`;

    const handleCopy = async () => {
      try {
        await navigator.clipboard.writeText(orderMessage);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        // ignore clipboard errors
      }
    };

    return (
      <div className="container-xl" style={{ paddingTop: 64, paddingBottom: 80, maxWidth: 680 }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mova-panel"
          style={{
            padding: 'clamp(28px, 5vw, 48px)',
            textAlign: 'center',
            background: 'linear-gradient(180deg, #161619 0%, #101012 100%)',
          }}
        >
          <img
            src={BRAND_LOGO_BG}
            alt={BRAND_NAME}
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              objectFit: 'cover',
              margin: '0 auto 18px',
              border: '1px solid var(--line-strong)',
            }}
          />
          <CheckCircle2 size={42} style={{ margin: '0 auto 12px', color: 'var(--success)' }} />
          <span className="mova-pill" style={{ marginBottom: 14 }}>
            Pedido confirmado · {orderCode}
          </span>
          <h1
            className="font-display"
            style={{
              margin: '6px 0 14px',
              fontSize: 'clamp(1.6rem, 3vw, 2.3rem)',
              textTransform: 'uppercase',
            }}
          >
            ¡Gracias por tu compra!
          </h1>
          <p style={{ color: 'var(--cream-muted)', lineHeight: 1.68, marginBottom: 22 }}>
            Hemos registrado tu orden <strong style={{ color: 'var(--cream)' }}>{orderCode}</strong> por{' '}
            <strong style={{ color: 'var(--cream)' }}>S/. {orderSnapshot.total.toFixed(2)}</strong> ({orderSnapshot.summary}).
            Abre nuestro WhatsApp directo (<strong style={{ color: 'var(--cream)' }}>{WHATSAPP_LABEL}</strong>) y pega tu resumen para despacho inmediato.
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 10,
              justifyContent: 'center',
              marginBottom: 18,
            }}
          >
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-accent"
            >
              <MessageCircle size={16} /> Abrir WhatsApp
            </a>
            <button type="button" onClick={handleCopy} className="btn-primary">
              {copied ? (
                <>
                  <Check size={16} /> ¡Resumen copiado!
                </>
              ) : (
                <>
                  <Copy size={16} /> Copiar resumen
                </>
              )}
            </button>
          </div>

          <Link to="/collections/all" className="nav-link">
            Volver al catálogo
          </Link>
        </motion.div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container-xl" style={{ paddingTop: 72, paddingBottom: 80, textAlign: 'center' }}>
        <h1 className="font-display" style={{ textTransform: 'uppercase', marginBottom: 14 }}>
          Tu carrito está vacío
        </h1>
        <p style={{ color: 'var(--cream-muted)', marginBottom: 24 }}>
          Agrega al menos un polo para continuar con el checkout.
        </p>
        <Link to="/collections/all" className="btn-accent">
          Ir al catálogo
        </Link>
      </div>
    );
  }

  return (
    <div className="container-xl" style={{ paddingTop: 40, paddingBottom: 64 }}>
      <div
        style={{
          borderBottom: '1px solid var(--line)',
          paddingBottom: 20,
          marginBottom: 32,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 14,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <img
            src={BRAND_LOGO_TRANSPARENT}
            alt={BRAND_NAME}
            style={{ height: 42, width: 'auto', objectFit: 'contain' }}
          />
          <h1
            className="font-display"
            style={{ margin: 0, textTransform: 'uppercase', fontSize: 'clamp(1.4rem, 2.8vw, 2.1rem)' }}
          >
            Checkout
          </h1>
        </div>
        <span
          className="mova-pill"
          style={{ fontSize: '0.68rem' }}
        >
          <Lock size={13} /> Compra segura · Perú
        </span>
      </div>

      <form
        onSubmit={handleSubmit}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
          gap: 36,
          alignItems: 'start',
        }}
      >
        {/* Left: Form */}
        <div style={{ display: 'grid', gap: 24 }}>
          {/* Contact */}
          <section className="mova-panel" style={{ padding: 24 }}>
            <h2
              className="font-mono"
              style={{
                fontSize: '0.78rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: 16,
                marginTop: 0,
                color: 'var(--accent-hover)',
              }}
            >
              01 · Datos de contacto
            </h2>
            <div style={{ display: 'grid', gap: 12 }}>
              <input
                required
                placeholder="Nombre completo"
                className="field-input"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
                <input
                  required
                  type="email"
                  placeholder="Correo electrónico"
                  className="field-input"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                <input
                  required
                  type="tel"
                  placeholder="Celular / WhatsApp"
                  className="field-input"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
              <input
                required
                placeholder="DNI (requerido para recojo en Shalom / boleta)"
                className="field-input"
                value={form.dni}
                onChange={(e) => setForm({ ...form, dni: e.target.value })}
              />
            </div>
          </section>

          {/* Delivery */}
          <section className="mova-panel" style={{ padding: 24 }}>
            <h2
              className="font-mono"
              style={{
                fontSize: '0.78rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: 16,
                marginTop: 0,
                color: 'var(--accent-hover)',
              }}
            >
              02 · Modalidad de entrega
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
              <button
                type="button"
                onClick={() => setDeliveryType('lima')}
                style={{
                  padding: 14,
                  borderRadius: '14px',
                  textAlign: 'left',
                  border: deliveryType === 'lima' ? '1.5px solid var(--accent)' : '1px solid var(--line-strong)',
                  background: deliveryType === 'lima' ? 'var(--accent-soft)' : 'var(--bg)',
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>Contraentrega Lima</div>
                <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--cream-muted)', marginTop: 4 }}>
                  Previa coordinación · Gratis
                </div>
              </button>

              <button
                type="button"
                onClick={() => setDeliveryType('shalom')}
                style={{
                  padding: 14,
                  borderRadius: '14px',
                  textAlign: 'left',
                  border: deliveryType === 'shalom' ? '1.5px solid var(--accent)' : '1px solid var(--line-strong)',
                  background: deliveryType === 'shalom' ? 'var(--accent-soft)' : 'var(--bg)',
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>Envío Shalom (Perú)</div>
                <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--cream-muted)', marginTop: 4 }}>
                  Todo el país · S/. 12.00
                </div>
              </button>
            </div>

            <div style={{ display: 'grid', gap: 12 }}>
              <input
                required
                placeholder={deliveryType === 'shalom' ? 'Departamento / Provincia' : 'Distrito en Lima'}
                className="field-input"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
              />
              <input
                required
                placeholder={
                  deliveryType === 'shalom'
                    ? 'Agencia Shalom de destino (ej. Shalom Trujillo)'
                    : 'Punto de encuentro o dirección exacta en Lima'
                }
                className="field-input"
                value={form.addressOrAgency}
                onChange={(e) => setForm({ ...form, addressOrAgency: e.target.value })}
              />
            </div>
          </section>

          {/* Payment */}
          <section className="mova-panel" style={{ padding: 24 }}>
            <h2
              className="font-mono"
              style={{
                fontSize: '0.78rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: 16,
                marginTop: 0,
                color: 'var(--accent-hover)',
              }}
            >
              03 · Método de pago
            </h2>
            <div style={{ display: 'grid', gap: 10 }}>
              {[
                {
                  id: 'yape',
                  label: 'Yape / Plin',
                  sub: `Pago instantáneo sin comisiones — te enviamos los datos por ${WHATSAPP_LABEL}`,
                },
                { id: 'card', label: 'Tarjeta de Crédito / Débito', sub: 'Visa, Mastercard, Amex' },
                { id: 'contraentrega', label: 'Pago al recibir (solo Lima)', sub: 'Efectivo o Yape al momento de la entrega' },
              ].map((m) => (
                <label
                  key={m.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: 14,
                    borderRadius: '14px',
                    border: paymentMethod === m.id ? '1.5px solid var(--accent)' : '1px solid var(--line-strong)',
                    cursor: 'pointer',
                    background: paymentMethod === m.id ? 'var(--accent-soft)' : 'var(--bg)',
                  }}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === m.id}
                    onChange={() => setPaymentMethod(m.id as 'yape' | 'card' | 'contraentrega')}
                    style={{ accentColor: '#c8232c' }}
                  />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{m.label}</div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--cream-muted)', marginTop: 2 }}>{m.sub}</div>
                  </div>
                </label>
              ))}
            </div>
          </section>

          <button type="submit" className="btn-accent" style={{ width: '100%', padding: '16px 24px' }}>
            Confirmar Pedido · S/. {grandTotal.toFixed(2)}
          </button>
        </div>

        {/* Right: Order Summary */}
        <div className="mova-panel" style={{ padding: 26, position: 'sticky', top: 100 }}>
          <h2
            className="font-display"
            style={{ margin: '0 0 18px', fontSize: '1.05rem', textTransform: 'uppercase' }}
          >
            Resumen ({pricing.totalItems} {pricing.totalItems === 1 ? 'prenda' : 'prendas'})
          </h2>

          <div style={{ display: 'grid', gap: 12, marginBottom: 20 }}>
            {items.map((item) => {
              const p = getProduct(item.productId);
              if (!p) return null;
              return (
                <div
                  key={`${item.productId}-${item.size}`}
                  style={{ display: 'flex', gap: 12, alignItems: 'center', fontSize: '0.86rem' }}
                >
                  <div
                    style={{
                      width: 56,
                      height: 62,
                      borderRadius: '10px',
                      background: 'var(--studio-stage)',
                      padding: 4,
                      flexShrink: 0,
                    }}
                  >
                    <img
                      src={p.images[0]}
                      alt={p.shortTitle}
                      style={{ width: '100%', height: '100%', objectFit: 'contain', mixBlendMode: 'multiply' }}
                    />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.82rem' }}>{p.shortTitle}</div>
                    <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--cream-muted)' }}>
                      Talla {item.size} × {item.quantity}
                    </div>
                  </div>
                  <strong className="font-mono">S/. {(p.price * item.quantity).toFixed(2)}</strong>
                </div>
              );
            })}
          </div>

          <div style={{ borderTop: '1px solid var(--line)', paddingTop: 14, display: 'grid', gap: 9, fontSize: '0.88rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--cream-muted)' }}>Subtotal</span>
              <span className="font-mono">S/. {pricing.subtotalRegular.toFixed(2)}</span>
            </div>
            {pricing.discount > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--success)', fontWeight: 600 }}>
                <span>{pricing.promoLabel}</span>
                <span className="font-mono">- S/. {pricing.discount.toFixed(2)}</span>
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--cream-muted)' }}>Envío ({deliveryType === 'shalom' ? 'Shalom' : 'Lima'})</span>
              <span className="font-mono">{shippingCost === 0 ? 'Gratis' : `S/. ${shippingCost.toFixed(2)}`}</span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                paddingTop: 14,
                marginTop: 4,
                borderTop: '1px solid var(--line)',
              }}
            >
              <span style={{ fontWeight: 700, textTransform: 'uppercase', fontSize: '0.82rem' }}>Total</span>
              <span className="font-display" style={{ fontSize: '1.3rem', fontWeight: 700 }}>
                S/. {grandTotal.toFixed(2)}
              </span>
            </div>
          </div>

          <div style={{ marginTop: 20, fontSize: '0.78rem', color: 'var(--cream-muted)', display: 'grid', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Truck size={14} color="#ff9096" /> Despacho en 24h hábiles desde Lima
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <ShieldCheck size={14} color="#ff9096" /> Cambios de talla disponibles dentro de 7 días
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
