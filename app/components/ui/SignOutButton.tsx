"use client";

import { handleSignOut } from "@/app/lib/cognitoActions";
import Button from "./Button";

export default function SignOutButton() {
  return <Button onClick={handleSignOut}>Sair</Button>;
}
