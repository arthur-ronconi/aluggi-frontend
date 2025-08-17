import Link from "next/link";
import Icon from "./ui/Icon";
import Button, { baseButtonStyles } from "./ui/Button";

export default function Navbar() {
  return (
    <header className="flex w-full text-indigo-500 h-16 border-b border-gray-300 drop-shadow-sm bg-indigo-50">
      <div className="container mx-auto flex items-center justify-between">
        <Link href="/" className="font-bold text-2xl flex items-center gap-2">
          <Icon name="apartment" />
          <span className="bg-clip-text bg-gradient-to-r from-indigo-600 to-indigo-400 text-transparent">
            Aluggi
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <Button type="secondary">
            <Link href="/auth/login">Entrar</Link>
          </Button>
          <Button
            customClassName={`${baseButtonStyles} rounded bg-gradient-to-r from-indigo-600 to-indigo-400 text-indigo-50 `}
          >
            <Link href="/auth/register">Começar grátis</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
