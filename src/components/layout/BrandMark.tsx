interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = "h-9 w-9" }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#0B4D3E" />
      <path
        d="M16 11h8M17.5 11v6.2l-5.2 9.4a2 2 0 0 0 1.75 2.97h11.9a2 2 0 0 0 1.75-2.97l-5.2-9.4V11"
        stroke="#FAF8F4"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.1 24.5h9.8"
        stroke="#D4A24C"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="19" cy="27.2" r="1.15" fill="#D4A24C" />
      <circle cx="22.3" cy="26.8" r="0.85" fill="#FAF8F4" />
    </svg>
  );
}
