export function ShaderMarkIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 154 86"
      role="img"
      aria-label="Shader mark"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M21 9h78c26 0 47 15 54 34-8 20-29 34-54 34H21C10 77 1 62 1 43S10 9 21 9Z" fill="currentColor" />
      <path d="M0 19h118M0 29h135M0 39h149M0 49h142M0 59h126M0 69h96" stroke="var(--shader-blue)" strokeWidth="8" />
    </svg>
  );
}
