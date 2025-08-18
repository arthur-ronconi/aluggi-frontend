import Link from "next/link";
import Icon from "./Icon";

export default function LogoButton() {
  return (
    <Link
      href="/"
      className="font-bold text-2xl flex items-center gap-2 text-indigo-500"
    >
      <Icon name="apartment" />
      <span className="bg-clip-text bg-gradient-to-r from-indigo-600 to-indigo-400 text-transparent">
        Aluggi
      </span>
    </Link>
  );
}
