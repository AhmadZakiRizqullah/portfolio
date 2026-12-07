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

// Tinted band: the one section on a different surface, so the strongest evidence
// (current engineering work) is the first thing that changes the rhythm.
const Experience = () => {
  return (
    <section id="experience" className="bg-band text-band-ink py-20 sm:py-28 dark:border-y dark:border-band-line">
      <div className="wrap">
        <SectionHeader
          index="01"
          title="Pengalaman"
          meta={`${experiences.length} posisi`}
          intro="Engineering di industri, riset terapan computer vision, dan kepemimpinan organisasi kampus."
          introClassName="text-band-muted"
        />

        <ol className="border-t border-band-line">
          {experiences.map((exp) => (
            <li
              key={`${exp.organization}-${exp.role}`}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-10 sm:py-12 border-b border-band-line"
            >
              <div className="md:col-span-3 flex flex-wrap content-start items-center gap-3 font-mono text-sm text-band-muted">
                <span>{exp.period}</span>
                {exp.current && (
                  <span className="bg-band-signal text-signal-on text-[11px] font-semibold px-1.5 py-0.5 leading-tight">
                    aktif
                  </span>
                )}
              </div>

              <div className="md:col-span-4">
                <h3
                  className={`display ${
                    exp.current
                      ? "text-[clamp(1.75rem,3.25vw,2.5rem)]"
                      : "text-[clamp(1.5rem,2.5vw,2rem)]"
                  }`}
                >
                  {exp.role}
                </h3>
                <p className="mt-3 text-base font-medium text-band-muted">
                  {exp.organization}
                </p>
              </div>

              <ul className="md:col-span-5 space-y-3 text-base leading-relaxed">
                {exp.highlights.map((point, i) => (
                  <li key={point} className="grid grid-cols-[2rem_1fr]">
                    <span className="font-mono text-xs text-band-muted pt-1.5">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
