import React from 'react';

export default function RollCall() {
  const rollCallItems = [
    {
      id: 'teacher',
      question: '¿Eres docente o maestro?',
      href: '#teachers',
      icon: (
        <svg viewBox="0 0 48 48" fill="none" style={{ width: '48px', height: '48px' }}>
          {/* Stem & Leaf */}
          <path d="M24 14 C24 8 28 6 30 5" stroke="#4b5563" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M26 9 C30 8 36 10 34 16 C30 16 26 12 26 9 Z" fill="#22c55e" />
          {/* Shiny Red Apple */}
          <path
            d="M24 16 C20 12 12 14 10 22 C8 32 16 42 24 43 C32 42 40 32 38 22 C36 14 28 12 24 16 Z"
            fill="#e11d48"
          />
          {/* Apple Highlight */}
          <path
            d="M15 20 C14 24 14 28 16 32"
            stroke="#fda4af"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      )
    },
    {
      id: 'librarian',
      question: '¿Eres bibliotecario?',
      href: '#librarians',
      icon: (
        <svg viewBox="0 0 48 48" fill="none" style={{ width: '48px', height: '48px' }}>
          {/* Stack of Library Books */}
          {/* Bottom book */}
          <rect x="8" y="32" width="32" height="8" rx="2" fill="#d97706" />
          <line x1="8" y1="36" x2="40" y2="36" stroke="#b45309" strokeWidth="1" />
          {/* Middle book */}
          <rect x="10" y="24" width="28" height="7" rx="2" fill="#2563eb" />
          <line x1="10" y1="27" x2="38" y2="27" stroke="#1d4ed8" strokeWidth="1" />
          {/* Top book */}
          <rect x="13" y="16" width="22" height="7" rx="2" fill="#059669" />
          <line x1="13" y1="19" x2="35" y2="19" stroke="#047857" strokeWidth="1" />
          {/* Bookmark ribbon */}
          <path d="M20 16 L20 22 L22 20 L24 22 L24 16" fill="#ef4444" />
        </svg>
      )
    },
    {
      id: 'educator',
      question: '¿Eres educador o institución?',
      href: '#educators',
      icon: (
        <div
          style={{
            width: '64px',
            height: '42px',
            background: '#111827',
            borderRadius: '4px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2px',
            color: '#fff',
            boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
          }}
        >
          <span style={{ fontSize: '8px', letterSpacing: '2px', fontWeight: 700, color: '#f59e0b' }}>HARPER</span>
          <span style={{ fontSize: '11px', letterSpacing: '1px', fontWeight: 900, color: '#ffffff' }}>STACKS</span>
        </div>
      )
    },
    {
      id: 'bookclub',
      question: '¿Tienes un club de lectura?',
      href: '#bookclubs',
      icon: (
        <svg viewBox="0 0 48 48" fill="none" style={{ width: '48px', height: '48px' }}>
          {/* Open Book */}
          <path
            d="M8 34 C14 32 20 33 24 36 C28 33 34 32 40 34 L40 18 C34 16 28 17 24 20 C20 17 14 16 8 18 Z"
            fill="#0284c7"
            stroke="#0369a1"
            strokeWidth="1.5"
          />
          <path d="M24 20 L24 36" stroke="#0369a1" strokeWidth="1.5" />
          {/* Discussion speech bubble */}
          <path
            d="M20 8 C20 4.7 23.6 2 28 2 C32.4 2 36 4.7 36 8 C36 10.5 33.8 12.6 30.6 13.5 L31 16 L27.5 14 C23 14 20 11.3 20 8 Z"
            fill="#10b981"
            stroke="#059669"
            strokeWidth="1"
          />
          <circle cx="25" cy="8" r="1" fill="#fff" />
          <circle cx="28" cy="8" r="1" fill="#fff" />
          <circle cx="31" cy="8" r="1" fill="#fff" />
        </svg>
      )
    }
  ];

  return (
    <section className="roll-call-section" aria-label="Portales por audiencia">
      <div className="container">
        {/* Section Title with horizontal divider lines */}
        <div className="section-divider-heading">
          <div className="divider-line" />
          <h2 className="divider-title">COMUNIDAD Y LECTORES</h2>
          <div className="divider-line" />
        </div>

        {/* 4 Audience Cards */}
        <div className="roll-call-grid">
          {rollCallItems.map((item) => (
            <div key={item.id} className="roll-call-card">
              <div className="roll-call-icon-wrapper">
                {item.icon}
              </div>
              <a href={item.href} className="roll-call-link">
                {item.question}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
