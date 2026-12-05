import type { SVGProps } from "react";

export function SlashIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg aria-hidden="true" {...props} fill="none" viewBox="0 0 16 16">
      <path
        d="M10.25 2.5 5.75 13.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function HeartIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg aria-hidden="true" {...props} fill="none" viewBox="0 0 16 16">
      <path
        d="M3.55,9.4c-0.1,-0.1 -0.17,-0.2 -0.22,-0.32c-0.99,-0.66 -1.64,-1.79 -1.64,-3.07c0,-2.04 1.66,-3.7 3.7,-3.7c1.02,0 1.95,0.41 2.62,1.08c0.67,-0.67 1.59,-1.08 2.62,-1.08c2.04,0 3.7,1.66 3.7,3.7c0,1.28 -0.65,2.41 -1.64,3.07c-0.05,0.12 -0.13,0.23 -0.22,0.32l-3.68,3.68c-0.43,0.43 -1.13,0.43 -1.56,0z"
        fill="currentColor"
      />
    </svg>
  );
}

export function StarIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg aria-hidden="true" {...props} fill="none" viewBox="0 0 16 16">
      <path
        d="M8.83,3.07l0.96,2.24c0.13,0.3 0.42,0.51 0.74,0.54l2.42,0.22c0.23,0 0.31,0.06 0.48,0.19c0.17,0.14 0.22,0.21 0.29,0.42c0.07,0.21 0.07,0.3 0.01,0.52c-0.06,0.21 -0.09,0.3 -0.27,0.44l-1.83,1.61c-0.25,0.22 -0.36,0.55 -0.28,0.87l0.54,2.37c0.07,0.22 0.04,0.31 -0.04,0.52c-0.08,0.21 -0.13,0.28 -0.31,0.41c-0.18,0.13 -0.27,0.16 -0.49,0.17c-0.22,0.01 -0.32,0.01 -0.5,-0.13l-2.09,-1.24c-0.28,-0.17 -0.64,-0.17 -0.92,0l-2.09,1.24c-0.18,0.13 -0.28,0.14 -0.5,0.13c-0.22,-0.01 -0.31,-0.04 -0.49,-0.17c-0.18,-0.13 -0.24,-0.2 -0.31,-0.41c-0.08,-0.21 -0.11,-0.3 -0.04,-0.52l0.54,-2.37c0.07,-0.32 -0.04,-0.66 -0.28,-0.87l-1.83,-1.61c-0.18,-0.13 -0.22,-0.23 -0.27,-0.44c-0.06,-0.21 -0.06,-0.3 0.01,-0.52c0.07,-0.21 0.12,-0.29 0.29,-0.42c0.17,-0.14 0.25,-0.19 0.48,-0.19l2.42,-0.22c0.33,-0.03 0.61,-0.24 0.74,-0.54l0.96,-2.24c0.07,-0.21 0.15,-0.27 0.33,-0.4c0.18,-0.12 0.27,-0.15 0.49,-0.15c0.23,0 0.31,0.03 0.49,0.15c0.18,0.12 0.26,0.18 0.33,0.4z"
        fill="currentColor"
      />
    </svg>
  );
}

export function CopyIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg aria-hidden="true" {...props} fill="none" viewBox="0 0 16 16">
      <path
        d="M2.75 8.75V4A1.25 1.25 0 0 1 4 2.75H8.75"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
      <rect
        height="7.5"
        rx="1.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        width="7.5"
        x="5.75"
        y="5.75"
      />
    </svg>
  );
}

export function QuestionIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg aria-hidden="true" {...props} fill="none" viewBox="0 0 16 16">
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M6.25 6.4a1.8 1.8 0 1 1 2.55 1.64c-.48.22-.8.66-.8 1.2v.16"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
      <circle cx="8" cy="11.4" fill="currentColor" r=".9" />
    </svg>
  );
}

export function SearchIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg aria-hidden="true" {...props} fill="none" viewBox="0 0 40 40">
      <path
        d="M8.5,17c0,-4.69 3.80,-8.5 8.5,-8.5c4.69,0 8.5,3.80 8.5,8.5c0,4.69 -3.80,8.5 -8.5,8.5c-4.69,0 -8.5,-3.80 -8.5,-8.5z"
        fill="currentColor"
        fillOpacity=".55"
        fillRule="evenodd"
      />
      <path
        d="M4.5,17c0,-6.90 5.59,-12.5 12.5,-12.5c6.90,0 12.5,5.59 12.5,12.5c0,2.38 -0.66,4.61 -1.82,6.50c0.15,0.10 0.30,0.22 0.44,0.36l7,7c1.17,1.17 1.17,3.07 0,4.24c-1.17,1.17 -3.07,1.17 -4.24,0l-7,-7c-0.13,-0.13 -0.26,-0.28 -0.36,-0.44c-1.89,1.15 -4.12,1.82 -6.50,1.82c-6.90,0 -12.5,-5.59 -12.5,-12.5zM17,8.5c-4.69,0 -8.5,3.80 -8.5,8.5c0,4.69 3.80,8.5 8.5,8.5c4.69,0 8.5,-3.80 8.5,-8.5c0,-4.69 -3.80,-8.5 -8.5,-8.5z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  );
}

