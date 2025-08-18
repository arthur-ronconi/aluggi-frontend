"use client";

import Button from "@/app/components/ui/Button";
import Icon from "@/app/components/ui/Icon";
import Input from "@/app/components/ui/Input";
import PasswordRequirements from "@/app/(auth)/register/PasswordRequirements";
import Link from "next/link";
import { FormEvent, useState } from "react";

export default function RegisterForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmedPassword, setConfirmedPassword] = useState("");
  const [passwordIsValid, setPasswordIsValid] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log({ email, password, confirmedPassword });
  }
  return (
    <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
      <Input
        label="Email"
        name="new-email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        type="email"
        autocomplete="otp"
      />
      <Input
        label="Senha"
        name="new-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        type="password"
        autocomplete="otp"
      />
      <Input
        label="Confirmar senha"
        name="confirm-new-password"
        value={confirmedPassword}
        onChange={(e) => setConfirmedPassword(e.target.value)}
        type="password"
        autocomplete="otp"
      />
      <PasswordRequirements
        password={password}
        confirmedPassword={confirmedPassword}
        onChange={(value) => setPasswordIsValid(value)}
      />
      <Button
        disabled={!passwordIsValid}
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
    </form>
  );
}
