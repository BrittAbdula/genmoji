import type { SVGProps } from 'react';

/**
 * Two heads pressed together, sharing one laugh. The heads bob in turns when an
 * ancestor with the `group` class is hovered (see globals.css).
 * Same drawing as public/logo.svg.
 */
export function LogoMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" aria-hidden="true" {...props}>
      <g className="logo-right">
        <path d="M45.5 5C55.5 5 62 13 62 25.5 62 46 51 59 33 59L31 45V24C31 12.5 36.5 5 45.5 5Z" fill="#1F5FE0" />
        <path d="M40.5 24.5q6-7 12 0" fill="none" stroke="#fff" strokeWidth="4.2" strokeLinecap="round" />
      </g>
      <g className="logo-left">
        <path d="M17.5 13C27 13 33 19.5 33 29V59C14 59 2 47.5 2 30.5 2 20 8 13 17.5 13Z" fill="#FFD43B" />
        <circle cx="17" cy="28.5" r="4.2" fill="#17181C" />
      </g>
      <path
        d="M14.5 38.5H49.5C48.5 47.5 41.5 53 32 53S15.5 47.5 14.5 38.5Z"
        fill="#17181C"
        stroke="#17181C"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M22.5 49.8C25 46.3 28.5 45 32 45s7 1.3 9.5 4.8C39 51.9 35.8 53 32 53s-7-1.1-9.5-3.2Z" fill="#FF7F6B" />
    </svg>
  );
}
