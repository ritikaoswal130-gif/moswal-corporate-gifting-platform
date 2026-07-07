// app/dashboard/page.tsx

export default function DashboardPage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-20">

      <h1 className="text-5xl font-semibold mb-12">
        Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-8">

        <div className="border rounded-3xl p-8">
          <h2 className="font-semibold text-xl mb-2">
            Profile
          </h2>

          <p className="text-slate-600">
            Account information
          </p>
        </div>

        <div className="border rounded-3xl p-8">
          <h2 className="font-semibold text-xl mb-2">
            RFQs
          </h2>

          <p className="text-slate-600">
            Quote requests
          </p>
        </div>

        <div className="border rounded-3xl p-8">
          <h2 className="font-semibold text-xl mb-2">
            Settings
          </h2>

          <p className="text-slate-600">
            Manage account
          </p>
        </div>

      </div>

    </main>
  );
}