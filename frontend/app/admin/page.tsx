// app/admin/page.tsx

export default function AdminPage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-20">

      <h1 className="text-5xl font-semibold mb-12">
        Admin Dashboard
      </h1>

      <div className="grid md:grid-cols-4 gap-8">

        <div className="border rounded-3xl p-8">
          Products
        </div>

        <div className="border rounded-3xl p-8">
          RFQs
        </div>

        <div className="border rounded-3xl p-8">
          Users
        </div>

        <div className="border rounded-3xl p-8">
          Analytics
        </div>

      </div>

    </main>
  );
}