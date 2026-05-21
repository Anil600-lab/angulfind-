'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '../components/Navbar';
import BusinessCard from '../components/BusinessCard';
import Footer from '../components/Footer';
import { CATEGORIES, AREAS, BUSINESSES } from '../data/index';

export default function HomePage() {
  const router = useRouter();
  const [query, setQuery]       = useState('');
  const [area, setArea]         = useState('All Areas');

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (area !== 'All Areas') params.set('area', area);
    router.push(`/search?${params.toString()}`);
  };

  const featured = BUSINESSES.filter((b) => b.featured);

  return (
    <>
      <Navbar />

      {/* ── HERO ── */}
      <section style={{
        background: 'linear-gradient(160deg, #2a1a0e 0%, #1a1a2e 60%, #0e1a2e 100%)',
        padding: '72px 24px 80px', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -60, right: -60, width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(200,98,42,0.25) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -40, left: '10%', width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(232,150,58,0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <div className="fade-up delay-1">
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(200,98,42,0.15)', border: '1px solid rgba(200,98,42,0.4)',
              borderRadius: 50, padding: '6px 16px', marginBottom: 24,
            }}>
              <span style={{ fontSize: 12 }}>📍</span>
              <span style={{ color: '#e8963a', fontSize: 12, fontWeight: 600, letterSpacing: '1px' }}>ODISHA · ANGUL DISTRICT</span>
            </div>
          </div>

          <h1 className="fade-up delay-2 display" style={{
            fontSize: 'clamp(36px, 6vw, 52px)', fontWeight: 900,
            color: '#fff', lineHeight: 1.1, marginBottom: 16,
          }}>
            Find Any Business<br />
            <span style={{ color: '#e8963a' }}>in Angul</span>
          </h1>

          <p className="fade-up delay-3" style={{ color: '#a09080', fontSize: 17, marginBottom: 36, lineHeight: 1.6 }}>
            Hospitals, restaurants, shops, services — everything local,<br className="hide-mobile" /> all in one place.
          </p>

          {/* Search bar */}
          <div className="fade-up delay-4">
            <div className="search-bar" style={{ maxWidth: 680, margin: '0 auto' }}>
              <span style={{ paddingLeft: 20, fontSize: 20, color: '#c8a080' }}>🔍</span>
              <input
                className="search-input"
                placeholder="Search hospitals, restaurants, electricians..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              />
              <select
                className="area-select"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                style={{ height: 58 }}
              >
                <option>All Areas</option>
                {AREAS.map((a) => <option key={a}>{a}</option>)}
              </select>
              <button className="search-btn" style={{ height: 58 }} onClick={handleSearch}>
                Search
              </button>
            </div>
            <div style={{ marginTop: 14, display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
              {['Hospitals', 'Restaurants', 'Auto & Cars', 'Pharmacies'].map((s) => (
                <span key={s}
                  onClick={() => router.push(`/search?q=${s}`)}
                  style={{
                    background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: 50, padding: '5px 14px',
                    fontSize: 12, color: '#c0a890', cursor: 'pointer',
                  }}
                >{s}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section style={{ background: '#fff', borderBottom: '1px solid #e8dfd4', padding: '28px 24px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', display: 'flex', justifyContent: 'center', gap: 'clamp(24px, 5vw, 60px)', flexWrap: 'wrap' }}>
          {[
            { num: '1,200+', label: 'Businesses Listed' },
            { num: '12',     label: 'Categories' },
            { num: '10',     label: 'Areas Covered' },
            { num: '4,800+', label: 'User Reviews' },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 900, color: '#c8622a', lineHeight: 1 }}>{s.num}</div>
              <div style={{ fontSize: 13, color: '#8a7060', marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section style={{ padding: '56px 24px 48px', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div style={{ fontSize: 12, color: '#c8622a', fontWeight: 600, letterSpacing: '1.5px', marginBottom: 8 }}>EXPLORE BY CATEGORY</div>
          <h2 className="display" style={{ fontSize: 28, fontWeight: 700, color: '#1a1a2e' }}>What are you looking for?</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 12 }}>
          {CATEGORIES.map((cat) => (
            <div
              key={cat.id} className="cat-chip"
              onClick={() => router.push(`/search?cat=${encodeURIComponent(cat.name)}`)}
            >
              <span style={{ fontSize: 28 }}>{cat.icon}</span>
              <span style={{ fontSize: 13, fontWeight: 600 }}>{cat.name}</span>
              <span style={{ fontSize: 11, color: '#9a8070' }}>{cat.count} listings</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURED ── */}
      <section style={{ background: '#fff2eb', padding: '56px 24px 64px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 32, flexWrap: 'wrap', gap: 12 }}>
            <div>
              <div style={{ fontSize: 12, color: '#c8622a', fontWeight: 600, letterSpacing: '1.5px', marginBottom: 8 }}>HANDPICKED FOR YOU</div>
              <h2 className="display" style={{ fontSize: 28, fontWeight: 700, color: '#1a1a2e' }}>Featured Businesses</h2>
            </div>
            <span onClick={() => router.push('/search')} style={{ color: '#c8622a', fontWeight: 600, fontSize: 14, cursor: 'pointer' }}>
              View all →
            </span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
            {featured.map((b) => <BusinessCard key={b.id} b={b} />)}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: 'linear-gradient(135deg, #c8622a, #e8963a)', padding: '56px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <h2 className="display" style={{ fontSize: 32, color: '#fff', marginBottom: 12 }}>Own a Business in Angul?</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 28, fontSize: 15 }}>
            List your business for free and reach thousands of local customers every day.
          </p>
          <button
            className="btn-primary"
            style={{ background: '#fff', color: '#c8622a' }}
            onClick={() => router.push('/add-listing')}
          >+ Add Free Listing</button>
        </div>
      </section>

      <Footer />
    </>
  );
}
