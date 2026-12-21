import { useId } from "react";

export function BrandLogo({ className = "h-7 w-7" }: { className?: string }) {
  const gradId = useId();

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="10"
          y1="10"
          x2="54"
          y2="54"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#C4B8FF" />
          <stop offset="48%" stopColor="#6D5EF8" />
          <stop offset="100%" stopColor="#3DE0C2" />
        </linearGradient>
      </defs>
      <path
        d="M32 10L54 50H41.5L32 32.5L22.5 50H10L32 10Z"
        fill={`url(#${gradId})`}
      />
      <path d="M32 39L38 50H26L32 39Z" fill="#3DE0C2" />
    </svg>
  );
}
