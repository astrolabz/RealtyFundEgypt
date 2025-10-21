
import './globals.css';

export const metadata = {
  title: 'Egypt Realty Fund',
  description: 'Invest in Egyptian Real Estate',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav style={{ padding: '1rem', borderBottom: '1px solid #ddd', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <a href="/" style={{ fontWeight: 'bold', textDecoration: 'none', color: 'inherit' }}>Egypt Realty Fund</a>
          <div>
            {/* Qui aggiungeremo link per login, dashboard, ecc. */}
            <a href="/login" style={{ marginLeft: '1rem' }}>Login</a>
            <a href="/register" style={{ marginLeft: '1rem' }}>Register</a>
          </div>
        </nav>
        <main style={{ padding: '1rem' }}>
          {children}
        </main>
        <footer style={{ padding: '1rem', borderTop: '1px solid #ddd', textAlign: 'center', marginTop: '2rem' }}>
          <p>&copy; {new Date().getFullYear()} Egypt Realty Fund. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
