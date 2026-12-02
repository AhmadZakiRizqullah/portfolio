import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ThemeToggle from "../components/ThemeToggle";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Go Mulung | Detail Proyek Ahmad Zaki",
  description:
    "Detail teknis proyek Go Mulung: sistem pendaftaran driver dan manajemen layanan transportasi sampah.",
};

const technologies = [
  { name: "Next.js / React", role: "Frontend Framework" },
  { name: "TailwindCSS", role: "UI & Styling System" },
  { name: "TypeScript", role: "Type-safe Development" },
  { name: "Node.js & MongoDB", role: "Backend & Data Storage" },
];

const features = [
  {
    title: "Pendaftaran & Manajemen Driver",
    description:
      "Alur registrasi terstruktur untuk calon pengemudi dengan pengelolaan data pengguna.",
  },
  {
    title: "Pelacakan Status Real-time",
    description:
      "Pemantauan status pengangkutan dan ketersediaan armada secara langsung.",
  },
  {
    title: "Desain Responsif & Mode Tema",
    description:
      "Tata letak adaptif untuk layar desktop maupun seluler dengan dukungan mode terang dan gelap.",
  },
];

export default function ProjectAlpha() {
  return (
    <div id="top" className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 border-b border-zinc-200/80 dark:border-zinc-800/80 bg-stone-50/85 dark:bg-zinc-950/85 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.75}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            <span>Kembali ke Portofolio</span>
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-3">
            Detail Proyek · Web Development
          </p>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 mb-4">
            Go Mulung
          </h1>
          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
            Website untuk pendaftaran driver layanan transportasi sampah Go-mulung dengan sistem manajemen pengguna dan pelacakan real-time.
          </p>
        </div>

        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-stone-100 dark:bg-zinc-900 mb-12">
          <Image
            src="/image/Mulung.png"
            alt="Pratinjau antarmuka Go Mulung"
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        <section className="border-t border-zinc-200 dark:border-zinc-800 pt-8 mb-12">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-3">
            Ringkasan
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Go Mulung dibangun sebagai platform pendaftaran pengemudi layanan pengangkutan sampah. Antarmuka dirancang agar mudah digunakan di perangkat seluler maupun desktop, mempermudah proses registrasi mitra serta pemantauan operasional.
          </p>
        </section>

        <section className="border-t border-zinc-200 dark:border-zinc-800 pt-8 mb-12">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-6">
            Teknologi yang Digunakan
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {technologies.map((tech) => (
              <div key={tech.name} className="surface-card p-5">
                <h3 className="font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-1">
                  {tech.name}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  {tech.role}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-zinc-200 dark:border-zinc-800 pt-8 mb-12">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-6">
            Fitur Utama
          </h2>
          <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border-b border-zinc-200 dark:border-zinc-800">
            {features.map((feature) => (
              <div key={feature.title} className="py-5 first:pt-0">
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-1.5">
                  {feature.title}
                </h3>
                <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="flex flex-wrap gap-3">
          <a
            href="https://go-mulung.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Buka Live Demo
          </a>
          <a
            href="https://github.com/AhmadZakiRizqullah/go-mulung"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            Lihat di GitHub
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
