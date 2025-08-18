"use client";

import Button from "@/app/components/ui/Button";
import Icon from "@/app/components/ui/Icon";
import Input from "@/app/components/ui/Input";
import Link from "next/link";
import { FormEvent, useState } from "react";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log({ email, password });
  }
  return (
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
      <Button
        disabled={!email || !password}
        customClassName="bg-gradient-to-r from-indigo-600 to-indigo-400 h-10 rounded text-indigo-50 flex items-center justify-center gap-2 !text-base group"
      >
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
      <Link
        href="/register"
        className="text-center text-indigo-500 font-semibold hover:brightness-110 active:brightness-90 transition"
      >
        Ainda não tenho uma conta
      </Link>
    </form>
  );
}
