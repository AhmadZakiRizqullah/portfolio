import SectionHeader from "./SectionHeader";

const coursework = [
  "Sistem Cerdas dan Automasi",
  "Kecerdasan Buatan",
  "Pemrograman Web",
  "Pemrograman Aplikasi Mobile",
  "Keamanan Jaringan Komputer",
];

const ledger = [
  { term: "Kampus", value: "Universitas Pendidikan Indonesia" },
  { term: "Program", value: "S1 Teknik Komputer" },
  { term: "Periode", value: "2023 - 2027 (perkiraan)" },
  { term: "IPK", value: "3.74 / 4.00" },
];

const About = () => {
  return (
    <section id="about" className="py-20 sm:py-28 border-t border-line">
      <div className="wrap">
        <SectionHeader index="04" title="Profil" meta="UPI · 2023-2027" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-2xl sm:text-3xl leading-snug font-semibold tracking-tight">
              Saya menargetkan peran sebagai Computer Engineer yang merancang
              sistem perangkat lunak dan kecerdasan buatan yang andal, terukur,
              dan berdampak nyata bagi masyarakat.
            </p>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-8 text-base leading-relaxed text-muted">
              <p>
                Ketertarikan pada cara komputer memecahkan masalah membawa saya
                ke Teknik Komputer UPI. Fokus saya sekarang ada di pengembangan
                web, mobile, dan AI, dengan Flutter, Python, React, Next.js,
                Node.js, dan OpenCV sebagai alat sehari-hari.
              </p>
              <p>
                Di luar kode, saya aktif di Himpunan Mahasiswa Teknik Komputer
                dan memotret untuk mendokumentasikan kegiatan kampus dan
                organisasi.
              </p>
            </div>
          </div>

          <div id="education" className="lg:col-span-5 bg-surface border border-line p-7 sm:p-9">
            <h3 className="font-mono text-sm text-muted">Pendidikan</h3>
            <dl className="mt-5 divide-y divide-line border-y border-line">
              {ledger.map((row) => (
                <div key={row.term} className="grid grid-cols-[6rem_1fr] gap-4 py-3">
                  <dt className="font-mono text-sm text-muted">{row.term}</dt>
                  <dd className="font-semibold">{row.value}</dd>
                </div>
              ))}
            </dl>

            <h4 className="mt-8 font-mono text-sm text-muted">Penghargaan 2025</h4>
            <p className="mt-2 text-lg font-bold leading-snug">
              Proyek Terbaik Kedua, Mata Kuliah Rekayasa Perangkat Lunak
            </p>
            <p className="mt-1 text-sm text-muted">
              Program Penilaian Proker Himpunan Mahasiswa Teknik Komputer
            </p>

            <h4 className="mt-8 font-mono text-sm text-muted">Mata kuliah relevan</h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {coursework.map((course) => (
                <li
                  key={course}
                  className="px-2.5 py-1 text-sm border border-line rounded-[2px]"
                >
                  {course}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
