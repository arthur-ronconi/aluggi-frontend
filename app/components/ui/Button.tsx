import clsx from "clsx";
import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export default function Button({ children, className, ...rest }: ButtonProps) {
  return (
    <button {...rest} className={clsx("py-2 px-4", className)}>
      {children}
    </button>
  );
}
