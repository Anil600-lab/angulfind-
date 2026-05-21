'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav style={{
      background: 'rgba(248,245,240,0.95)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid #e8dfd4',
      padding: '0 24px',
      height: 60,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      position: 'sticky', top: 0, zIndex: 100,
    }}>
      {/* Logo */}
      <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
        <div style={{
          width: 34, height: 34, borderRadius: 10,
          background: 'linear-gradient(135deg, #c8622a, #e8963a)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17,
        }}>📍</div>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 17, color: '#1a1a2e', lineHeight: 1 }}>AngulFind</div>
          <div style={{ fontSize: 10, color: '#9a8070', letterSpacing: '0.5px' }}>ANGUL DISTRICT</div>
        </div>
      </Link>

      {/* Desktop links */}
      <div style={{ display: 'flex', gap: 4, alignItems: 'center' }} className="hide-mobile">
        <Link href="/search" style={{ color: '#5a4a3a', fontSize: 14, fontWeight: 500, padding: '6px 12px', borderRadius: 6, textDecoration: 'none' }}>Browse</Link>
        <Link href="/add-listing" style={{ color: '#5a4a3a', fontSize: 14, fontWeight: 500, padding: '6px 12px', borderRadius: 6, textDecoration: 'none' }}>Add Listing</Link>
        <Link href="/login" style={{
          background: '#c8622a', color: '#fff',
          padding: '7px 16px', borderRadius: 8,
          fontSize: 13, fontWeight: 600, textDecoration: 'none',
        }}>Login</Link>
      </div>

      {/* Mobile hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        style={{ display: 'none', background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', color: '#3a2a1a' }}
        className="show-mobile"
      >☰</button>

      {menuOpen && (
        <div style={{
          position: 'absolute', top: 60, left: 0, right: 0,
          background: '#fff', borderBottom: '1px solid #e8dfd4',
          padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: 12,
          zIndex: 200,
        }}>
          <Link href="/search" style={{ color: '#3a2a1a', fontWeight: 500, textDecoration: 'none' }} onClick={() => setMenuOpen(false)}>Browse All</Link>
          <Link href="/add-listing" style={{ color: '#3a2a1a', fontWeight: 500, textDecoration: 'none' }} onClick={() => setMenuOpen(false)}>Add Listing</Link>
          <Link href="/login" style={{ color: '#c8622a', fontWeight: 600, textDecoration: 'none' }} onClick={() => setMenuOpen(false)}>Login / Register</Link>
        </div>
      )}
    </nav>
  );
}
