'use client';
import { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { CATEGORIES, AREAS } from '../../data/index';

export default function AddListingPage() {
  const [form, setForm] = useState({ name: '', category: '', area: '', phone: '', whatsapp: '', address: '', desc: '' });
  const [submitted, setSubmitted] = useState(false);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = () => {
    if (!form.name || !form.category || !form.phone) return alert('Please fill name, category and phone.');
    setSubmitted(true);
  };

  const inputStyle = {
    width: '100%', border: '1.5px solid #e8dfd4', borderRadius: 8,
    padding: '11px 14px', fontSize: 14, color: '#1a1a2e',
    fontFamily: 'var(--font-body)', outline: 'none',
    transition: 'border-color 0.2s', background: '#fff',
  };
  const labelStyle = { display: 'block', fontSize: 13, fontWeight: 600, color: '#5a4a3a', marginBottom: 6 };

  return (
    <>
      <Navbar />
      <div style={{ maxWidth: 640, margin: '0 auto', padding: '48px 24px' }}>
        {submitted ? (
          <div style={{ textAlign: 'center', padding: '60px 24px' }}>
            <div style={{ fontSize: 56, marginBottom: 20 }}>🎉</div>
            <h2 className="display" style={{ fontSize: 28, color: '#1a1a2e', marginBottom: 12 }}>Listing Submitted!</h2>
            <p style={{ color: '#6a5a4a', fontSize: 15, lineHeight: 1.6 }}>
              Your business has been submitted for review.<br />
              We'll verify and publish it within 24 hours.
            </p>
          </div>
        ) : (
          <>
            <div style={{ marginBottom: 36 }}>
              <div style={{ fontSize: 12, color: '#c8622a', fontWeight: 600, letterSpacing: '1.5px', marginBottom: 8 }}>FREE LISTING</div>
              <h1 className="display" style={{ fontSize: 32, fontWeight: 700, color: '#1a1a2e', marginBottom: 8 }}>Add Your Business</h1>
              <p style={{ color: '#8a7060', fontSize: 14 }}>Reach thousands of customers in Angul district for free.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div>
                <label style={labelStyle}>Business Name *</label>
                <input style={inputStyle} placeholder="e.g. Ramesh Medical Store" value={form.name} onChange={(e) => set('name', e.target.value)} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <label style={labelStyle}>Category *</label>
                  <select style={{ ...inputStyle, appearance: 'none' }} value={form.category} onChange={(e) => set('category', e.target.value)}>
                    <option value="">Select category</option>
                    {CATEGORIES.map((c) => <option key={c.id} value={c.name}>{c.icon} {c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Area *</label>
                  <select style={{ ...inputStyle, appearance: 'none' }} value={form.area} onChange={(e) => set('area', e.target.value)}>
                    <option value="">Select area</option>
                    {AREAS.map((a) => <option key={a}>{a}</option>)}
                  </select>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <label style={labelStyle}>Phone Number *</label>
                  <input style={inputStyle} placeholder="9437XXXXXX" value={form.phone} onChange={(e) => set('phone', e.target.value)} />
                </div>
                <div>
                  <label style={labelStyle}>WhatsApp Number</label>
                  <input style={inputStyle} placeholder="Same as phone?" value={form.whatsapp} onChange={(e) => set('whatsapp', e.target.value)} />
                </div>
              </div>
              <div>
                <label style={labelStyle}>Full Address</label>
                <input style={inputStyle} placeholder="Shop No., Street, Area, Angul" value={form.address} onChange={(e) => set('address', e.target.value)} />
              </div>
              <div>
                <label style={labelStyle}>About Your Business</label>
                <textarea
                  style={{ ...inputStyle, minHeight: 90, resize: 'vertical' }}
                  placeholder="Describe your services, specialities..."
                  value={form.desc} onChange={(e) => set('desc', e.target.value)}
                />
              </div>
              <button className="btn-primary" style={{ fontSize: 16, padding: '14px' }} onClick={handleSubmit}>
                Submit Free Listing →
              </button>
              <p style={{ fontSize: 12, color: '#b0a090', textAlign: 'center' }}>
                Your listing will be reviewed and published within 24 hours.
              </p>
            </div>
          </>
        )}
      </div>
      <Footer />
    </>
  );
}
