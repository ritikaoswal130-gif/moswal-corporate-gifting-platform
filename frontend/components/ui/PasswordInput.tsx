"use client";

import { useState } from "react";

interface Props {
  label: string;
  name: string;
  value: string;
  required?: boolean;
  placeholder?: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement>
  ) => void;
}

export default function PasswordInput({
  label,
  name,
  value,
  required = false,
  placeholder,
  onChange,
}: Props) {
  const [show, setShow] = useState(false);

  return (
    <div className="space-y-2">

      <label className="text-sm font-medium text-slate-700">
        {label}
      </label>

      <div className="relative">

        <input
          type={show ? "text" : "password"}
          name={name}
          value={value}
          required={required}
          placeholder={placeholder}
          onChange={onChange}
          className="
            w-full
            rounded-xl
            border
            border-slate-300
            px-4
            py-3
            pr-14
            outline-none
            transition
            focus:border-blue-600
            focus:ring-2
            focus:ring-blue-100
          "
        />

        <button
          type="button"
          onClick={() => setShow(!show)}
          className="
            absolute
            right-4
            top-1/2
            -translate-y-1/2
            text-sm
            text-slate-500
          "
        >
          {show ? "Hide" : "Show"}
        </button>

      </div>

    </div>
  );
}