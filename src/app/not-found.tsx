import { Button } from "@/components/ui";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="grid-bg relative py-28 sm:py-40">
      <div className="container-qp text-center">
        <p className="font-display text-[15px] font-extrabold tracking-[0.2em] text-electric">404</p>
        <h1 className="mt-3 text-[34px] font-extrabold sm:text-[46px]">This page couldn&apos;t be found</h1>
        <p className="mx-auto mt-4 max-w-lg text-[17px] text-slate-text">
          The link may be outdated or the page may have moved. Try one of these instead.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/" arrow>
            Back to Home
          </Button>
          <Button href="/services" variant="secondary">
            Our Services
          </Button>
          <Button href="/contact" variant="secondary">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
