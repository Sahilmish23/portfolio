import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

type Variant = "primary" | "secondary" | "blue" | "ghost";

const BASE_STYLES =
  "group relative inline-flex min-h-[44px] items-center justify-center gap-2.5 px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.14em] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#C6A866]";

const VARIANT_STYLES: Record<Variant, string> = {
  primary:
    "border border-[#C6A866]/80 bg-[#C6A866]/14 text-[#F6E9CB] hover:border-[#DEC282] hover:bg-[#C6A866]/24",
  secondary:
    "border border-[#2A3749] bg-[#111A24] text-[#E6ECF3] hover:border-[#C6A866]/65 hover:text-[#F2F4F7]",
  blue:
    "border border-[#78BCE8]/55 bg-[#78BCE8]/10 text-[#CBE8FA] hover:border-[#78BCE8] hover:bg-[#78BCE8]/18",
  ghost:
    "border border-transparent text-[#AAB3C0] hover:border-[#243042] hover:bg-[#111A24] hover:text-[#F2F4F7]",
};

interface TacticalLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  children: ReactNode;
}

export function TacticalLink({
  variant = "primary",
  className = "",
  children,
  ...props
}: TacticalLinkProps) {
  return (
    <a
      className={`${BASE_STYLES} ${VARIANT_STYLES[variant]} ${className}`}
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-2 w-2 border-t border-l border-current opacity-80"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-2 w-2 border-r border-b border-current opacity-80"
      />
      {children}
    </a>
  );
}

interface TacticalButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  children: ReactNode;
}

export function TacticalButton({
  variant = "secondary",
  className = "",
  type = "button",
  children,
  ...props
}: TacticalButtonProps) {
  return (
    <button
      type={type}
      className={`${BASE_STYLES} ${VARIANT_STYLES[variant]} cursor-pointer ${className}`}
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-2 w-2 border-t border-l border-current opacity-80"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-2 w-2 border-r border-b border-current opacity-80"
      />
      {children}
    </button>
  );
}
