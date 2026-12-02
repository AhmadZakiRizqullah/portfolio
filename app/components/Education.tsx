import SectionHeader from "./SectionHeader";

const coursework = [
  "Sistem Cerdas dan Automasi",
  "Pemrograman Web",
  "Pemrograman Aplikasi Mobile",
  "Keamanan Jaringan Komputer",
  "Kecerdasan Buatan",
];

const Education = () => {
  return (
    <section id="education" className="py-14 sm:py-16">
      <SectionHeader index="02" title="Pendidikan" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 surface-card p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
            <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
              Universitas Pendidikan Indonesia
            </h3>
            <span className="font-mono text-xs text-zinc-600 dark:text-zinc-400">
              2023 - 2027 (Perkiraan)
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-700 dark:text-zinc-300 mb-6">
            <span>S1 Teknik Komputer</span>
            <span aria-hidden="true" className="text-zinc-400">
              ·
            </span>
            <span className="font-mono font-medium text-emerald-700 dark:text-emerald-400">
              IPK 3.74 / 4.00
            </span>
          </div>

          <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3">
            Mata Kuliah Relevan
          </h4>
          <ul className="flex flex-wrap gap-2">
            {coursework.map((course) => (
              <li
                key={course}
                className="px-3 py-1.5 text-xs sm:text-sm rounded-md bg-stone-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700"
              >
                {course}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 surface-card p-6 sm:p-8 bg-stone-100/70 dark:bg-zinc-900/70">
          <span className="font-mono text-xs uppercase tracking-wider text-emerald-700 dark:text-emerald-400 block mb-2">
            Penghargaan Akademik · 2025
          </span>
          <h3 className="text-base sm:text-lg font-semibold text-zinc-900 dark:text-zinc-50 leading-snug mb-2">
            Proyek Terbaik Kedua Mata Kuliah Rekayasa Perangkat Lunak
          </h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Program Penilaian Proker Himpunan Mahasiswa Teknik Komputer
          </p>
        </div>
      </div>
    </section>
  );
};

export default Education;
