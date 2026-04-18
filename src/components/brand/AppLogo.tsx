import { Link } from "react-router-dom";

type Props = {
  to?: string;
  className?: string;
  /** Show tagline under logo image */
  showTagline?: boolean;
};

export function AppLogo({ to = "/", className = "", showTagline = false }: Props) {
  const inner = (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <img
        src="/logo.png"
        alt=""
        width={160}
        height={48}
        className="h-10 w-auto object-contain sm:h-11"
        decoding="async"
      />
      {showTagline ? (
        <span className="hidden text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500 sm:inline dark:text-zinc-400">
          Find your dream job
        </span>
      ) : null}
    </span>
  );

  if (to) {
    return (
      <Link to={to} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jp-blue/40 rounded-lg">
        {inner}
      </Link>
    );
  }

  return inner;
}
