import SectionHeader from "./SectionHeader";

const pillars = [
  {
    title: "Cerita Latar Belakang",
    body: "Sejak kecil, saya tertarik dengan teknologi dan cara komputer memecahkan masalah kompleks. Ketertarikan ini membawa saya memilih jurusan Teknik Komputer di Universitas Pendidikan Indonesia untuk berkontribusi dalam pengembangan solusi inovatif.",
  },
  {
    title: "Fokus & Minat",
    body: "Saat ini saya berfokus pada pengembangan web, mobile development, dan Artificial Intelligence (AI). Teknologi yang saya pelajari dan gunakan meliputi Flutter, Dart, Python, React, Next.js, Node.js, OpenCV, serta keamanan siber.",
  },
  {
    title: "Di Luar Teknologi",
    body: "Selain menulis kode, saya aktif di Himpunan Mahasiswa Teknik Komputer dan menikmati fotografi untuk mendokumentasikan kegiatan kampus dan organisasi.",
  },
  {
    title: "Tujuan Karir",
    body: "Saya menargetkan peran sebagai Computer Engineer yang merancang sistem perangkat lunak dan kecerdasan buatan yang andal, terukur, serta berdampak nyata bagi masyarakat.",
  },
];

const About = () => {
  return (
    <section id="about" className="py-14 sm:py-16">
      <SectionHeader
        index="01"
        title="Tentang Saya"
        subtitle="Latar belakang akademik, fokus rekayasa, dan arah pengembangan karir."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
        {pillars.map((item) => (
          <div
            key={item.title}
            className="border-b border-zinc-200 dark:border-zinc-800 pb-6"
          >
            <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
              {item.title}
            </h3>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {item.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;
