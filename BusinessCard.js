import Link from 'next/link';
import { CATEGORIES } from '../data/index';

function Stars({ rating }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <span style={{ color: '#f59e0b', fontSize: 13, letterSpacing: '-1px' }}>
      {'★'.repeat(full)}{half ? '½' : ''}{'☆'.repeat(5 - full - (half ? 1 : 0))}
    </span>
  );
}

export default function BusinessCard({ b }) {
  const catIcon = CATEGORIES.find((c) => c.name === b.category)?.icon || '🏢';

  return (
    <div className="card" style={{ padding: 20, position: 'relative', overflow: 'hidden' }}>
      {b.featured && <div className="featured-ribbon">FEATURED</div>}

      {/* Header */}
      <div style={{ display: 'flex', gap: 14, marginBottom: 12 }}>
        <div style={{
          width: 52, height: 52, borderRadius: 12, flexShrink: 0,
          background: 'linear-gradient(135deg, #f5ede4, #e8d4c0)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22,
        }}>{catIcon}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 600, fontSize: 15, color: '#1a1a2e', marginBottom: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {b.name}
          </div>
          <div style={{ fontSize: 12, color: '#9a7a5a' }}>📍 {b.area} · {b.category}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 3 }}>
            <Stars rating={b.rating} />
            <span style={{ fontSize: 12, color: '#c8622a', fontWeight: 600 }}>{b.rating}</span>
            <span style={{ fontSize: 12, color: '#b0a090' }}>({b.reviews})</span>
            <span className={`open-badge ${b.open ? 'open' : 'closed'}`}>
              {b.open ? 'OPEN' : 'CLOSED'}
            </span>
          </div>
        </div>
      </div>

      {/* Description */}
      <p style={{ fontSize: 13, color: '#6a5a4a', lineHeight: 1.5, marginBottom: 10 }}>{b.desc}</p>

      {/* Tags */}
      <div style={{ marginBottom: 12 }}>
        {b.tags.map((t) => <span key={t} className="tag">{t}</span>)}
      </div>

      {/* Address */}
      <div style={{ fontSize: 12, color: '#9a8070', marginBottom: 14, display: 'flex', gap: 4 }}>
        <span>📌</span><span>{b.address}</span>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 8 }}>
        <a href={`tel:${b.phone}`} className="btn-outline" style={{ flex: 1, justifyContent: 'center', textDecoration: 'none' }}>
          📞 Call
        </a>
        <a
          href={`https://wa.me/91${b.whatsapp}?text=Hi, I found your business on AngulFind`}
          target="_blank" rel="noopener noreferrer"
          className="btn-whatsapp" style={{ flex: 1, justifyContent: 'center', textDecoration: 'none' }}
        >
          💬 WhatsApp
        </a>
      </div>
    </div>
  );
}
