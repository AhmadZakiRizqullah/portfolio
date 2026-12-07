import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Detect from "../components/Detect";
import ThemeToggle from "../components/ThemeToggle";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Go Mulung | Studi Kasus Ahmad Zaki Rizqullah",
  description:
    "Detail teknis proyek Go Mulung: sistem pendaftaran driver dan manajemen layanan transportasi sampah.",
};

const technologies = [
  { name: "Next.js / React", role: "Frontend" },
  { name: "TailwindCSS", role: "Styling" },
  { name: "TypeScript", role: "Type safety" },
  { name: "Node.js & MongoDB", role: "Backend & data" },
];

const features = [
  {
    title: "Pendaftaran & manajemen driver",
    description:
      "Alur registrasi terstruktur untuk calon pengemudi dengan pengelolaan data pengguna.",
  },
  {
    title: "Pelacakan status real-time",
    description:
      "Pemantauan status pengangkutan dan ketersediaan armada secara langsung.",
  },
  {
    title: "Desain responsif & mode tema",
    description:
      "Tata letak adaptif untuk layar desktop maupun seluler dengan dukungan mode terang dan gelap.",
  },
];

export default function ProjectAlpha() {
  return (
    <div id="top" className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 bg-paper border-b border-line">
        <div className="wrap h-16 flex items-center justify-between gap-4">
          <Link href="/#projects" className="btn-link">
            <span aria-hidden="true" className="mr-2">&larr;</span>
            Kembali ke portofolio
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main className="flex-1 wrap py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-sm text-muted">Studi kasus · Web development</p>
            <h1 className="display mt-4 text-[clamp(3rem,7vw,5.75rem)]">Go Mulung</h1>
            <p className="mt-6 text-xl sm:text-2xl leading-snug font-medium max-w-xl">
              Website untuk pendaftaran driver layanan transportasi sampah Go-mulung
              dengan sistem manajemen pengguna dan pelacakan real-time.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
              <a
                href="https://go-mulung.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Buka live demo
                <span className="sr-only"> (tab baru)</span>
              </a>
              <a
                href="https://github.com/AhmadZakiRizqullah/go-mulung"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-link"
              >
                Kode di GitHub
                <span className="sr-only"> (tab baru)</span>
              </a>
            </div>
          </div>

          <Detect
            label="logo: go_mulung"
            className="lg:col-span-5 [--det-pad:8px] [--det-arm:18px] mt-8 mx-2"
          >
            <div className="relative aspect-square overflow-hidden bg-surface border border-line">
              <Image
                src="/image/Mulung.png"
                alt="Logo Go Mulung"
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 92vw, 440px"
                className="object-cover"
              />
            </div>
          </Detect>
        </div>

        <section className="mt-24 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 border-t border-ink pt-8">
          <h2 className="md:col-span-4 display text-[clamp(2rem,4vw,3rem)]">Ringkasan</h2>
          <p className="md:col-span-8 text-lg leading-relaxed max-w-2xl">
            Go Mulung dibangun sebagai platform pendaftaran pengemudi layanan
            pengangkutan sampah. Antarmuka dirancang agar mudah digunakan di
            perangkat seluler maupun desktop, mempermudah proses registrasi mitra
            serta pemantauan operasional.
          </p>
        </section>

        <section className="mt-20 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 border-t border-ink pt-8">
          <h2 className="md:col-span-4 display text-[clamp(2rem,4vw,3rem)]">Fitur utama</h2>
          <ol className="md:col-span-8 divide-y divide-line border-b border-line">
            {features.map((feature, i) => (
              <li key={feature.title} className="grid grid-cols-[2.5rem_1fr] py-5 first:pt-0">
                <span className="font-mono text-sm text-muted pt-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-xl font-bold tracking-tight">{feature.title}</h3>
                  <p className="mt-1 text-base text-muted leading-relaxed">{feature.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-20 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 border-t border-ink pt-8">
          <h2 className="md:col-span-4 display text-[clamp(2rem,4vw,3rem)]">Teknologi</h2>
          <dl className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10">
            {technologies.map((tech) => (
              <div key={tech.name} className="py-4 border-b border-line">
                <dt className="font-mono text-sm text-muted">{tech.role}</dt>
                <dd className="mt-1 text-lg font-semibold">{tech.name}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <Footer />
    </div>
  );
}
