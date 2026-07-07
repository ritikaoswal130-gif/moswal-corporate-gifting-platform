// app/register/page.tsx

export default function RegisterPage() {
  return (
    <main className="min-h-screen flex items-center justify-center">

      <div className="w-full max-w-lg border border-slate-200 rounded-3xl p-10">

        <h1 className="text-3xl font-semibold mb-8">
          Create Account
        </h1>

        <form className="space-y-5">

          <input
            placeholder="Full Name"
            className="w-full border rounded-xl p-4"
          />

          <input
            placeholder="Company Name"
            className="w-full border rounded-xl p-4"
          />

          <input
            placeholder="Email"
            className="w-full border rounded-xl p-4"
          />

          <input
            placeholder="Phone"
            className="w-full border rounded-xl p-4"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border rounded-xl p-4"
          />

          <button
            className="
              w-full
              bg-blue-600
              text-white
              py-4
              rounded-xl
            "
          >
            Register
          </button>

        </form>

      </div>

    </main>
  );
}