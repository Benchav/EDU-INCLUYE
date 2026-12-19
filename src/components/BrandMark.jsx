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
      <rect width="512" height="512" rx="112" fill="#1E2430" />
      <g fill="#F4EFE5">
        <rect x="196" y="126" width="28" height="150" rx="14" />
        <rect x="234" y="104" width="28" height="172" rx="14" />
        <rect x="272" y="120" width="28" height="156" rx="14" />
        <rect x="310" y="154" width="28" height="122" rx="14" transform="rotate(14 324 215)" />
        <rect x="142" y="186" width="28" height="118" rx="14" transform="rotate(-20 156 245)" />
        <path d="M202 246h112c27 0 46 19 46 44v22c0 48-38 88-88 88h-28c-50 0-88-40-88-88v-22c0-25 19-44 46-44z" />
        <rect x="302" y="278" width="30" height="108" rx="15" transform="rotate(-44 317 332)" />
      </g>
      <rect x="388" y="76" width="54" height="54" rx="10" fill="#B43B25" />
    </svg>
  );
}
