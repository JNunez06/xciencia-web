import React from 'react';

// Narnia Promo Card for Row 1
export function NarniaPromoCard() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(135deg, #1e0b36 0%, #3e1666 45%, #6b248a 80%, #a4399e 100%)',
        borderRadius: '8px',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px 16px',
        textAlign: 'center',
        color: '#fff',
        boxShadow: 'inset 0 0 40px rgba(0,0,0,0.5)',
        cursor: 'pointer'
      }}
    >
      {/* Starfield overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(white 1px, transparent 1px), radial-gradient(rgba(255,215,0,0.6) 1.5px, transparent 1.5px)',
          backgroundSize: '36px 36px, 60px 60px',
          backgroundPosition: '0 0, 18px 18px',
          opacity: 0.35,
          pointerEvents: 'none'
        }}
      />
      
      <div style={{ position: 'relative', zIndex: 2 }}>
        <h3
          style={{
            fontFamily: "'Cinzel', serif",
            fontSize: '32px',
            fontWeight: 800,
            letterSpacing: '4px',
            textShadow: '0 2px 10px rgba(0,0,0,0.6)',
            marginBottom: '4px',
            background: 'linear-gradient(180deg, #ffffff 0%, #e0d0f5 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}
        >
          NARNIA
        </h3>
        <p
          style={{
            fontSize: '11px',
            letterSpacing: '2px',
            fontWeight: 700,
            color: '#f0e6ff',
            marginBottom: '14px',
            textTransform: 'uppercase'
          }}
        >
          EL SOBRINO DEL MAGO
        </p>

        <div
          style={{
            width: '40px',
            height: '2px',
            background: 'rgba(255, 215, 0, 0.7)',
            margin: '0 auto 12px auto'
          }}
        />

        <p
          style={{
            fontSize: '13px',
            lineHeight: 1.3,
            color: '#ffffff',
            maxWidth: '220px',
            margin: '0 auto 8px auto',
            fontWeight: 500
          }}
        >
          ¡Lee los libros detrás de la gran película!
        </p>
        <span
          style={{
            fontSize: '11px',
            color: '#ffd166',
            fontWeight: 600,
            letterSpacing: '1px'
          }}
        >
          Llega en Febrero de 2027
        </span>
      </div>
    </div>
  );
}

// Memoir & Biography Card for Row 1
export function MemoirCard() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(180deg, #18191c 0%, #0d0e10 100%)',
        borderRadius: '8px',
        padding: '18px 14px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        color: '#fff',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: 'inset 0 0 25px rgba(255,255,255,0.03)',
        cursor: 'pointer'
      }}
    >
      <div style={{ textAlign: 'center', width: '100%' }}>
        <span style={{ fontSize: '10px', letterSpacing: '2px', color: '#ffd166', fontWeight: 700 }}>NOVEDADES EN</span>
        <h4
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '17px',
            fontWeight: 700,
            letterSpacing: '1px',
            textTransform: 'uppercase',
            color: '#f3f4f6',
            marginTop: '2px'
          }}
        >
          Memorias y Biografías
        </h4>
      </div>

      {/* 3 mini covers */}
      <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-end', justifyContent: 'center', margin: '14px 0' }}>
        {/* Stallone cover */}
        <div
          style={{
            width: '64px',
            height: '94px',
            background: 'linear-gradient(180deg, #2a2a2a 0%, #111 100%)',
            borderRadius: '3px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.6)',
            border: '1px solid #444',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '6px 4px',
            textAlign: 'center'
          }}
        >
          <span style={{ fontSize: '7px', color: '#aaa', fontWeight: 600 }}>SYLVESTER STALLONE</span>
          <div style={{ width: '32px', height: '36px', background: '#3b3b3b', margin: '0 auto', borderRadius: '2px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px' }}>
            🥊
          </div>
          <span style={{ fontSize: '8px', color: '#ffd700', fontWeight: 800 }}>THE STEPS</span>
        </div>

        {/* Timeless Cover */}
        <div
          style={{
            width: '68px',
            height: '100px',
            background: '#f4ede4',
            borderRadius: '3px',
            boxShadow: '0 6px 12px rgba(0,0,0,0.7)',
            border: '1px solid #ccc',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '6px 4px',
            textAlign: 'center',
            color: '#111'
          }}
        >
          <span style={{ fontSize: '7px', color: '#888', fontWeight: 700 }}>MATT BUSH</span>
          <div style={{ width: '34px', height: '38px', background: '#e2d5c5', margin: '0 auto', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '15px' }}>
            👤
          </div>
          <span style={{ fontSize: '8px', color: '#c026d3', fontWeight: 800 }}>TIMELESS</span>
        </div>

        {/* Politics/History cover */}
        <div
          style={{
            width: '64px',
            height: '94px',
            background: '#e5e7eb',
            borderRadius: '3px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.6)',
            border: '1px solid #cbd5e1',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '6px 4px',
            textAlign: 'center',
            color: '#0f172a'
          }}
        >
          <span style={{ fontSize: '6px', color: '#475569', fontWeight: 700 }}>D.E. HOUSTON</span>
          <div style={{ width: '28px', height: '34px', background: '#0f172a', margin: '0 auto', borderRadius: '2px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '13px' }}>
            🏛️
          </div>
          <span style={{ fontSize: '8px', color: '#0f172a', fontWeight: 800 }}>COMMAND</span>
        </div>
      </div>

      <span style={{ fontSize: '11px', color: '#9ca3af', fontWeight: 500 }}>Descubre historias de vida →</span>
    </div>
  );
}

