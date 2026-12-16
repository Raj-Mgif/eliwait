import Link from "next/link";

const variants = {
  primary: "bg-signal text-white hover:bg-ember",
  secondary: "border-2 border-ink text-ink hover:bg-ink hover:text-white",
  dark: "bg-ink text-white hover:bg-graphite",
};

type ButtonProps = {
  href: string;
  variant?: keyof typeof variants;
  external?: boolean;
  className?: string;
  onClick?: () => void;
  tabIndex?: number;
  children: React.ReactNode;
};

// 19 px bold: white on Signal Orange only passes WCAG AA as large text (18.66 px bold and up).
const base =
  "inline-flex min-h-12 items-center justify-center rounded-full px-6 py-2 text-center text-[19px] leading-tight font-bold transition-colors sm:whitespace-nowrap";

// Shared with the form's submit <button>, which can't be a link.
export const buttonClass = (variant: keyof typeof variants = "primary") => `${base} ${variants[variant]}`;

export function Button({ href, variant = "primary", external, className = "", onClick, tabIndex, children }: ButtonProps) {
  const classes = `${buttonClass(variant)} ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} onClick={onClick} tabIndex={tabIndex}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} onClick={onClick} tabIndex={tabIndex}>
      {children}
    </Link>
  );
}
