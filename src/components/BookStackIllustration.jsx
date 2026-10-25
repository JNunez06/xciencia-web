import React from 'react';

export default function BookStackIllustration({ className = '' }) {
  return (
    <div className={`book-stack-illustration ${className}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg
        viewBox="0 0 320 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', maxWidth: '280px', height: 'auto' }}
      >
        {/* Glasses on Top */}
        <g stroke="#1e3a8a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* Left Lens */}
          <circle cx="170" cy="55" r="22" fill="rgba(255, 255, 255, 0.7)" />
          {/* Right Lens */}
          <circle cx="225" cy="62" r="22" fill="rgba(255, 255, 255, 0.7)" />
          {/* Bridge */}
          <path d="M192 57 Q202 52 203 58" />
          {/* Left Arm / Temple */}
          <path d="M148 53 L115 42 Q105 40 102 50" />
          {/* Right Arm */}
          <path d="M247 62 L280 60 Q288 62 288 72" />
        </g>

        {/* Top Book */}
        <g stroke="#1e3a8a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Top cover */}
          <polygon points="120,80 260,70 290,105 150,118" fill="#ffffff" />
          {/* Spine */}
          <polygon points="120,80 115,95 145,133 150,118" fill="#f8fafc" />
          {/* Pages block */}
          <polygon points="150,118 145,133 285,120 290,105" fill="#f1f5f9" />
          {/* Page lines */}
          <line x1="147" y1="125" x2="287" y2="112" stroke="#94a3b8" strokeWidth="1" />
          <line x1="146" y1="129" x2="286" y2="116" stroke="#94a3b8" strokeWidth="1" />
        </g>

        {/* Middle Book (angled) */}
        <g stroke="#1e3a8a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="90,120 240,110 270,145 120,158" fill="#ffffff" />
          <polygon points="90,120 85,138 115,176 120,158" fill="#e2e8f0" />
          <polygon points="120,158 115,176 265,163 270,145" fill="#f8fafc" />
          {/* Page lines */}
          <line x1="117" y1="167" x2="267" y2="154" stroke="#94a3b8" strokeWidth="1" />
          <line x1="116" y1="171" x2="266" y2="158" stroke="#94a3b8" strokeWidth="1" />
          {/* Bookmark ribbon hanging */}
          <path d="M220,135 Q225,175 230,195 L235,188 L240,197 Q235,175 230,135" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="1.5" />
        </g>

        {/* Bottom Large Hardcover Book */}
        <g stroke="#1e3a8a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="70,165 230,155 265,195 105,208" fill="#ffffff" />
          <polygon points="70,165 65,185 100,228 105,208" fill="#f1f5f9" />
          <polygon points="105,208 100,228 260,215 265,195" fill="#e2e8f0" />
          {/* Page lines */}
          <line x1="102" y1="217" x2="262" y2="204" stroke="#94a3b8" strokeWidth="1" />
          <line x1="101" y1="222" x2="261" y2="209" stroke="#94a3b8" strokeWidth="1" />
        </g>
      </svg>
    </div>
  );
}
