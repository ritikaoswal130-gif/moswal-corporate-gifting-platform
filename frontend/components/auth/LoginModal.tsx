"use client";

import { useState } from "react";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoginModal({
  isOpen,
  onClose,
}: Props) {
  const [login, setLogin] = useState(true);

  const [message, setMessage] = useState("");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center px-4">

      <div className="relative w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">

        <button
          onClick={onClose}
          className="absolute right-6 top-5 text-2xl text-slate-500 hover:text-black"
        >
          ×
        </button>

        {message && (
          <div className="mb-5 rounded-xl border border-green-200 bg-green-50 p-4 text-green-700">
            {message}
          </div>
        )}

        <div className="mb-8">

          <h2 className="text-3xl font-semibold">
            {login ? "Welcome Back" : "Create Business Account"}
          </h2>

          <p className="mt-2 text-slate-500">
            {login
              ? "Login to continue."
              : "Join M Oswal Marketing."}
          </p>

        </div>

        {login ? (
          <LoginForm
            onSuccess={() => {
              setMessage("");
              onClose();
            }}
          />
        ) : (
          <RegisterForm
            onSuccess={() => {
              setMessage(
                "Account created successfully. Please login."
              );

              setLogin(true);
            }}
          />
        )}

        <div className="mt-8 border-t pt-6 text-center">

          {login ? (
            <>
              <span className="text-slate-500">
                New here?
              </span>

              <button
                onClick={() => {
                  setMessage("");
                  setLogin(false);
                }}
                className="ml-2 font-semibold text-blue-700"
              >
                Create Account
              </button>
            </>
          ) : (
            <>
              <span className="text-slate-500">
                Already have an account?
              </span>

              <button
                onClick={() => {
                  setMessage("");
                  setLogin(true);
                }}
                className="ml-2 font-semibold text-blue-700"
              >
                Login
              </button>
            </>
          )}

        </div>

      </div>

    </div>
  );
}