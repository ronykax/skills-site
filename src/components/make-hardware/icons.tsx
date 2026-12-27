import type { SVGProps } from "react";

export function ArrowIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg aria-hidden="true" {...props} fill="currentColor" viewBox="0 0 16 16">
      <path d="M8.5 2.2v3.3H2v5h6.5v3.3L15 8z" />
    </svg>
  );
}

export function PlusIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg aria-hidden="true" {...props} fill="currentColor" viewBox="0 0 16 16">
      <path d="M6.25 1.5h3.5v4.75h4.75v3.5H9.75v4.75h-3.5V9.75H1.5v-3.5h4.75z" />
    </svg>
  );
}
