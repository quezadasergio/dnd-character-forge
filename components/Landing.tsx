"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/components/LocaleProvider";

export default function Landing() {
  const { t, toggleLocale } = useLocale();

  return (
    <div className="relative flex min-h-full flex-1 flex-col font-sans">
      <div className="grid min-h-full flex-1 grid-cols-1 lg:grid-cols-2">
        <section className="relative flex flex-col items-center justify-center gap-8 bg-white px-8 py-16 lg:px-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(224,221,142,0.35),transparent_55%),radial-gradient(ellipse_at_80%_80%,rgba(3,170,205,0.08),transparent_50%)]"
          />
          <Image
            src="/images/dnd-logo.png"
            alt="Dungeons & Dragons"
            width={1024}
            height={576}
            priority
            className="animate-fade-in relative z-10 h-auto w-full max-w-md object-contain drop-shadow-sm lg:max-w-lg"
          />
          <h1 className="animate-fade-up relative z-10 text-center text-3xl font-black tracking-tight text-black sm:text-4xl lg:text-5xl">
            {t.appName}
          </h1>
        </section>

        <section className="relative flex flex-col bg-gradient-to-br from-[#02B9CC]/15 via-white to-[#337DD1]/20 px-8 py-8 lg:px-12">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={toggleLocale}
              aria-label={t.langAria}
              className="animate-fade-in rounded-md border border-[#03AACD]/40 bg-white px-4 py-2 text-sm font-bold tracking-wide text-[#337DD1] shadow-sm transition hover:border-[#C60A04] hover:text-[#C60A04] active:scale-[0.98]"
            >
              {t.langLabel}
            </button>
          </div>

          <div className="flex flex-1 items-center justify-start lg:pl-4 xl:pl-8">
            <Link
              href="/crear"
              className="animate-fade-up group relative inline-flex overflow-hidden rounded-md bg-[#C60A04] px-8 py-4 text-base font-bold text-white shadow-[0_8px_24px_rgba(198,10,4,0.28)] transition hover:bg-[#a30803] hover:shadow-[0_10px_28px_rgba(198,10,4,0.38)] active:scale-[0.98] sm:text-lg"
              style={{ animationDelay: "120ms" }}
            >
              <span className="relative z-10">{t.startDesign}</span>
              <span
                aria-hidden
                className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition duration-500 group-hover:translate-x-full"
              />
            </Link>
          </div>

          <div className="h-16 lg:h-20" />
        </section>
      </div>

      <footer className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center px-4 pb-6 pt-4">
        <p
          className="animate-fade-in pointer-events-auto text-center text-sm text-black/70"
          style={{ animationDelay: "200ms" }}
        >
          {t.siteBy}{" "}
          <Link
            href="https://github.com/quezadasergio"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#337DD1] underline decoration-[#03AACD]/50 underline-offset-4 transition hover:text-[#C60A04] hover:decoration-[#C60A04]"
          >
            quezadasergio
          </Link>
        </p>
      </footer>
    </div>
  );
}
