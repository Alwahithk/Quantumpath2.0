"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <section className="py-28 sm:py-40">
      <div className="container-qp text-center">
        <h1 className="text-[32px] font-extrabold sm:text-[42px]">Something went wrong</h1>
        <p className="mx-auto mt-4 max-w-lg text-[17px] text-slate-text">
          An unexpected error occurred while loading this page. Please try again.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={reset}
            className="inline-flex h-11 items-center rounded-xl bg-royal px-5 text-[15px] font-semibold text-white hover:bg-royal-700"
          >
            Try again
          </button>
          <Link href="/" className="inline-flex h-11 items-center rounded-xl border border-line px-5 text-[15px] font-semibold text-navy">
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
