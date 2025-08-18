import Link from "next/link";
import Icon from "./Icon";

interface LogoButtonProps {
  mode?: "light" | "dark";
}

export default function LogoButton({ mode = "dark" }: LogoButtonProps) {
  return mode === "dark" ? (
    <Link
      href="/"
      className="font-bold text-2xl flex items-center gap-2 text-indigo-500"
    >
      <Icon name="apartment" />
      <span className="bg-clip-text bg-gradient-to-r from-indigo-600 to-indigo-400 text-transparent">
        Aluggi
      </span>
    </Link>
  ) : (
    <Link
      href="/"
      className="font-bold text-2xl flex items-center gap-2 text-indigo-50"
    >
      <Icon name="apartment" />
      <span className="text-indigo-50">Aluggi</span>
    </Link>
  );
}
