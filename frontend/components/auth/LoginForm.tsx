"use client";

import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import Input from "../ui/Input";
import PasswordInput from "../ui/PasswordInput";
import LoadingButton from "../ui/LoadingButton";

interface Props {
  onSuccess: () => void;
}

export default function LoginForm({
  onSuccess,
}: Props) {
  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [remember, setRemember] = useState(true);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setError("");

    try {
      setLoading(true);

      await login({
        email: form.email,
        password: form.password,
      });

      if (!remember) {
        sessionStorage.setItem(
          "token",
          localStorage.getItem("token") || ""
        );

        localStorage.removeItem("token");
      }

      onSuccess();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      <Input
        label="Business Email"
        type="email"
        name="email"
        value={form.email}
        onChange={handleChange}
        required
      />

      <PasswordInput
        label="Password"
        name="password"
        value={form.password}
        onChange={handleChange}
        required
      />

      <div className="flex items-center justify-between text-sm">

        <label className="flex items-center gap-2">

          <input
            type="checkbox"
            checked={remember}
            onChange={() =>
              setRemember(!remember)
            }
          />

          Remember Me

        </label>

        <button
          type="button"
          className="text-blue-700"
        >
          Forgot Password?
        </button>

      </div>

      {error && (
        <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <LoadingButton
        loading={loading}
        text="Login"
        loadingText="Logging In..."
      />
    </form>
  );
}