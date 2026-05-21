import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{ background: '#1a1a2e', color: '#8a7a6a', padding: '40px 24px 24px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'flex', gap: 48, flexWrap: 'wrap', marginBottom: 32 }}>
          <div style={{ flex: 1, minWidth: 200 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20, color: '#fff', marginBottom: 8 }}>AngulFind</div>
            <p style={{ fontSize: 13, lineHeight: 1.6 }}>The most complete local business directory for Angul district, Odisha.</p>
            <p style={{ fontSize: 12, marginTop: 12, color: '#5a4a3a' }}>📧 hello@angulfind.in</p>
          </div>
          {[
            { title: 'Quick Links', links: [['Home', '/'], ['Browse All', '/search'], ['Add Listing', '/add-listing'], ['Login', '/login']] },
            { title: 'Popular Areas', links: [['Angul Town', '/search?area=Angul+Town'], ['Talcher', '/search?area=Talcher'], ['Banarpal', '/search?area=Banarpal'], ['Kaniha', '/search?area=Kaniha']] },
            { title: 'Categories', links: [['Hospitals', '/search?cat=Hospitals'], ['Restaurants', '/search?cat=Restaurants'], ['Schools', '/search?cat=Schools'], ['Hotels', '/search?cat=Hotels']] },
          ].map((col) => (
            <div key={col.title} style={{ minWidth: 120 }}>
              <div style={{ color: '#e0c8b0', fontWeight: 600, fontSize: 13, marginBottom: 12, letterSpacing: '0.5px' }}>{col.title}</div>
              {col.links.map(([label, href]) => (
                <Link key={label} href={href} style={{ display: 'block', fontSize: 13, marginBottom: 7, color: '#8a7a6a', textDecoration: 'none' }}
                  onMouseEnter={(e) => e.target.style.color = '#e8963a'}
                  onMouseLeave={(e) => e.target.style.color = '#8a7a6a'}
                >{label}</Link>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid #2a2a3e', paddingTop: 20, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <span style={{ fontSize: 12 }}>© {new Date().getFullYear()} AngulFind. All rights reserved.</span>
          <span style={{ fontSize: 12 }}>Made with ❤️ for Angul, Odisha</span>
        </div>
      </div>
    </footer>
  );
}
