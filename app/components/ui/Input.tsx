"use client";

import { ChangeEvent, KeyboardEvent, useMemo, useState } from "react";
import Icon from "./Icon";

interface InputProps {
  type?: "text" | "number" | "password" | "email";
  value: string | number;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  name?: string;
  label?: string;
  customClassName?: string;
  autocomplete?: string;
}

export default function Input({
  type = "text",
  value,
  onChange,
  name,
  label,
  autocomplete,
}: InputProps) {
  const [passwordIsVisible, setPasswordIsVisible] = useState(false);

  const inputType = useMemo(() => {
    if (type === "password" && !passwordIsVisible) {
      return "password";
    } else {
      return "text";
    }
  }, [passwordIsVisible]);

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === " ") {
      e.preventDefault();
      console.log("key down event prevented");
    }
  };

  return (
    <div className="flex flex-col ">
      <label htmlFor={name}>{label}</label>
      <div className="w-full relative">
        <input
          type={inputType}
          name={name}
          id={name}
          value={value}
          onKeyDown={onKeyDown}
          onChange={onChange}
          className="h-10 bg-indigo-200 rounded px-2 focus:outline-2 focus:outline-indigo-500 focus:outline-offset-2 w-full autofill:bg-indigo-200"
          autoComplete={autocomplete}
        />
        {type === "password" && (
          <button
            className="absolute top-1/2 -translate-y-1/2 right-2 flex items-center justify-center text-indigo-500"
            onClick={() => setPasswordIsVisible(!passwordIsVisible)}
          >
            {passwordIsVisible ? (
              <Icon name="visibility" />
            ) : (
              <Icon name="visibility_off" />
            )}
          </button>
        )}
      </div>
    </div>
  );
}
