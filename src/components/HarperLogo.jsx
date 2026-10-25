import React from 'react';

export default function HarperLogo({ size = 'medium', className = '' }) {
  const isLarge = size === 'large';
  const isSmall = size === 'small';

  const iconHeight = isLarge ? 42 : isSmall ? 24 : 32;

  return (
    <div className={`harper-logo ${size} ${className}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', userSelect: 'none' }}>
      <svg
        height={iconHeight}
        viewBox="0 0 60 70"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0 }}
      >
        {/* Red Flame */}
        <path
          d="M26 6C24 16 14 26 14 42C14 56 24 64 34 64C28 60 25 52 25 44C25 32 32 20 26 6Z"
          fill="#D92D27"
        />
        {/* Blue Flame */}
        <path
          d="M34 16C36 24 45 32 45 44C45 56 36 64 26 64C32 60 36 53 36 45C36 34 30 24 34 16Z"
          fill="#3B82F6"
        />
        {/* Water Ripple Base */}
        <path
          d="M10 66C20 64 40 64 50 66"
          stroke="#3B82F6"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
        <span
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontWeight: 700,
            fontSize: isLarge ? '26px' : isSmall ? '16px' : '20px',
            letterSpacing: '-0.3px',
            color: '#111827',
          }}
        >
          Mi Marca
          <span
            style={{
              fontWeight: 400,
              fontStyle: 'italic',
              fontSize: isLarge ? '22px' : isSmall ? '13px' : '17px',
              fontFamily: "'Playfair Display', serif",
              marginLeft: '4px',
              color: '#374151'
            }}
          >
            Editorial
          </span>
        </span>
      </div>
    </div>
  );
}
