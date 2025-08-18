"use client";

import Button from "@/app/components/ui/Button";
import Icon from "@/app/components/ui/Icon";
import Input from "@/app/components/ui/Input";
import LogoButton from "@/app/components/ui/LogoButton";
import Link from "next/link";
import { FormEvent, useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log({ email, password });
  }

  return (
    <div className="w-full flex flex-col items-center gap-4">
      <LogoButton mode="light" />
      <div className="flex flex-col gap-2 items-center bg-indigo-50 p-8 rounded divide-y-2 divide-indigo-500 w-1/4">
        <div className="pb-2">
          <p className="text-xl font-bold text-indigo-500">Entrar</p>
        </div>
        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
          <Input
            label="Email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            autocomplete="email"
          />
          <Input
            label="Senha"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            autocomplete="password"
          />
          <Button customClassName="bg-gradient-to-r from-indigo-600 to-indigo-400 h-10 rounded text-indigo-50 flex items-center justify-center gap-2 !text-base group">
            <span>Continuar</span>
            <div className="flex items-center justify-center group-hover:translate-x-2 transition">
              <Icon name="arrow_forward" />
            </div>
          </Button>
          <Link
            href="/forgot-password"
            className="text-center text-indigo-500 font-semibold hover:brightness-110 active:brightness-90 transition"
          >
            Esqueci minha senha
          </Link>
        </form>
      </div>
    </div>
  );
}
