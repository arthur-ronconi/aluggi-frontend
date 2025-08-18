import Link from "next/link";
import Button from "./ui/Button";
import LogoButton from "./ui/LogoButton";
import SignOutButton from "./ui/SignOutButton";

export default function Header() {
  return (
    <header className="flex w-full text-indigo-500 h-16 border-b border-gray-300 drop-shadow-sm bg-indigo-50">
      <div className="container mx-auto flex items-center justify-between">
        <LogoButton />
        <div className="flex items-center gap-2">
          <Button>
            <Link href="/login">Entrar</Link>
          </Button>
          <Button
            className={` rounded bg-gradient-to-r from-indigo-600 to-indigo-400 text-indigo-50 `}
          >
            <Link href="/register">Começar grátis</Link>
          </Button>
          <SignOutButton />
        </div>
      </div>
    </header>
  );
}
