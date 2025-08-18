"use client";

import Button from "@/app/components/ui/Button";
import Icon from "@/app/components/ui/Icon";
import Input from "@/app/components/ui/Input";
import Link from "next/link";
import { useActionState } from "react";
import { handleSignUp } from "@/app/lib/cognitoActions";

export default function RegisterForm() {
  const [state, formAction, isPending] = useActionState(
    handleSignUp,
    undefined
  );

  return (
    <form action={formAction} className="w-full flex flex-col gap-4">
      <Input label="Nome completo" name="name" autocomplete="name" />
      <Input label="Email" name="email" type="email" autocomplete="email" />
      <Input
        label="Senha"
        name="password"
        type="password"
        autocomplete="new_password"
      />
      <Input
        label="Confirmar senha"
        name="confirm-password"
        type="password"
        autocomplete="confirm_password"
      />
      <Button
        disabled={isPending}
        className="bg-gradient-to-r from-indigo-600 to-indigo-400 h-10 rounded text-indigo-50 flex items-center justify-center gap-2 !text-base group"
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
    </form>
  );
}
