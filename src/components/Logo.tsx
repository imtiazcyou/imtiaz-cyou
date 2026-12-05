import { Link } from "react-router-dom";

export function Logo() {
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label="IMTIAZ home">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-brand font-display text-lg font-extrabold text-primary-foreground shadow-glow">
        I
      </span>
      <span className="leading-none">
        <span className="block font-display text-lg font-bold tracking-[0.18em]">IMTIAZ</span>
        <span className="block text-[10px] font-medium tracking-[0.25em] text-muted-foreground">
          IMTIAZ.CYOU
        </span>
      </span>
    </Link>
  );
}
