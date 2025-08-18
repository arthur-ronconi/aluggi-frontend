"use client";

import Button from "@/app/components/ui/Button";
import Input from "@/app/components/ui/Input";
import { handleConfirmSignUp } from "@/app/lib/cognitoActions";
import { useActionState } from "react";

export default function VerificationCode() {
  const [state, dispatch, isPending] = useActionState(
    handleConfirmSignUp,
    undefined
  );
  return (
    <form action={dispatch} className="flex flex-col gap-4 w-full">
      <Input label="Email" name="email" type="email" />
      <Input label="Código" name="code" />
      <Button>Enviar</Button>
    </form>
  );
}
