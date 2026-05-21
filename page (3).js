'use client';
import { useState } from 'react';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export default function LoginPage() {
  const [tab,   setTab]   = useState('login'); // login | register
  const [phone, setPhone] = useState('');
  const [otp,   setOtp]   = useState('');
  const [step,  setStep]  = useState(1); // 1=phone, 2=otp

  const inputStyle = {
    width: '100%', border: '1.5px solid #e8dfd4', borderRadius: 8,
    padding: '12px 16px', fontSize: 15, color: '#1a1a2e',
    fontFamily: 'var(--font-body)', outline: 'none', background: '#fff',
  };

  return (
    <>
      <Navbar />
      <div style={{ minHeight: 'calc(100vh - 120px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <div style={{ width: '100%', maxWidth: 420 }}>
          <div style={{ textAlign: 'center', marginBottom: 36 }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>📍</div>
            <h1 className="display" style={{ fontSize: 28, fontWeight: 700, color: '#1a1a2e', marginBottom: 6 }}>Welcome to AngulFind</h1>
            <p style={{ color: '#8a7060', fontSize: 14 }}>Login or register with your phone number</p>
          </div>

          <div style={{ background: '#fff', border: '1.5px solid #e8dfd4', borderRadius: 16, padding: 28 }}>
            {/* Tabs */}
            <div style={{ display: 'flex', marginBottom: 24, background: '#f5ede4', borderRadius: 8, padding: 4 }}>
              {['login', 'register'].map((t) => (
                <button key={t}
                  onClick={() => { setTab(t); setStep(1); }}
                  style={{
                    flex: 1, border: 'none', borderRadius: 6, padding: '8px 0',
                    fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 14,
                    cursor: 'pointer', transition: 'all 0.18s',
                    background: tab === t ? '#fff' : 'transparent',
                    color: tab === t ? '#c8622a' : '#8a7060',
                    boxShadow: tab === t ? '0 2px 8px rgba(0,0,0,0.08)' : 'none',
                  }}
                >{t === 'login' ? 'Login' : 'Register'}</button>
              ))}
            </div>

            {step === 1 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#5a4a3a', marginBottom: 6 }}>Mobile Number</label>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <div style={{ ...inputStyle, width: 60, textAlign: 'center', color: '#8a7060', flexShrink: 0 }}>+91</div>
                    <input style={inputStyle} placeholder="9437000000" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={10} />
                  </div>
                </div>
                <button className="btn-primary" style={{ width: '100%', padding: '13px' }} onClick={() => phone.length === 10 && setStep(2)}>
                  Send OTP →
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <p style={{ fontSize: 13, color: '#6a5a4a', textAlign: 'center' }}>OTP sent to <strong>+91 {phone}</strong></p>
                <input style={{ ...inputStyle, textAlign: 'center', fontSize: 22, letterSpacing: 8 }}
                  placeholder="• • • •" value={otp} onChange={(e) => setOtp(e.target.value)} maxLength={4} />
                <button className="btn-primary" style={{ width: '100%', padding: '13px' }}>
                  {tab === 'login' ? 'Login' : 'Create Account'}
                </button>
                <button style={{ background: 'none', border: 'none', color: '#c8622a', fontSize: 13, cursor: 'pointer', fontFamily: 'var(--font-body)' }}
                  onClick={() => setStep(1)}>← Change number</button>
              </div>
            )}
          </div>

          <p style={{ textAlign: 'center', fontSize: 12, color: '#b0a090', marginTop: 16 }}>
            By continuing you agree to our <Link href="#" style={{ color: '#c8622a' }}>Terms</Link> and <Link href="#" style={{ color: '#c8622a' }}>Privacy Policy</Link>
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
}
