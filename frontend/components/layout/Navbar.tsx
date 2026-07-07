import Container from "../ui/Container";
import Button from "../ui/Button";
import Link from "next/link";

export default function Navbar() {
  return (
    <header
      className="
        fixed top-0 left-0 right-0 z-50
        bg-white/90
        backdrop-blur-md
        border-b border-slate-200
      "
    >
      <Container>
        <div className="h-20 flex items-center justify-between">
          
          <Link href="/" className="block">
  <h1 className="font-semibold text-xl tracking-tight">
    M. OSWAL MARKETING
  </h1>

  <p className="text-xs text-slate-500">
    Since 1989
  </p>
</Link>

          <nav className="hidden lg:flex items-center gap-8">
            <a href="/products">Products</a>
            <a href="#">Categories</a>
            <a href="/customization">Customization</a>
            <Link href="/about">About</Link>
          </nav>

          <Button>
<Link
  href="/request-quote"
  className="..."
>
  Request Quote
</Link>
          </Button>

        </div>
      </Container>
    </header>
  );
}