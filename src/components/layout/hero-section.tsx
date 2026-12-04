import Image from "next/image";

const ALT = "Tok Bebek — Anne bebeğini besliyor";

export function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden">

      {/* ── Mobil görsel (< sm) — 16:9 önceden kırpılmış, ~30 KB ── */}
      <div className="relative w-full aspect-video sm:hidden">
        <Image
          src="/hero-mobile.webp"
          alt={ALT}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
          unoptimized
        />
      </div>

      {/* ── Masaüstü görsel (sm+) — 7:2, ~38 KB ── */}
      <div className="relative w-full hidden sm:block aspect-[7/2]">
        <Image
          src="/hero-desktop.webp"
          alt={ALT}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
          unoptimized
        />
      </div>

    </section>
  );
}
