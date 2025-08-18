"use client";

import Button from "@/app/components/ui/Button";
import Icon from "@/app/components/ui/Icon";
import Input from "@/app/components/ui/Input";
import { handleSignUp } from "@/app/lib/cognitoActions";
import { useActionState, useState } from "react";

export default function ConfirmRegisterForm() {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");

  // Form
  const [errorMessage, dispatch] = useActionState(handleSignUp, undefined);

  return (
    <form action={dispatch} className="w-full flex flex-col gap-4">
      <Input label="Email" name="email" type="email" autocomplete="email" />
      <Input label="Código" name="code" autocomplete="otp" />
      <Button
        disabled={!email || !code}
        className="bg-gradient-to-r from-indigo-600 to-indigo-400 h-10 rounded text-indigo-50 flex items-center justify-center gap-2 !text-base group"
      >
        <span>Continuar</span>
        <div className="flex items-center justify-center group-hover:translate-x-2 transition">
          <Icon name="arrow_forward" />
        </div>
      </Button>
      <Button className="bg-gradient-to-r from-indigo-600 to-indigo-400 h-10 rounded text-indigo-50 flex items-center justify-center gap-2 !text-base group">
        <span>Reenviar código</span>
      </Button>
    </form>
  );
}
