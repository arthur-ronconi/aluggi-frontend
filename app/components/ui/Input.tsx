"use client";

import {
  InputHTMLAttributes,
  KeyboardEvent,
  MouseEvent,
  useCallback,
  useMemo,
  useState,
} from "react";
import Icon from "./Icon";
import clsx from "clsx";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  type?: "text" | "number" | "password" | "email";
  name?: string;
  label?: string;
  autocomplete?: string;
}

export default function Input({
  type = "text",
  name,
  label,
  className,
  ...rest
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
    if (type === "password" && e.key === " ") {
      e.preventDefault();
      console.log("key down event prevented");
    }
  };

  const handleVisibility = useCallback(
    (e: MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      setPasswordIsVisible(!passwordIsVisible);
    },
    [passwordIsVisible]
  );

  return (
    <div className="flex flex-col w-full">
      <label htmlFor={name}>{label}</label>
      <div className="w-full relative">
        <input
          type={inputType}
          name={name}
          id={name}
          value={rest.value}
          onKeyDown={onKeyDown}
          onChange={rest.onChange}
          className={clsx(
            "h-10 bg-indigo-200 rounded px-2 focus:outline-2 focus:outline-indigo-500 focus:outline-offset-2 w-full autofill:bg-indigo-200",
            className
          )}
          autoComplete={rest.autocomplete}
        />
        {type === "password" && (
          <button
            className="absolute top-1/2 -translate-y-1/2 right-2 flex items-center justify-center text-indigo-500"
            onClick={handleVisibility}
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
