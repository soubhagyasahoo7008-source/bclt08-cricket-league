import React, { useState } from 'react';
import { CrestType } from '../types/league';

interface TeamCrestProps {
  crest: CrestType;
  color: string;
  size?: number;
  logoUrl?: string;
  logoBg?: 'dark' | 'light';
  alt?: string;
  className?: string;
}

export const TeamCrest: React.FC<TeamCrestProps> = ({
  crest,
  color,
  size = 44,
  logoUrl,
  logoBg = 'dark',
  alt = 'Team logo',
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (logoUrl && !imgFailed) {
    const isLight = logoBg === 'light';
    return (
      <div
        className={`shrink-0 rounded-xl overflow-hidden flex items-center justify-center border ${
          isLight ? 'bg-white p-0.5' : 'bg-[#090D09]'
        } ${className}`}
        style={{
          width: size,
          height: size,
          borderColor: `${color}55`,
        }}
      >
        <img
          src={logoUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`w-full h-full ${isLight ? 'object-contain' : 'object-cover object-center'}`}
        />
      </div>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      {/* Shield base */}
      <path
        d="M32 4L54 12V30C54 44.5 44.2 54.4 32 59C19.8 54.4 10 44.5 10 30V12L32 4Z"
        fill="#0D120D"
        stroke={color}
        strokeWidth="2.4"
      />
      <path
        d="M32 9L49 15.2V29.6C49 41.2 41.4 49.4 32 53.5C22.6 49.4 15 41.2 15 29.6V15.2L32 9Z"
        fill={color}
        fillOpacity="0.14"
      />

      {/* Inner Emblem */}
      {crest === 'lion' && (
        <g>
          <path
            d="M21 23L25 18L32 22L39 18L43 23L41 34L32 43L23 34L21 23Z"
            fill={color}
            fillOpacity="0.25"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M26 28L29 30M38 28L35 30M32 31V36M28 38L32 40L36 38"
            stroke={color}
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {crest === 'bull' && (
        <g>
          <path
            d="M19 21C19 26 22 28 26 27L32 25L38 27C42 28 45 26 45 21"
            stroke={color}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M24 27L26 39L32 43L38 39L40 27"
            fill={color}
            fillOpacity="0.24"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="29" cy="36" r="1.4" fill={color} />
          <circle cx="35" cy="36" r="1.4" fill={color} />
        </g>
      )}

      {crest === 'flame' && (
        <g>
          <circle cx="32" cy="34" r="9.5" fill={color} fillOpacity="0.28" stroke={color} strokeWidth="2.2" />
          <path
            d="M25.5 29C29.5 31 32 35 33.5 42"
            stroke="#F3F6F1"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M32 15C35 20 40 22 39 27C37 25 35 24 33 24C34 20 32 18 32 15Z"
            fill={color}
          />
          <path d="M21 26L25 22L27 26" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {crest === 'tiger' && (
        <g>
          <path
            d="M21 23L27 20L32 23L37 20L43 23L42 35L32 43L22 35L21 23Z"
            fill={color}
            fillOpacity="0.22"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M24 27L28 29M40 27L36 29M25 33L29 34M39 33L35 34M32 23V30"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M29 37L32 39L35 37" stroke="#F3F6F1" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}

      {crest === 'hawk' && (
        <g>
          <path
            d="M18 24L27 22L32 29L37 22L46 24L40 31L43 37L32 43L21 37L24 31L18 24Z"
            fill={color}
            fillOpacity="0.26"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M32 29L32 41" stroke="#F3F6F1" strokeWidth="1.7" strokeLinecap="round" />
        </g>
      )}

      {crest === 'crown' && (
        <g>
          <path
            d="M20 38L18 24L26 29L32 19L38 29L46 24L44 38H20Z"
            fill={color}
            fillOpacity="0.28"
            stroke={color}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <line x1="21" y1="42" x2="43" y2="42" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
};
