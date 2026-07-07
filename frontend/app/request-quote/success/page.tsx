import Link from "next/link";

export default function SuccessPage() {
  return (
    <section className="min-h-screen flex items-center justify-center">
      <div className="text-center">

        <h1 className="text-5xl font-semibold mb-6">
          Quote Request Submitted
        </h1>

        <p className="text-slate-600 mb-10">
          Thank you for contacting M. Oswal Marketing.
          Our team will reach out shortly.
        </p>

        <Link
          href="/products"
          className="
            bg-blue-600
            text-white
            px-6
            py-3
            rounded-xl
          "
        >
          Continue Browsing
        </Link>

      </div>
    </section>
  );
}