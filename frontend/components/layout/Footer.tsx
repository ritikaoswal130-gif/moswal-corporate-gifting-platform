import Container from "../ui/Container";


export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <Container>
        <div className="py-16">
          
          <div className="grid md:grid-cols-4 gap-10">
            
            <div>
              <h3 className="font-semibold text-lg">
                M OSWAL MARKETING
              </h3>
              <p className="mt-3 text-slate-600 text-sm">
                Premium Corporate Gifting Solutions Since 1989.
              </p>
            </div>

            <div>
              <h4 className="font-medium mb-4">
                Products
              </h4>
              <ul className="space-y-2 text-slate-600">
                <li>T-Shirts</li>
                <li>Drinkware</li>
                <li>Tech Gifts</li>
                <li>Gift Sets</li>
              </ul>
            </div>

            <div>
              <h4 className="font-medium mb-4">
                Services
              </h4>
              <ul className="space-y-2 text-slate-600">
                <li>Screen Printing</li>
                <li>Embroidery</li>
                <li>Laser Engraving</li>
                <li>Custom Packaging</li>
              </ul>
            </div>

            <div>
  <h4 className="font-medium mb-4">
    Reach Us
  </h4>

  <p className="text-slate-600 text-sm mb-3">
    Pan India Delivery
  </p>

  <p className="text-slate-600 text-sm leading-relaxed">
    123 Business Avenue<br />
    Shivajinagar<br />
    Pune, Maharashtra 411005<br />
    India
  </p>
</div>

          </div>

          <div className="mt-12 pt-8 border-t border-slate-200 text-sm text-slate-500">
            © {new Date().getFullYear()} M. Oswal Marketing. All Rights Reserved.
          </div>

        </div>
      </Container>
    </footer>
  );
}
