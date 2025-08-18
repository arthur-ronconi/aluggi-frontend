import LogoButton from "./ui/LogoButton";

export default function Footer() {
  return (
    <footer className="text-indigo-500 py-8 border-t border-gray-300">
      <div className="container mx-auto flex items-end justify-between">
        <div className="flex flex-col gap-2">
          <LogoButton />
          <p>© 2024 Aluggi. Todos os direitos reservados.</p>
        </div>
        <ul className="flex items-center gap-4">
          <li>
            <a href="#">Termos de uso</a>
          </li>
          <li>
            <a href="#">Política de Privacidade</a>
          </li>
          <li>
            <a href="#">Cookies</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
