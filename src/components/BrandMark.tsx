interface BrandMarkProps {
  className?: string;
  interactive?: boolean;
}

export default function BrandMark({
  className = "w-5 h-5",
  interactive = true,
}: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M11.5 6.5 H28.5 L25.8 11 H8.8 Z"
        fill="currentColor"
        className={
          interactive
            ? "transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[1.4px]"
            : undefined
        }
      />
      <path
        d="M8.8 13.75 H23.5 L20.8 18.25 H6.1 Z"
        fill="currentColor"
        fillOpacity="0.74"
      />
      <path
        d="M6.1 21 H25.5 L22.8 25.5 H3.4 Z"
        fill="currentColor"
        fillOpacity="0.52"
        className={
          interactive
            ? "transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-[1.4px]"
            : undefined
        }
      />
    </svg>
  );
}
