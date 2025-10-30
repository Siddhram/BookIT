import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "BookIt - Experiences & Slots",
  description: "Book unforgettable experiences and activities",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">
        <div className="min-h-screen flex flex-col">
          <Navbar />
          
          <main className="flex-1">
            {children}
          </main>
          
          <footer style={{
            background: '#1a1a1a',
            borderTop: '4px solid #000',
            padding: '32px 0',
            marginTop: '48px'
          }}>
            <div className="max-w-7xl mx-auto px-4">
              <div className="text-center">
                <div style={{
                  fontSize: '24px',
                  fontWeight: '900',
                  color: '#fff',
                  marginBottom: '12px',
                  textShadow: '2px 2px 0 rgba(102, 126, 234, 0.3)'
                }}>BookIt</div>
                <p style={{
                  color: '#9ca3af',
                  fontSize: '14px',
                  fontWeight: '600'
                }}>
                  &copy; {new Date().getFullYear()} BookIt. All rights reserved.
                </p>
                <div style={{
                  marginTop: '16px',
                  display: 'flex',
                  justifyContent: 'center',
                  gap: '12px'
                }}>
                  <div style={{
                    width: '40px',
                    height: '4px',
                    background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
                    borderRadius: '2px'
                  }}></div>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
 