const Resume = () => {
  return (
    <section id="resume" className="py-10 sm:py-12">
      <div className="surface-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-stone-100/70 dark:bg-zinc-900/80">
        <div className="max-w-xl">
          <span className="font-mono text-xs uppercase tracking-wider text-emerald-700 dark:text-emerald-400 block mb-2">
            Curriculum Vitae
          </span>
          <h2 className="text-xl sm:text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
            Ringkasan Akademik & Teknis Lengkap
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
            Ahmad Zaki, S1 Teknik Komputer UPI (2023 - 2027, IPK 3.74/4.00). Tersedia dalam format PDF untuk kebutuhan rekrutmen atau kolaborasi riset.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href="/cv.pdf"
            download="CV-Ahmad-Zaki.pdf"
            className="btn-primary"
          >
            Unduh CV (PDF)
          </a>
          <a
            href="/cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            Buka di Tab Baru
          </a>
        </div>
      </div>
    </section>
  );
};

export default Resume;
