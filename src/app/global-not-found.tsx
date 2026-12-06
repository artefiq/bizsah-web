import type { Metadata } from "next";
import Link from "next/link";
import { RootShell } from "@/components/RootShell";

export const metadata: Metadata = { title: "404 · BizSah", robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <RootShell lang="id">
      <div className="page-glow">
        <div className="mx-auto max-w-2xl px-4 pt-20 pb-28 text-center sm:px-6">
          <p className="font-display text-sm font-extrabold tracking-widest text-red-text uppercase">404</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.01em] sm:text-5xl">Halaman tidak ditemukan.</h1>
          <p className="mt-3 text-lg text-ink-soft" lang="en">Page not found.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className="font-display rounded-full bg-brand px-6 py-3 font-bold text-white">
              Ke beranda
            </Link>
            <Link href="/en" lang="en" className="font-display rounded-full border border-card-border bg-surface px-6 py-3 font-bold">
              Go to home
            </Link>
          </div>
        </div>
      </div>
    </RootShell>
  );
}
