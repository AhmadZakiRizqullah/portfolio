import SectionHeader from "./SectionHeader";

const details = [
  { label: "Jurnal", value: "Indo-MathEdu Intellectuals Journal" },
  { label: "Terbit", value: "7 Juni 2024" },
  { label: "Edisi", value: "Vol. 5 No. 3, hlm. 2771-2778" },
];

const Blog = () => {
  return (
    <section id="blog" className="py-20 sm:py-28 border-t border-line">
      <div className="wrap">
        <SectionHeader
          index="05"
          title="Tulisan"
          meta="1 artikel jurnal"
          intro="Artikel jurnal yang sudah terbit, ditulis bersama mahasiswa dan dosen UPI."
        />

        <article className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-ink pt-8">
          <div className="md:col-span-8">
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight leading-snug">
              Implementasi Nilai-Nilai Pancasila dalam Moral dan Etika
              Pelajar/Mahasiswa: Analisis Komparatif
            </h3>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted max-w-2xl">
              Penelitian kualitatif tentang penerapan nilai Pancasila di kalangan
              pelajar dan mahasiswa, faktor yang memengaruhinya, serta peran
              pemerintah, sekolah, keluarga, dan masyarakat.
            </p>
            <a
              href="https://ejournal.indo-intellectual.id/index.php/imeij/article/view/1095"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-6"
            >
              Baca di situs jurnal
              <span className="sr-only"> (tab baru)</span>
            </a>
          </div>

          <dl className="md:col-span-4 space-y-4">
            {details.map((row) => (
              <div key={row.label}>
                <dt className="font-mono text-sm text-muted">{row.label}</dt>
                <dd className="font-semibold">{row.value}</dd>
              </div>
            ))}
          </dl>
        </article>
      </div>
    </section>
  );
};

export default Blog;
