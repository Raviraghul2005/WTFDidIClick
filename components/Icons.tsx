import type { SVGProps } from "react";

export function BrandMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" {...props}>
      <rect
        x="1.5"
        y="1.5"
        width="25"
        height="25"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M9 8.5L19.5 13L14.3 14.8L12.5 20L9 8.5Z"
        fill="#D8FF3E"
        stroke="#09090B"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function UsersIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="8" cy="7" r="2.75" />
      <path d="M3 16c0-2.5 2.2-4.25 5-4.25s5 1.75 5 4.25" />
      <path d="M13.5 4.75a2.5 2.5 0 0 1 0 4.5" />
      <path d="M14.75 11.9c1.55.45 2.75 1.8 2.75 3.6" />
    </svg>
  );
}

export function CopyIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="7" y="7" width="9" height="9" rx="1.5" />
      <path d="M4 13V5.5A1.5 1.5 0 0 1 5.5 4H13" />
    </svg>
  );
}

export function CheckIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M4.5 10.5l3.5 3.5 7.5-8" />
    </svg>
  );
}

export function XLogoIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M11.67 8.77L17.4 2h-1.36l-4.98 5.88L7.09 2H2.5l6.01 8.91L2.5 18h1.36l5.26-6.21L13.31 18H17.9l-6.23-9.23zm-1.86 2.2l-.61-.89L4.35 3.04h2.09l3.91 5.69.61.89 5.09 7.41h-2.09l-4.15-6.06z" />
    </svg>
  );
}
