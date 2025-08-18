import { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="flex items-center justify-center h-full bg-gradient-to-br from-indigo-300 to-indigo-700 absolute inset-0">
      {children}
    </div>
  );
}
