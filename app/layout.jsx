import './globals.css';

export const metadata = {
  title: 'VIP Salon Service - Ministry of Foreign Affairs',
  description: 'Federal Democratic Republic of Ethiopia – Ministry of Foreign Affairs VIP Salon Service Request Form',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <main className="container">{children}</main>
        <footer className="footer">
          <p>&copy; {new Date().getFullYear()} Ministry of Foreign Affairs. All rights reserved.</p>
        </footer>
      </body>Module not found: Can't resolve 'next-auth/react'
    </html>
  );
}