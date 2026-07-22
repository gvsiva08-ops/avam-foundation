import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary";
}

function Button({
  children,
  variant = "primary",
}: ButtonProps) {
  const base =
    "rounded-xl px-8 py-4 font-semibold transition duration-300";

  const styles = {
    primary:
      "bg-blue-700 text-white hover:bg-blue-800 shadow-lg hover:shadow-xl",

    secondary:
      "border border-blue-700 text-blue-700 hover:bg-blue-50",
  };

  return (
    <button className={`${base} ${styles[variant]}`}>
      {children}
    </button>
  );
}

export default Button;