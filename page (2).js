'use client';
import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Navbar from '../../components/Navbar';
import BusinessCard from '../../components/BusinessCard';
import Footer from '../../components/Footer';
import { CATEGORIES, AREAS, BUSINESSES } from '../../data/index';

function SearchContent() {
  const router       = useRouter();
  const searchParams = useSearchParams();

  const [query,  setQuery]  = useState(searchParams.get('q')    || '');
  const [area,   setArea]   = useState(searchParams.get('area') || 'All Areas');
  const [cat,    setCat]    = useState(searchParams.get('cat')  || 'All');
  const [results, setResults] = useState([]);

  useEffect(() => {
    const q  = searchParams.get('q')    || '';
    const a  = searchParams.get('area') || 'All Areas';
    const c  = searchParams.get('cat')  || 'All';
    setQuery(q); setArea(a); setCat(c);
    filter(q, a, c);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const filter = (q, a, c) => {
    setResults(BUSINESSES.filter((b) => {
      const mQ = !q || b.name.toLowerCase().includes(q.toLowerCase()) ||
        b.category.toLowerCase().includes(q.toLowerCase()) ||
        b.tags.some((t) => t.toLowerCase().includes(q.toLowerCase()));
      const mA = a === 'All Areas' || b.area === a;
      const mC = c === 'All'       || b.category === c;
      return mQ && mA && mC;
    }));
  };

  const push = (newQ = query, newA = area, newC = cat) => {
    const p = new URLSearchParams();
    if (newQ && newQ !== '') p.set('q', newQ);
    if (newA !== 'All Areas') p.set('area', newA);
    if (newC !== 'All')       p.set('cat', newC);
    router.push(`/search?${p.toString()}`);
  };

  return (
    <>
      <Navbar />
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 24px' }}>

        {/* Page heading */}
        <div style={{ marginBottom: 24 }}>
          <h1 className="display" style={{ fontSize: 26, fontWeight: 700, color: '#1a1a2e' }}>
            {results.length > 0
              ? `${results.length} result${results.length !== 1 ? 's' : ''}${query ? ` for "${query}"` : ''}${area !== 'All Areas' ? ` in ${area}` : ''}`
              : 'No results found'}
          </h1>
          {cat !== 'All' && (
            <div style={{ fontSize: 13, color: '#9a7a5a', marginTop: 4 }}>
              Category: <strong>{cat}</strong>
            </div>
          )}
        </div>

        {/* Search bar */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
          <div className="search-bar" style={{ flex: 1, minWidth: 240 }}>
            <span style={{ paddingLeft: 16, fontSize: 18, color: '#c8a080' }}>🔍</span>
            <input
              className="search-input sm"
              placeholder="Search again..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && push()}
            />
          </div>
          <select
            className="filter-pill"
            value={area}
            onChange={(e) => { setArea(e.target.value); push(query, e.target.value, cat); }}
            style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%235a4a3a' d='M6 8L1 3h10z'/%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 10px center', paddingRight: 28 }}
          >
            <option>All Areas</option>
            {AREAS.map((a) => <option key={a}>{a}</option>)}
          </select>
          <button className="btn-primary" style={{ padding: '8px 20px', fontSize: 14 }} onClick={() => push()}>Search</button>
        </div>

        {/* Category chips */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 28, overflowX: 'auto', paddingBottom: 4 }}>
          {['All', ...CATEGORIES.map((c) => c.name)].map((c) => (
            <span
              key={c}
              className={`cat-chip ${cat === c ? 'active' : ''}`}
              style={{ flexDirection: 'row', padding: '7px 14px', borderRadius: 50, fontSize: 13, gap: 4, minWidth: 'max-content' }}
              onClick={() => { setCat(c); push(query, area, c); }}
            >
              {c !== 'All' && CATEGORIES.find((x) => x.name === c)?.icon} {c}
            </span>
          ))}
        </div>

        {/* Results */}
        {results.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 24px', color: '#9a8070' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <div className="display" style={{ fontSize: 22, color: '#3a2a1a', marginBottom: 8 }}>No businesses found</div>
            <div style={{ fontSize: 14 }}>Try a different keyword or area</div>
            <button className="btn-primary" style={{ marginTop: 20 }} onClick={() => push('', 'All Areas', 'All')}>Clear filters</button>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
            {results.map((b) => <BusinessCard key={b.id} b={b} />)}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div style={{ padding: 40, textAlign: 'center' }}>Loading...</div>}>
      <SearchContent />
    </Suspense>
  );
}
