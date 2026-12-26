import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Lock, MessageCircle, ShieldCheck, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { WHATSAPP_NUMBER } from '../data/products';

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

  const shippingCost = deliveryType === 'shalom' ? 12 : 0;
  const grandTotal = pricing.finalTotal + shippingCost;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = `RDR-${Math.floor(10000 + Math.random() * 90000)}`;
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
    const waText = encodeURIComponent(
      `Hola RDREST.! Acabo de registrar mi pedido ${orderCode}.\nPrendas: ${orderSnapshot.summary}\nTotal: S/. ${orderSnapshot.total.toFixed(2)}\nNombre: ${form.fullName}\nModalidad: ${deliveryType === 'shalom' ? 'Envío Shalom' : 'Contraentrega Lima'}`
    );

    return (
      <div className="container-xl" style={{ paddingTop: 64, paddingBottom: 80, maxWidth: 680 }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{
            border: '1px solid var(--ink)',
            background: 'var(--card-bg)',
            padding: 'clamp(28px, 5vw, 48px)',
            textAlign: 'center',
          }}
        >
          <CheckCircle2 size={46} style={{ margin: '0 auto 16px', color: '#2b6e3f' }} />
          <span
            style={{
              fontSize: '0.74rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--ink-muted)',
              fontWeight: 700,
            }}
          >
            Pedido confirmado · {orderCode}
          </span>
          <h1
            className="font-display"
            style={{
              margin: '10px 0 14px',
              fontSize: 'clamp(1.7rem, 3.2vw, 2.5rem)',
              textTransform: 'uppercase',
            }}
          >
            ¡Gracias por tu compra!
          </h1>
          <p style={{ color: 'var(--ink-muted)', lineHeight: 1.65, marginBottom: 24 }}>
            Hemos registrado tu orden <strong>{orderCode}</strong> por{' '}
            <strong>S/. {orderSnapshot.total.toFixed(2)}</strong> ({orderSnapshot.summary}).
            Coordina la entrega o envía tu comprobante directo por WhatsApp para despacho inmediato.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              <MessageCircle size={16} /> Confirmar por WhatsApp
            </a>
            <Link to="/collections/all" className="btn-outline">
              Volver al catálogo
            </Link>
          </div>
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
        <p style={{ color: 'var(--ink-muted)', marginBottom: 24 }}>
          Agrega al menos un polo para continuar con el checkout.
        </p>
        <Link to="/collections/all" className="btn-primary">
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
          paddingBottom: 18,
          marginBottom: 32,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <h1 className="font-display" style={{ margin: 0, textTransform: 'uppercase', fontSize: 'clamp(1.7rem, 3vw, 2.4rem)' }}>
          Checkout RDREST.
        </h1>
        <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <Lock size={14} /> Compra segura · Perú
        </span>
      </div>

      <form
        onSubmit={handleSubmit}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
          gap: 40,
          alignItems: 'start',
        }}
      >
        {/* Left: Form */}
        <div style={{ display: 'grid', gap: 28 }}>
          {/* Contact */}
          <section>
            <h2 style={{ fontSize: '0.86rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 14 }}>
              1. Datos de contacto
            </h2>
            <div style={{ display: 'grid', gap: 12 }}>
              <input
                required
                placeholder="Nombre completo"
                className="field-input"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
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
          <section>
            <h2 style={{ fontSize: '0.86rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 14 }}>
              2. Modalidad de entrega
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
              <button
                type="button"
                onClick={() => setDeliveryType('lima')}
                style={{
                  padding: 14,
                  textAlign: 'left',
                  border: deliveryType === 'lima' ? '2px solid var(--ink)' : '1px solid var(--line-strong)',
                  background: deliveryType === 'lima' ? 'var(--card-bg)' : 'transparent',
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '0.85rem' }}>Contraentrega Lima</div>
                <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', marginTop: 3 }}>
                  Previa coordinación · Gratis
                </div>
              </button>

              <button
                type="button"
                onClick={() => setDeliveryType('shalom')}
                style={{
                  padding: 14,
                  textAlign: 'left',
                  border: deliveryType === 'shalom' ? '2px solid var(--ink)' : '1px solid var(--line-strong)',
                  background: deliveryType === 'shalom' ? 'var(--card-bg)' : 'transparent',
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '0.85rem' }}>Envío Shalom (Perú)</div>
                <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', marginTop: 3 }}>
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
          <section>
            <h2 style={{ fontSize: '0.86rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 14 }}>
              3. Método de pago
            </h2>
            <div style={{ display: 'grid', gap: 10 }}>
              {[
                { id: 'yape', label: 'Yape / Plin', sub: 'Pago instantáneo sin comisiones (+51 925 929 835)' },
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
                    border: paymentMethod === m.id ? '2px solid var(--ink)' : '1px solid var(--line-strong)',
                    cursor: 'pointer',
                    background: paymentMethod === m.id ? 'var(--card-bg)' : 'transparent',
                  }}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === m.id}
                    onChange={() => setPaymentMethod(m.id as 'yape' | 'card' | 'contraentrega')}
                  />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>{m.label}</div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>{m.sub}</div>
                  </div>
                </label>
              ))}
            </div>
          </section>

          <button type="submit" className="btn-primary" style={{ width: '100%', padding: '16px 24px' }}>
            Confirmar Pedido · S/. {grandTotal.toFixed(2)}
          </button>
        </div>

        {/* Right: Order Summary */}
        <div style={{ border: '1px solid var(--ink)', padding: 26, background: 'var(--paper-alt)', position: 'sticky', top: 90 }}>
          <h2 className="font-display" style={{ margin: '0 0 18px', fontSize: '1.15rem', textTransform: 'uppercase' }}>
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
                  <div style={{ width: 54, height: 60, background: '#fff', border: '1px solid var(--line)', padding: 4 }}>
                    <img
                      src={p.images[0]}
                      alt={p.shortTitle}
                      style={{ width: '100%', height: '100%', objectFit: 'contain', mixBlendMode: 'multiply' }}
                    />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700 }}>{p.shortTitle}</div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                      Talla {item.size} × {item.quantity}
                    </div>
                  </div>
                  <strong>S/. {(p.price * item.quantity).toFixed(2)}</strong>
                </div>
              );
            })}
          </div>

          <div style={{ borderTop: '1px solid var(--line)', paddingTop: 14, display: 'grid', gap: 8, fontSize: '0.88rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--ink-muted)' }}>Subtotal</span>
              <span>S/. {pricing.subtotalRegular.toFixed(2)}</span>
            </div>
            {pricing.discount > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#2b6e3f', fontWeight: 600 }}>
                <span>{pricing.promoLabel}</span>
                <span>- S/. {pricing.discount.toFixed(2)}</span>
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--ink-muted)' }}>Envío ({deliveryType === 'shalom' ? 'Shalom' : 'Lima'})</span>
              <span>{shippingCost === 0 ? 'Gratis' : `S/. ${shippingCost.toFixed(2)}`}</span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                paddingTop: 12,
                marginTop: 4,
                borderTop: '1px solid var(--line)',
                fontSize: '1.2rem',
                fontWeight: 800,
              }}
            >
              <span>Total</span>
              <span>S/. {grandTotal.toFixed(2)}</span>
            </div>
          </div>

          <div style={{ marginTop: 18, fontSize: '0.76rem', color: 'var(--ink-muted)', display: 'grid', gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Truck size={14} /> Despacho en 24h hábiles desde Lima
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <ShieldCheck size={14} /> Cambios de talla disponibles dentro de 7 días
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
