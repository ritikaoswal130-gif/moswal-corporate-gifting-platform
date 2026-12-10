"use client";

import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import Input from "../ui/Input";
import PasswordInput from "../ui/PasswordInput";
import LoadingButton from "../ui/LoadingButton";

interface Props {
  onSuccess: () => void;
}

export default function RegisterForm({ onSuccess }: Props) {
  const { register } = useAuth();

  const [form, setForm] = useState({
    name: "",
    company_name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  function getStrength(password: string) {
    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    return score;
  }

  const strength = getStrength(form.password);

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setError("");

    if (
      !form.name ||
      !form.company_name ||
      !form.phone ||
      !form.email ||
      !form.password
    ) {
      setError("Please fill all required fields.");
      return;
    }

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      await register({
        name: form.name,
        company_name: form.company_name,
        phone: form.phone,
        email: form.email,
        password: form.password,
      });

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
        label="Full Name"
        name="name"
        value={form.name}
        onChange={handleChange}
        required
      />

      <Input
        label="Company Name"
        name="company_name"
        value={form.company_name}
        onChange={handleChange}
        required
      />

      <Input
        label="Phone Number"
        name="phone"
        value={form.phone}
        onChange={handleChange}
        required
      />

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

      <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
        <div
          className={`h-full transition-all ${
            strength === 1
              ? "w-1/4 bg-red-500"
              : strength === 2
              ? "w-2/4 bg-yellow-500"
              : strength === 3
              ? "w-3/4 bg-blue-500"
              : strength === 4
              ? "w-full bg-green-600"
              : "w-0"
          }`}
        />
      </div>

      <PasswordInput
        label="Confirm Password"
        name="confirmPassword"
        value={form.confirmPassword}
        onChange={handleChange}
        required
      />

      {error && (
        <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <LoadingButton
        loading={loading}
        text="Create Business Account"
        loadingText="Creating Account..."
      />
    </form>
  );
}