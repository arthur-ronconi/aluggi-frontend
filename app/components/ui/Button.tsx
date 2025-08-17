import { HTMLAttributes, ReactElement, ReactNode, useMemo } from "react";

interface ButtonProps {
  children: ReactNode;
  type?: "primary" | "secondary" | "ghost";
  customClassName?: HTMLAttributes<HTMLButtonElement>["className"];
  disabled?: boolean;
}

export const baseButtonStyles = "py-2 px-4";

const styles = {
  primary: `${baseButtonStyles} bg-indigo-500 text-indigo-50 rounded disabled:bg-gray-500`,
  secondary: `${baseButtonStyles}`,
  ghost: `${baseButtonStyles} ring-2 rounded ring-inset`,
};

export default function Button({
  children,
  type = "primary",
  disabled = false,
  customClassName,
}: ButtonProps) {
  return (
    <button
      className={customClassName ? customClassName : styles[type]}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
