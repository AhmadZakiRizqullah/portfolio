import Image from "next/image";

const Hero = () => {
  return (
    <section
      id="top"
      className="pt-14 pb-20 sm:pt-20 sm:pb-24 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center"
    >
      <div className="md:col-span-7">
        <p className="font-mono text-xs uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-4">
          Teknik Komputer · Universitas Pendidikan Indonesia
        </p>
        <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 leading-[1.08] mb-5">
          Ahmad Zaki
        </h1>
        <p className="text-lg sm:text-xl text-zinc-700 dark:text-zinc-300 leading-relaxed mb-8 max-w-xl">
          Mahasiswa Teknik Komputer dengan fokus pada pengembangan web, aplikasi mobile, dan Artificial Intelligence (AI) untuk memecahkan masalah dunia nyata.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <a href="#projects" className="btn-primary">
            Lihat Proyek
          </a>
          <a href="#contact" className="btn-secondary">
            Hubungi Saya
          </a>
          <a
            href="/cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[44px] px-3 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-emerald-700 dark:hover:text-emerald-400 underline underline-offset-4 decoration-zinc-300 dark:decoration-zinc-700 transition-colors"
          >
            Unduh CV (PDF)
          </a>
        </div>
      </div>

      <div className="md:col-span-5 flex md:justify-end">
        <figure className="w-full max-w-[320px]">
          <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900">
            <Image
              src="/image/Profile.jpg"
              alt="Ahmad Zaki, Mahasiswa Teknik Komputer"
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 768px) 320px, 320px"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-3 flex items-center justify-between font-mono text-xs text-zinc-600 dark:text-zinc-400">
            <span>Bandung, Indonesia</span>
            <span>Angkatan 2023 · IPK 3.74</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
};

export default Hero;
