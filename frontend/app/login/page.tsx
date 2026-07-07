// app/login/page.tsx

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md border border-slate-200 rounded-3xl p-10">

        <h1 className="text-3xl font-semibold mb-8">
          Login
        </h1>

        <form className="space-y-5">

          <input
            type="email"
            placeholder="Email"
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
            Login
          </button>

        </form>

      </div>
    </main>
  );
}