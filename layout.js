import '../styles/globals.css';

export const metadata = {
  title: 'AngulFind — Local Business Directory, Angul District',
  description: 'Find hospitals, restaurants, shops, hotels, services and more in Angul district, Odisha. India\'s most complete local directory for Angul.',
  keywords: 'angul, angul district, odisha, business directory, local search, hospitals angul, restaurants angul',
  openGraph: {
    title: 'AngulFind — Find Local Businesses in Angul',
    description: 'Hospitals, restaurants, hotels, shops and services near you in Angul district.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>{children}</body>
    </html>
  );
}