export function SlidersIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg aria-hidden="true" {...props} fill="none" viewBox="0 0 40 40">
      <path
        d="M2.5,12c0,-1.38 1.11,-2.5 2.5,-2.5h1.13c-0.25,0.78 -0.38,1.62 -0.38,2.5c0,0.87 0.13,1.71 0.38,2.5h-1.13c-1.38,0 -2.5,-1.11 -2.5,-2.5zM21.86,9.5h13.13c1.38,0 2.5,1.11 2.5,2.5c0,1.38 -1.11,2.5 -2.5,2.5h-13.13c0.25,-0.78 0.38,-1.62 0.38,-2.5c0,-0.87 -0.13,-1.71 -0.38,-2.5zM2.5,28c0,-1.38 1.11,-2.5 2.5,-2.5h13.13c-0.25,0.78 -0.38,1.62 -0.38,2.5c0,0.87 0.13,1.71 0.38,2.5h-13.13c-1.38,0 -2.5,-1.11 -2.5,-2.5zM33.86,25.5h1.13c1.38,0 2.5,1.11 2.5,2.5c0,1.38 -1.11,2.5 -2.5,2.5h-1.13c0.25,-0.78 0.38,-1.62 0.38,-2.5c0,-0.87 -0.13,-1.71 -0.38,-2.5z"
        fill="currentColor"
        fillOpacity=".55"
        fillRule="evenodd"
      />
      <path
        d="M8,12c0,-3.31 2.68,-6 6,-6c3.31,0 6,2.68 6,6c0,3.31 -2.68,6 -6,6c-3.31,0 -6,-2.68 -6,-6zM20,28c0,-3.31 2.68,-6 6,-6c3.31,0 6,2.68 6,6c0,3.31 -2.68,6 -6,6c-3.31,0 -6,-2.68 -6,-6z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  );
}

export function PenNibIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg aria-hidden="true" {...props} fill="none" viewBox="0 0 40 40">
      <path
        d="M15,11c-1.38,0 -2.5,-1.11 -2.5,-2.5v-2c0,-1.38 1.11,-2.5 2.5,-2.5h10c1.38,0 2.5,1.11 2.5,2.5v2c0,1.38 -1.11,2.5 -2.5,2.5z"
        fill="currentColor"
        fillOpacity=".55"
        fillRule="evenodd"
      />
      <path
        d="M30.64,22.15l-9.03,12.18c-0.13,0.18 -0.29,0.33 -0.48,0.46v-9.01c1.09,-0.44 1.87,-1.52 1.87,-2.78c0,-1.65 -1.34,-3 -3,-3c-1.65,0 -3,1.34 -3,3c0,1.25 0.77,2.33 1.87,2.78v9.01c-0.18,-0.12 -0.34,-0.27 -0.48,-0.46l-9.03,-12.18c-0.51,-0.68 -0.52,-1.62 -0.03,-2.33l3.08,-4.45c0.37,-0.53 0.98,-0.86 1.64,-0.86h11.90c0.65,0 1.27,0.32 1.64,0.86l3.08,4.45c0.48,0.70 0.47,1.64 -0.03,2.33z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  );
}

export function DocumentIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg aria-hidden="true" {...props} fill="none" viewBox="0 0 40 40">
      <path
        d="M12.5,36c-3.03,0 -5.5,-2.46 -5.5,-5.5v-21c0,-3.03 2.46,-5.5 5.5,-5.5h15c3.03,0 5.5,2.46 5.5,5.5v21c0,3.03 -2.46,5.5 -5.5,5.5zM12.5,11c-1.10,0 -2,0.89 -2,2c0,1.10 0.89,2 2,2h15.5c1.10,0 2,-0.89 2,-2c0,-1.10 -0.89,-2 -2,-2zM12.5,18c-1.10,0 -2,0.89 -2,2c0,1.10 0.89,2 2,2h15.5c1.10,0 2,-0.89 2,-2c0,-1.10 -0.89,-2 -2,-2zM12.5,25c-1.10,0 -2,0.89 -2,2c0,1.10 0.89,2 2,2h9.5c1.10,0 2,-0.89 2,-2c0,-1.10 -0.89,-2 -2,-2z"
        fill="currentColor"
        fillOpacity=".55"
        fillRule="evenodd"
      />
      <path
        d="M10.5,13c0,-1.10 0.89,-2 2,-2h15.5c1.10,0 2,0.89 2,2c0,1.10 -0.89,2 -2,2h-15.5c-1.10,0 -2,-0.89 -2,-2zM10.5,20c0,-1.10 0.89,-2 2,-2h15.5c1.10,0 2,0.89 2,2c0,1.10 -0.89,2 -2,2h-15.5c-1.10,0 -2,-0.89 -2,-2zM10.5,27c0,-1.10 0.89,-2 2,-2h9.5c1.10,0 2,0.89 2,2c0,1.10 -0.89,2 -2,2h-9.5c-1.10,0 -2,-0.89 -2,-2z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  );
}

export function PlusIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg aria-hidden="true" {...props} fill="none" viewBox="0 0 16 16">
      <path
        d="M8 3.25V12.75M3.25 8H12.75"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function CloseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg aria-hidden="true" {...props} fill="none" viewBox="0 0 16 16">
      <path
        d="M4.25 4.25 11.75 11.75M11.75 4.25 4.25 11.75"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function CheckBadgeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg aria-hidden="true" {...props} fill="none" viewBox="0 0 16 16">
      <path
        d="M1,8c0,-3.86 3.13,-7 7,-7c3.86,0 7,3.13 7,7c0,3.86 -3.13,7 -7,7c-3.86,0 -7,-3.13 -7,-7zM5.53,7.56c-0.35,-0.35 -0.92,-0.35 -1.27,0c-0.35,0.35 -0.35,0.92 0,1.27l2.1,2.1c0.17,0.17 0.4,0.26 0.64,0.26c0.24,0 0.47,-0.1 0.64,-0.27l4.1,-4.3c0.34,-0.35 0.32,-0.92 -0.03,-1.27c-0.35,-0.34 -0.92,-0.32 -1.27,0.03l-3.46,3.63z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  );
}
