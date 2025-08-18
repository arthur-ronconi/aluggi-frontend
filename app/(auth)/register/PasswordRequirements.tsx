"use client";

import { useCallback, useEffect, useMemo } from "react";

interface PasswordRequirementsProps {
  password: string;
  confirmedPassword: string;
  onChange: (value: boolean) => void;
}

const lowercaseRegex = /[a-z]/;
const uppercaseRegex = /[A-Z]/;
const symbolRegex = /[^a-zA-Z0-9]/;

export default function PasswordRequirements({
  password,
  confirmedPassword,
  onChange,
}: PasswordRequirementsProps) {
  const atLeast8 = useMemo(() => {
    return password.length >= 8;
  }, [password]);

  const hasLowercase = useMemo(() => {
    return lowercaseRegex.test(password);
  }, [password]);

  const hasUppercase = useMemo(() => {
    return uppercaseRegex.test(password);
  }, [password]);

  const hasSymbol = useMemo(() => {
    return symbolRegex.test(password);
  }, [password]);

  const passwordsMatch = useMemo(() => {
    return password.length && confirmedPassword.length
      ? password === confirmedPassword
      : false;
  }, [password, confirmedPassword]);

  const passwordIsValid = useMemo(() => {
    return [
      atLeast8,
      hasLowercase,
      hasUppercase,
      hasSymbol,
      passwordsMatch,
    ].every((item) => item === true);
  }, [atLeast8, hasLowercase, hasUppercase, hasSymbol, passwordsMatch]);

  useEffect(() => {
    onChange(passwordIsValid);
  }, [passwordIsValid]);

  return (
    <ul className="border-2 border-indigo-500 rounded p-4">
      <li className="flex items-center gap-2">
        <span
          className={`h-2 w-2 rounded-full ${
            atLeast8 ? "bg-green-500" : "bg-red-500"
          }`}
        ></span>
        <span>Pelo menos 8 caracteres</span>
      </li>
      <li className="flex items-center gap-2">
        <span
          className={`h-2 w-2 rounded-full ${
            hasLowercase ? "bg-green-500" : "bg-red-500"
          }`}
        ></span>
        <span>Pelo menos 1 letra minúscula</span>
      </li>
      <li className="flex items-center gap-2">
        <span
          className={`h-2 w-2 rounded-full ${
            hasUppercase ? "bg-green-500" : "bg-red-500"
          }`}
        ></span>
        <span>Pelo menos 1 letra maiúscula</span>
      </li>
      <li className="flex items-center gap-2">
        <span
          className={`h-2 w-2 rounded-full ${
            hasSymbol ? "bg-green-500" : "bg-red-500"
          }`}
        ></span>
        <span>Pelo menos 1 símbolo</span>
      </li>
      <li className="flex items-center gap-2">
        <span
          className={`h-2 w-2 rounded-full ${
            passwordsMatch ? "bg-green-500" : "bg-red-500"
          }`}
        ></span>
        <span>Senhas devem ser iguais</span>
      </li>
    </ul>
  );
}
