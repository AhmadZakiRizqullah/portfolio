import Image from "next/image";
import Link from "next/link";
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
    title: "Go Mulung - Sistem Pendaftaran Driver",
    description:
      "Website untuk pendaftaran driver layanan transportasi sampah Go-mulung dengan sistem manajemen pengguna dan pelacakan real-time.",
    image: "/image/Mulung.png",
    technologies: ["React", "Node.js", "MongoDB", "TailwindCSS"],
    category: "Web Development",
    github: "https://github.com/AhmadZakiRizqullah/go-mulung",
    live: "https://go-mulung.vercel.app",
    caseStudyHref: "/projectAlpha",
    featured: true,
  },
  {
    id: 2,
    title: "Penilaian Proker HIMA",
    description:
      "Sistem penilaian proker Himpunan Mahasiswa Teknik Komputer UPI dengan fitur penilaian, umpan balik dosen, dan dashboard organisator.",
    image: "/image/LogoPPK.png",
    technologies: ["PHP", "MySQL", "Bootstrap", "CSS"],
    category: "Web Development",
    github: "https://github.com/AhmadZakiRizqullah/ProgramPenilaianProkerHIMA",
    live: null,
  },
  {
    id: 3,
    title: "Guitar Chord AI Master",
    description:
      "Sistem edukasi chord gitar untuk pemula dengan integrasi YOLOv8 untuk mendeteksi posisi chord secara langsung.",
    image: "/image/GuitarChordAI.png",
    technologies: ["Python", "YOLOv8", "Flask", "JavaScript", "PHP"],
    category: "AI & Web Development",
    github: "https://github.com/AhmadZakiRizqullah/GuitarChordAI",
    live: null,
  },
  {
    id: 4,
    title: "IoT Distance Monitoring",
    description:
      "Sistem pemantauan jarak lingkungan kampus menggunakan sensor HC-SR04 dan Arduino yang terhubung ke web.",
    image: "/image/iot-project.png",
    technologies: ["Arduino", "Node.js", "MQTT", "React"],
    category: "IoT & Embedded",
    github: "https://github.com/AhmadZakiRizqullah/iot-campus",
    live: null,
  },
  {
    id: 5,
    title: "House Price Prediction",
    description:
      "Analisis prediksi harga rumah di Bandung menggunakan metode regresi linier berbasis data historis.",
    image: "/image/ml-project.png",
    technologies: ["Python", "Google Colab"],
    category: "Data & Statistics",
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
    category: "Mobile Development",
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
    category: "Mobile Development",
    github: "https://github.com/AhmadZakiRizqullah/KalkulatorSaham",
    live: null,
  },
  {
    id: 8,
    title: "Nexus Cow",
    description:
      "Sistem pemantauan kesehatan dan lokasi ternak sapi berbasis modul GPS, ESP32, dan protokol MQTT.",
    image: "/image/NexusCow.png",
    technologies: ["PHP", "ESP32", "GPS", "MQTT"],
    category: "IoT & Web",
    github: "https://github.com/AhmadZakiRizqullah/NexusCow",
    live: null,
  },
  {
    id: 9,
    title: "CodeLab OS",
    description:
      "Sistem operasi kustom untuk kebutuhan praktikum pemrograman mahasiswa baru Teknik Komputer.",
    image: "/image/CodeLab.png",
    technologies: ["Operating System"],
    category: "Systems",
    github: "https://github.com/AhmadZakiRizqullah/CodeLabOS",
    live: null,
  },
];

const Projects = () => {
  const featuredProject = projects.find((project) => project.featured);
  const regularProjects = projects.filter((project) => !project.featured);

  return (
    <section id="projects" className="py-14 sm:py-16">
      <SectionHeader
        index="05"
        title="Proyek Unggulan"
        subtitle="Implementasi nyata dari sistem web, aplikasi mobile, IoT, dan kecerdasan buatan."
      />

      {featuredProject && (
        <article className="surface-card overflow-hidden mb-10 grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:min-h-[300px] bg-stone-100 dark:bg-zinc-800 border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-zinc-800">
            <Image
              src={featuredProject.image}
              alt={featuredProject.title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-mono text-xs uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  Proyek Utama · {featuredProject.category}
                </span>
              </div>
              <h3 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mb-3">
                {featuredProject.title}
              </h3>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5">
                {featuredProject.description}
              </p>

              <ul className="flex flex-wrap gap-2 mb-6">
                {featuredProject.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="px-2.5 py-1 rounded text-xs font-mono bg-stone-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3">
              {featuredProject.live && (
                <a
                  href={featuredProject.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Live Demo
                </a>
              )}
              {featuredProject.caseStudyHref && (
                <Link href={featuredProject.caseStudyHref} className="btn-secondary">
                  Detail Proyek
                </Link>
              )}
              <a
                href={featuredProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                GitHub
              </a>
            </div>
          </div>
        </article>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {regularProjects.map((project) => (
          <article
            key={project.id}
            className="surface-card overflow-hidden flex flex-col justify-between hover:border-zinc-400 dark:hover:border-zinc-600"
          >
            <div>
              <div className="relative aspect-[16/10] w-full bg-stone-100 dark:bg-zinc-800 border-b border-zinc-200 dark:border-zinc-800">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>

              <div className="p-5">
                <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400 mb-1.5">
                  {project.category}
                </p>
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
                  {project.description}
                </p>
              </div>
            </div>

            <div className="px-5 pb-5 pt-2 flex flex-col gap-4">
              <ul className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="px-2 py-0.5 rounded text-xs font-mono bg-stone-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="flex gap-2">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full"
                >
                  Lihat Repositori
                </a>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary w-full"
                  >
                    Demo
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
