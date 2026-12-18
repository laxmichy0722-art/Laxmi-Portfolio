import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="section-shell flex min-h-[70vh] items-center">
      <div className="mx-auto max-w-2xl text-center">
        <span className="section-label justify-center">Page not found</span>
        <h1 className="section-title mt-6">
          This corner of the studio is still a <span className="accent">blank canvas.</span>
        </h1>
        <p className="section-copy mx-auto mt-6">
          The page you were looking for doesn&apos;t exist or has moved. Let&apos;s get you back to the
          work that matters.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn btn-primary">
            <ArrowLeft size={17} /> Back home
          </Link>
          <Link href="/portfolio" className="btn btn-ghost">
            <Compass size={17} /> Explore the work
          </Link>
        </div>
      </div>
    </section>
  );
}
