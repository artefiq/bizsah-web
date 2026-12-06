import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { Problem } from "@/components/home/Problem";
import { Steps } from "@/components/home/Steps";
import { Features } from "@/components/home/Features";
import { PrivacyStrip } from "@/components/home/PrivacyStrip";
import { Partner } from "@/components/home/Partner";
import { Team } from "@/components/home/Team";
import { SectionHead } from "@/components/Eyebrow";
import { FaqList } from "@/components/FaqList";
import { CtaBlock } from "@/components/CtaButton";
import { Reveal } from "@/components/motion";
import { faqs } from "@/content/faq";

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <Steps />
      <Features />
      <PrivacyStrip />
      <Partner />
      <Team />

      <section className="mx-auto max-w-3xl px-4 pb-20 sm:px-6 md:pb-28">
        <SectionHead eyebrow="Tanya jawab" title="Yang sering ditanyakan." />
        <div className="mt-10">
          <FaqList items={faqs.filter((f) => f.home)} />
        </div>
        <p className="mt-6 text-ink-soft">
          Pertanyaan lain ada di halaman{" "}
          <Link href="/dukungan" className="font-semibold text-red-text underline underline-offset-2">
            Dukungan
          </Link>
          .
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#FE6C81] via-[#E20020] to-[#B5001A] p-8 text-white sm:p-12">
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl leading-tight font-extrabold tracking-[-0.01em] sm:text-5xl">
              Legalitas usaha.
              <span className="block text-white/80">Lebih jelas. Lebih tenang.</span>
            </h2>
            <p className="mt-4 text-lg text-white/80">BizSah segera hadir di App Store untuk iPhone dan iPad.</p>
            <div className="mt-8">
              <CtaBlock inverted />
            </div>
          </div>
          <Image
            src="/brand/sahfi.webp"
            alt=""
            width={480}
            height={883}
            className="pointer-events-none absolute -right-6 -bottom-40 hidden w-64 opacity-95 md:block lg:right-10 lg:w-72"
          />
        </Reveal>
      </section>
    </>
  );
}
