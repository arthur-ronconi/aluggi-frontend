"use client";

import Button from "@/app/components/ui/Button";
import Icon from "@/app/components/ui/Icon";
import Input from "@/app/components/ui/Input";
import { handleSignIn } from "@/app/lib/cognitoActions";
import Link from "next/link";
import { FormEvent, useActionState, useState } from "react";

export default function LoginForm() {
  const [state, dispatch, isPending] = useActionState(handleSignIn, undefined);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return (
    <form action={dispatch} className="w-full flex flex-col gap-4">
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
        className="bg-gradient-to-r from-indigo-600 to-indigo-400 h-10 rounded text-indigo-50 flex items-center justify-center gap-2 !text-base group"
      >
        <span>Continuar</span>
        <div className="flex items-center justify-center group-hover:translate-x-2 transition">
          <Icon name="arrow_forward" />
        </div>
      </Button>
      <div className="flex flex-col gap-2 text-sm font-medium">
        <Link
          href="/forgot-password"
          className="text-center text-indigo-500 hover:brightness-110 active:brightness-90 transition"
        >
          Esqueci minha senha
        </Link>
        <Link
          href="/register"
          className="text-center text-indigo-500 hover:brightness-110 active:brightness-90 transition"
        >
          Ainda não tenho uma conta? Cadastre-se
        </Link>
      </div>
    </form>
  );
}
