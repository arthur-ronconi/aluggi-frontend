"use client";

import React, { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import Button from "./Button";

interface PinInputProps {
  length?: number;
  onChange?: (value: string) => void;
  autoFocus?: boolean;
}

const PinInput: React.FC<PinInputProps> = ({
  length = 6,
  onChange,
  autoFocus,
}) => {
  const [values, setValues] = useState<string[]>(() => Array(length).fill(""));
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  // Se o length mudar, zera valores e ajusta o array de refs
  useEffect(() => {
    setValues(Array(length).fill(""));
    inputsRef.current = inputsRef.current.slice(0, length);
  }, [length]);

  const setInputRef =
    (index: number) =>
    (el: HTMLInputElement | null): void => {
      inputsRef.current[index] = el;
    };

  const focusNext = (i: number) => inputsRef.current[i + 1]?.focus();
  const focusPrev = (i: number) => inputsRef.current[i - 1]?.focus();

  const handleChange = (val: string, i: number) => {
    if (!/^\d?$/.test(val)) return; // aceita só um dígito ou vazio

    const next = [...values];
    next[i] = val;
    setValues(next);
    onChange?.(next.join(""));

    if (val && i < length - 1) focusNext(i);
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    i: number
  ) => {
    if (e.key === "Backspace" && !values[i] && i > 0) {
      focusPrev(i);
    }
    if (e.key === "ArrowLeft" && i > 0) {
      e.preventDefault();
      focusPrev(i);
    }
    if (e.key === "ArrowRight" && i < length - 1) {
      e.preventDefault();
      focusNext(i);
    }
  };

  const handlePaste = (
    e: React.ClipboardEvent<HTMLInputElement>,
    i: number
  ) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text").replace(/\D/g, "");
    if (!text) return;

    const next = [...values];
    let idx = i;
    for (const ch of text.slice(0, length - i)) {
      next[idx++] = ch;
    }
    setValues(next);
    onChange?.(next.join(""));
    inputsRef.current[Math.min(i + text.length - 1, length - 1)]?.focus();
  };

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log("submit", values.join(""));
  }

  const buttonIsDisabled = useMemo(() => {
    return values.join("").length <= 1;
  }, [values]);

  return (
    <form
      onSubmit={handleSubmit}
      className="pt-2 flex flex-col gap-4 items-center justify-center"
    >
      <div className="flex gap-2">
        {values.map((val, i) => (
          <input
            key={i}
            ref={setInputRef(i)}
            type="text"
            inputMode="numeric"
            pattern="\d*"
            autoComplete="one-time-code"
            maxLength={1}
            value={val}
            onChange={(e) => handleChange(e.target.value, i)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            onPaste={(e) => handlePaste(e, i)}
            onFocus={(e) => e.currentTarget.select()}
            className="w-12 h-12 rounded border-2 border-indigo-300 text-center text-xl
                     outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200
                     bg-white"
            {...(autoFocus && i === 0 ? { autoFocus: true } : {})}
          />
        ))}
      </div>
      <div className="w-full flex flex-col gap-2">
        <Button
          customClassName="w-full h-10 rounded text-indigo-50 bg-gradient-to-r from-indigo-600 to-indigo-400 disabled:opacity-30"
          disabled={buttonIsDisabled}
        >
          Enviar
        </Button>
        <Button customClassName="text-indigo-500">Reenviar código</Button>
      </div>
    </form>
  );
};

export default PinInput;