// Winnie-the-Pooh Red Card for Row 2
export function PoohEditionsCard() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(135deg, #871017 0%, #aa1b24 60%, #680b11 100%)',
        borderRadius: '8px',
        padding: '16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px',
        color: '#fff',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 4px 12px rgba(135,16,23,0.25)',
        cursor: 'pointer'
      }}
    >
      {/* Decorative Tree & Pooh illustration on left */}
      <div
        style={{
          width: '90px',
          height: '120px',
          background: '#ffffff',
          borderRadius: '6px',
          padding: '6px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 3px 6px rgba(0,0,0,0.2)',
          flexShrink: 0
        }}
      >
        <svg viewBox="0 0 80 100" fill="none" style={{ width: '100%', height: '100%' }}>
          {/* Hundred acre wood tree */}
          <path d="M40 85 L40 45 C35 35 20 40 20 25 C20 15 35 15 40 10 C45 15 60 15 60 25 C60 40 45 35 40 45" fill="#2d6a4f" opacity="0.85" />
          <path d="M38 45 L38 85 L42 85 L42 45 Z" fill="#6c584c" />
          {/* Pooh Bear outline */}
          <circle cx="34" cy="78" r="5" fill="#e09f3e" />
          <circle cx="34" cy="85" r="7" fill="#c1121f" />
          <circle cx="32" cy="74" r="1.5" fill="#e09f3e" />
          <circle cx="36" cy="74" r="1.5" fill="#e09f3e" />
          {/* Piglet */}
          <circle cx="48" cy="82" r="3" fill="#ffb4a2" />
          <rect x="46" y="85" width="4" height="6" rx="2" fill="#e5989b" />
          {/* Little flying honey bee */}
          <circle cx="55" cy="45" r="1.5" fill="#ffd166" />
        </svg>
      </div>

      {/* Text on right */}
      <div style={{ flex: 1 }}>
        <h4
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: '18px',
            lineHeight: 1.25,
            fontWeight: 700,
            color: '#fff',
            marginBottom: '8px'
          }}
        >
          Nuevas y entrañables ediciones clásicas de Winnie-the-Pooh
        </h4>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: '#ffccd5', fontWeight: 600 }}>
          <span>Ver ediciones</span>
          <span>→</span>
        </div>
      </div>
    </div>
  );
}

