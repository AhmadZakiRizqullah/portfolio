import Image from "next/image";
import Link from "next/link";
import Detect from "./Detect";
import SectionHeader from "./SectionHeader";

interface ProjectItem {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  category: string;
  github: string;
  live: string | null;
  caseStudyHref?: string;
  featured?: boolean;
}

const projects: ProjectItem[] = [
  {
    id: 1,
    title: "Go Mulung",
    description:
      "Website untuk pendaftaran driver layanan transportasi sampah Go-mulung dengan sistem manajemen pengguna dan pelacakan real-time.",
    image: "/image/Mulung.png",
    technologies: ["React", "Node.js", "MongoDB", "TailwindCSS"],
    category: "web_development",
    github: "https://github.com/AhmadZakiRizqullah/go-mulung",
    live: "https://go-mulung.vercel.app",
    caseStudyHref: "/projectAlpha",
    featured: true,
  },
  {
    id: 3,
    title: "Guitar Chord AI Master",
    description:
      "Sistem edukasi chord gitar untuk pemula dengan integrasi YOLOv8 untuk mendeteksi posisi chord secara langsung.",
    image: "/image/GuitarChordAI.png",
    technologies: ["Python", "YOLOv8", "Flask", "JavaScript", "PHP"],
    category: "computer_vision",
    github: "https://github.com/AhmadZakiRizqullah/GuitarChordAI",
    live: null,
    featured: true,
  },
  {
    id: 2,
    title: "Penilaian Proker HIMA",
    description:
      "Sistem penilaian proker Himpunan Mahasiswa Teknik Komputer UPI dengan fitur penilaian, umpan balik dosen, dan dashboard organisator.",
    image: "/image/LogoPPK.png",
    technologies: ["PHP", "MySQL", "Bootstrap", "CSS"],
    category: "Web",
    github: "https://github.com/AhmadZakiRizqullah/ProgramPenilaianProkerHIMA",
    live: null,
  },
  {
    id: 8,
    title: "Nexus Cow",
    description:
      "Sistem pemantauan kesehatan dan lokasi ternak sapi berbasis modul GPS, ESP32, dan protokol MQTT.",
    image: "/image/NexusCow.png",
    technologies: ["PHP", "ESP32", "GPS", "MQTT"],
    category: "IoT",
    github: "https://github.com/AhmadZakiRizqullah/NexusCow",
    live: null,
  },
  {
    id: 4,
    title: "IoT Distance Monitoring",
    description:
      "Sistem pemantauan jarak lingkungan kampus menggunakan sensor HC-SR04 dan Arduino yang terhubung ke web.",
    image: "/image/iot-project.png",
    technologies: ["Arduino", "Node.js", "MQTT", "React"],
    category: "IoT",
    github: "https://github.com/AhmadZakiRizqullah/iot-campus",
    live: null,
  },
  {
    id: 9,
    title: "CodeLab OS",
    description:
      "Sistem operasi kustom untuk kebutuhan praktikum pemrograman mahasiswa baru Teknik Komputer.",
    image: "/image/CodeLab.png",
    technologies: ["Operating System"],
    category: "Sistem",
    github: "https://github.com/AhmadZakiRizqullah/CodeLabOS",
    live: null,
  },
  {
    id: 5,
    title: "House Price Prediction",
    description:
      "Analisis prediksi harga rumah di Bandung menggunakan metode regresi linier berbasis data historis.",
    image: "/image/ml-project.png",
    technologies: ["Python", "Google Colab"],
    category: "Data",
    github: "https://github.com/AhmadZakiRizqullah/RegresiLinier",
    live: null,
  },
  {
    id: 6,
    title: "My Komplek",
    description:
      "Aplikasi mobile untuk mengelola data komplek perumahan dan manajemen kunjungan tamu secara digital.",
    image: "/image/logo-baru.png",
    technologies: ["Flutter", "Dart"],
    category: "Mobile",
    github: "https://github.com/AhmadZakiRizqullah/MyKomplek",
    live: null,
  },
  {
    id: 7,
    title: "Stock Calculator",
    description:
      "Aplikasi kalkulator perhitungan nilai dan simulasi harga saham berbasis Flutter dan Dart.",
    image: "/image/Calcu.png",
    technologies: ["Flutter", "Dart"],
    category: "Mobile",
    github: "https://github.com/AhmadZakiRizqullah/KalkulatorSaham",
    live: null,
  },
];

const ExternalLink = ({ href, children }: { href: string; children: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="btn-link">
    {children}
    <span className="sr-only"> (tab baru)</span>
  </a>
);

// Hierarchy: the two projects with a live demo or a computer-vision core get
// large frames; the rest are an index you can scan in one pass.
const Projects = () => {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="wrap">
        <SectionHeader
          index="02"
          title="Proyek"
          meta={`${projects.length} repositori`}
          intro="Sistem web, aplikasi mobile, IoT, dan computer vision. Semua kode sumber terbuka di GitHub."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
          {featured.map((project) => (
            <article key={project.id} className="flex flex-col">
              <Detect
                label={project.category}
                className="[--det-pad:8px] [--det-arm:18px] mt-8 mx-2"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-surface border border-line">
                  <Image
                    src={project.image}
                    alt={`Logo ${project.title}`}
                    fill
                    sizes="(max-width: 768px) 92vw, 540px"
                    className="object-cover"
                  />
                </div>
              </Detect>

              <h3 className="display mt-8 text-[clamp(1.75rem,3vw,2.5rem)]">
                {project.title}
              </h3>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted max-w-lg">
                {project.description}
              </p>
              <p className="mt-4 font-mono text-sm">
                {project.technologies.join(" · ")}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-1">
                {project.caseStudyHref && (
                  <Link href={project.caseStudyHref} className="btn-primary mr-1">
                    Baca studi kasus
                  </Link>
                )}
                {project.live && <ExternalLink href={project.live}>Live demo</ExternalLink>}
                <ExternalLink href={project.github}>Kode di GitHub</ExternalLink>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-24">
          <h3 className="font-mono text-sm text-muted mb-4">
            Proyek lainnya ({others.length})
          </h3>
          <ul className="border-t border-ink">
            {others.map((project) => (
              <li
                key={project.id}
                className="grid grid-cols-[4rem_1fr] sm:grid-cols-[5rem_1fr_auto] gap-x-5 sm:gap-x-8 gap-y-2 py-6 border-b border-line items-start"
              >
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 overflow-hidden border border-line bg-surface">
                  <Image
                    src={project.image}
                    alt={`Logo ${project.title}`}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h4 className="text-xl sm:text-2xl font-bold tracking-tight">
                      {project.title}
                    </h4>
                    <span className="font-mono text-xs text-muted">{project.category}</span>
                  </div>
                  <p className="mt-1.5 text-sm sm:text-base text-muted leading-relaxed max-w-2xl">
                    {project.description}
                  </p>
                  <p className="mt-2 font-mono text-xs sm:text-sm">
                    {project.technologies.join(" · ")}
                  </p>
                </div>

                <div className="col-start-2 sm:col-start-auto sm:pt-1">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-link whitespace-nowrap"
                  >
                    Repositori
                    <span className="sr-only"> {project.title} (tab baru)</span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Projects;
