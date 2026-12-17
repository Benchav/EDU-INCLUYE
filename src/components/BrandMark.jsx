import React from 'react';

export default function BrandMark({ size = 44, className = '', decorative = false }) {
  return (
    <svg
      className={`brand-mark ${className}`}
      width={size}
      height={size}
      viewBox="0 0 512 512"
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : 'EduIncluye'}
      aria-hidden={decorative ? 'true' : undefined}
    >
      <rect width="512" height="512" rx="118" fill="#1B1638" />
      <circle cx="242" cy="268" r="172" fill="#FF6A4D" />
      <g fill="#FBF6EE">
        <rect x="196" y="118" width="26" height="144" rx="13" />
        <rect x="232" y="96" width="26" height="166" rx="13" />
        <rect x="268" y="112" width="26" height="150" rx="13" />
        <rect x="304" y="146" width="26" height="116" rx="13" transform="rotate(14 317 204)" />
        <rect x="146" y="176" width="26" height="112" rx="13" transform="rotate(-18 159 232)" />
        <path d="M204 238h108c26 0 44 18 44 42v22c0 46-36 84-84 84h-28c-48 0-84-38-84-84v-20c0-24 18-44 44-44z" />
        <rect x="296" y="266" width="28" height="104" rx="14" transform="rotate(-44 310 318)" />
      </g>
      <g fill="none" stroke="#F4B942" strokeWidth="16" strokeLinecap="round">
        <path d="M404 190a88 88 0 0 1 0 132" />
        <path d="M438 160a132 132 0 0 1 0 192" />
      </g>
      <circle cx="112" cy="126" r="18" fill="#0FA3A3" />
    </svg>
  );
}
