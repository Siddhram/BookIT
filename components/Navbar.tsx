'use client';

export default function Navbar() {
  return (
    <header style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      borderBottom: '4px solid #000',
      position: 'sticky',
      top: 0,
      zIndex: 50,
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
    }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between">
          <a href="/" className="flex items-center gap-3 group">
            <div style={{
              width: '52px',
              height: '52px',
              background: '#fff',
              border: '3px solid #000',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '4px 4px 0 rgba(0, 0, 0, 0.3)',
              transition: 'all 0.2s'
            }}
            className="group-hover:translate-x-1 group-hover:translate-y-1 group-hover:shadow-none">
              <span style={{
                color: '#667eea',
                fontSize: '28px',
                fontWeight: '900',
                lineHeight: '1'
              }}>B</span>
            </div>
            <div>
              <span style={{
                fontSize: '32px',
                fontWeight: '900',
                color: '#fff',
                textShadow: '2px 2px 0 rgba(0, 0, 0, 0.2)',
                letterSpacing: '-0.5px'
              }}>BookIt</span>
              <div style={{
                fontSize: '11px',
                fontWeight: '600',
                color: 'rgba(255, 255, 255, 0.9)',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                marginTop: '-2px'
              }}>BOOK EXPERIENCES</div>
            </div>
          </a>
          <nav className="hidden sm:flex items-center gap-4">
            <a href="/" style={{
              padding: '10px 24px',
              background: '#fff',
              color: '#667eea',
              fontWeight: '700',
              fontSize: '15px',
              border: '3px solid #000',
              borderRadius: '8px',
              textDecoration: 'none',
              boxShadow: '3px 3px 0 rgba(0, 0, 0, 0.3)',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translate(3px, 3px)';
              e.currentTarget.style.boxShadow = 'none';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translate(0, 0)';
              e.currentTarget.style.boxShadow = '3px 3px 0 rgba(0, 0, 0, 0.3)';
            }}>
              EXPLORE
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