// Celebrity Book Club Card for Row 2
export function CelebrityBookClubCard() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(135deg, #a7e3e7 0%, #76d0d7 50%, #58b8c0 100%)',
        borderRadius: '8px',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 4px 12px rgba(88,184,192,0.25)',
        cursor: 'pointer'
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <span
          style={{
            fontFamily: "'Playfair Display', italic, serif",
            fontStyle: 'italic',
            fontSize: '20px',
            color: '#a21caf',
            fontWeight: 700,
            display: 'block'
          }}
        >
          Club de Lectura
        </span>
        <h4
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '14px',
            fontWeight: 900,
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            color: '#0e7490',
            marginTop: '-2px'
          }}
        >
          SELECCIÓN RECOMENDADA
        </h4>
      </div>

      {/* Book Covers Showcase */}
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', justifyContent: 'center', margin: '8px 0' }}>
        <div style={{ width: '48px', height: '70px', background: '#3b82f6', borderRadius: '3px', boxShadow: '0 3px 6px rgba(0,0,0,0.2)', padding: '4px', color: '#fff', fontSize: '7px', fontWeight: 700, textAlign: 'center' }}>
          WILDFIRE
        </div>
        <div style={{ width: '54px', height: '78px', background: '#111827', borderRadius: '3px', boxShadow: '0 4px 8px rgba(0,0,0,0.3)', padding: '4px', color: '#f59e0b', fontSize: '8px', fontWeight: 800, textAlign: 'center' }}>
          DEEP NIGHT
        </div>
        <div style={{ width: '48px', height: '70px', background: '#14b8a6', borderRadius: '3px', boxShadow: '0 3px 6px rgba(0,0,0,0.2)', padding: '4px', color: '#fff', fontSize: '7px', fontWeight: 700, textAlign: 'center' }}>
          STAND BY ME
        </div>
      </div>

      <span style={{ fontSize: '11px', color: '#0f766e', fontWeight: 700 }}>Explora las selecciones recomendadas →</span>
    </div>
  );
}

// Usborne Card for Row 2
export function UsborneCard() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(135deg, #fef08a 0%, #fde047 50%, #86efac 100%)',
        borderRadius: '8px',
        padding: '16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 4px 12px rgba(253,224,71,0.3)',
        cursor: 'pointer'
      }}
    >
      {/* Text info */}
      <div style={{ flex: 1, zIndex: 2 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
          <span style={{ fontWeight: 900, fontSize: '18px', color: '#047857', letterSpacing: '-0.5px' }}>USBORNE</span>
        </div>
        <span style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '14px', color: '#065f46', fontWeight: 700, display: 'block' }}>
          Sé curioso.
        </span>
        <p style={{ fontSize: '12px', fontWeight: 700, color: '#064e3b', marginTop: '6px', lineHeight: 1.3, maxWidth: '140px' }}>
          Descubre libros irresistibles para niños
        </p>
      </div>

      {/* Tiger & Jungle illustration */}
      <div style={{ width: '85px', height: '110px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <svg viewBox="0 0 100 120" fill="none" style={{ width: '100%', height: '100%' }}>
          {/* Tropical leaves */}
          <path d="M10 80 Q30 40 60 50 Q40 70 10 80" fill="#10b981" />
          <path d="M80 70 Q60 30 90 20 Q95 50 80 70" fill="#059669" />
          {/* Tiger head */}
          <circle cx="50" cy="70" r="24" fill="#f97316" />
          {/* Tiger ears */}
          <circle cx="34" cy="52" r="7" fill="#ea580c" />
          <circle cx="66" cy="52" r="7" fill="#ea580c" />
          <circle cx="34" cy="52" r="4" fill="#ffedd5" />
          <circle cx="66" cy="52" r="4" fill="#ffedd5" />
          {/* Tiger stripes */}
          <path d="M50 48 L50 56" stroke="#1c1917" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M42 50 L46 56" stroke="#1c1917" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M58 50 L54 56" stroke="#1c1917" strokeWidth="2.5" strokeLinecap="round" />
          {/* Tiger eyes */}
          <circle cx="42" cy="68" r="3" fill="#1c1917" />
          <circle cx="58" cy="68" r="3" fill="#1c1917" />
          {/* Snout */}
          <ellipse cx="50" cy="78" rx="10" ry="7" fill="#ffedd5" />
          <polygon points="50,75 47,72 53,72" fill="#ea580c" />
        </svg>
      </div>
    </div>
  );
}
