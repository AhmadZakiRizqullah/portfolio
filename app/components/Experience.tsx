import SectionHeader from "./SectionHeader";

interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  current: boolean;
  highlights: string[];
}

const experiences: ExperienceItem[] = [
  {
    role: "Engineer Intern",
    organization: "PT Irostech Solusi Inteligen",
    period: "28 Juni 2026 - Sekarang",
    current: true,
    highlights: [
      "Mengembangkan sistem face recognition pada proyek smart home.",
      "Mengembangkan smart CCTV dan vehicle counter pada proyek smart city.",
      "Bekerja sama dalam tim beranggotakan 11 orang.",
    ],
  },
  {
    role: "Computer Vision Research Intern",
    organization: "Badan Riset dan Inovasi Nasional",
    period: "Februari 2026 - 17 Juni 2026",
    current: false,
    highlights: [
      "Berkolaborasi dengan tim 3 orang dalam pengembangan sistem computer vision.",
      "Mengembangkan aplikasi AI, OpenCV, dan sistem pemrosesan real-time.",
      "Membangun sistem AI untuk pengenalan wajah dan deteksi objek yang terintegrasi dengan Telegram.",
      "Mengembangkan aplikasi pengenalan objek berbahaya dengan YOLOv8 serta klasifikasi aksi dengan LSTM.",
    ],
  },
  {
    role: "Kepala Komisi Kepengawasan",
    organization: "Himpunan Mahasiswa Teknik Komputer UPI",
    period: "Februari 2025 - Januari 2026",
    current: false,
    highlights: [
      "Memimpin tim beranggotakan 9 orang dalam Komisi Kepengawasan himpunan.",
      "Menilai dan mengevaluasi pelaksanaan program kerja Himpunan Mahasiswa Teknik Komputer.",
      "Menyusun laporan evaluasi kegiatan organisasi secara berkala.",
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-14 sm:py-16">
      <SectionHeader
        index="03"
        title="Pengalaman"
        subtitle="Pengalaman engineering, riset terapan, dan kepemimpinan organisasi."
      />

      <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border-b border-zinc-200 dark:border-zinc-800">
        {experiences.map((exp) => (
          <div
            key={`${exp.organization}-${exp.role}`}
            className="py-8 first:pt-0 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8"
          >
            <div className="md:col-span-4">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="font-mono text-xs text-zinc-600 dark:text-zinc-400">
                  {exp.period}
                </span>
                {exp.current && (
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400"
                      aria-hidden="true"
                    />
                    Aktif
                  </span>
                )}
              </div>
              <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                {exp.organization}
              </p>
            </div>

            <div className="md:col-span-8">
              <h3
                className={`text-lg sm:text-xl font-semibold text-zinc-900 dark:text-zinc-50 ${
                  exp.highlights.length > 0 ? "mb-3" : ""
                }`}
              >
                {exp.role}
              </h3>
              {exp.highlights.length > 0 && (
                <ul className="space-y-2 text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
                  {exp.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-zinc-400 dark:bg-zinc-600 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
