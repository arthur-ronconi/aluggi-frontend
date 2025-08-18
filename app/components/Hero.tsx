import Image from "next/image";
import heroImg from "../assets/hero.jpg";
import Icon from "./ui/Icon";
import Button from "./ui/Button";
import Link from "next/link";

export default function Hero() {
  return (
    <div className="h-[600px] w-full relative">
      <Image
        src={heroImg}
        alt="Foto de um prédio residencial"
        placeholder="blur"
        quality={100}
        fill
        sizes="100vw"
        style={{ objectFit: "cover" }}
      />
      <span className="absolute top-0 left-0 w-[80%] h-full bg-gradient-to-r from-indigo-50 to-transparent"></span>
      <div className="relative container mx-auto h-full flex flex-col justify-center gap-8">
        <div className="flex items-center justify-center w-min rounded-full py-2 px-4 text-sm font-semibold gap-2 bg-indigo-500 text-indigo-100">
          <Icon name="trophy" />
          <p className="whitespace-nowrap">
            #1 Plataforma de Gestão de Imóveis
          </p>
        </div>
        <h1 className="font-bold text-6xl text-indigo-950">
          Gerencie seus
          <br />
          <span className="text-indigo-500">aluguéis com </span> <br />
          facilidade
        </h1>
        <p className="text-xl max-w-1/2">
          A plataforma completa para proprietários e inquilinos. Anuncie,
          administre contratos, receba pagamentos e muito mais em um só lugar.
        </p>
        <div>
          <Button customClassName=" px-8 py-4 bg-gradient-to-r from-indigo-600 to-indigo-400 text-indigo-50 rounded group">
            <Link
              href="/register"
              className="flex items-center justify-center gap-2"
            >
              <span className="text-lg">Começar grátis</span>
              <div className="flex items-center justify-center group-hover:translate-x-2 transition">
                <Icon name="arrow_forward" />
              </div>
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
