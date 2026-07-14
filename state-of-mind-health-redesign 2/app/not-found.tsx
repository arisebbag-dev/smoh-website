import Link from "next/link";
import { Motif } from "@/components/Motif";

export default function NotFound() {
  return (
    <div className="container-site py-24 text-center">
      <Motif className="mx-auto w-56 opacity-70" />
      <h1 className="mt-8 font-serif text-headline text-evergreen-deep">This page isn't here.</h1>
      <p className="mx-auto mt-4 max-w-measure text-charcoal-soft">
        The page may have moved during our website update. The links below should get you where you
        were headed — or call the office at{" "}
        <a href="tel:+18456537300" className="link-quiet font-medium">(845) 653-7300</a>.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">Go to the home page</Link>
        <Link href="/services" className="btn-secondary">Browse services</Link>
        <Link href="/request-consultation" className="btn-secondary">Request a consultation</Link>
      </div>
    </div>
  );
}
