import SectionHeader from "./SectionHeader";

const skillCategories = [
  {
    category: "Frontend & Mobile",
    skills: ["React", "Next.js", "TypeScript", "TailwindCSS", "Flutter", "JavaScript"],
  },
  {
    category: "Backend & Systems",
    skills: ["Node.js", "Express.js", "PHP", "Python", "Java", "C++"],
  },
  {
    category: "Database & Cloud",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Firebase", "AWS", "Docker"],
  },
  {
    category: "Artificial Intelligence",
    skills: ["Python", "TensorFlow", "PyTorch", "OpenCV", "Keras", "CNN / YOLOv8"],
  },
  {
    category: "Tools & Hardware",
    skills: ["Git", "Cisco Packet Tracer", "Figma", "Postman", "Anaconda", "Eagle PCB"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-14 sm:py-16">
      <SectionHeader
        index="04"
        title="Keahlian & Teknologi"
        subtitle="Stack yang digunakan dalam proyek web, aplikasi mobile, sistem tertanam, dan riset AI."
      />

      <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border-b border-zinc-200 dark:border-zinc-800">
        {skillCategories.map((group) => (
          <div
            key={group.category}
            className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
          >
            <h3 className="md:col-span-4 text-sm font-medium text-zinc-900 dark:text-zinc-100">
              {group.category}
            </h3>
            <ul className="md:col-span-8 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li
                  key={`${group.category}-${skill}`}
                  className="px-3 py-1.5 rounded-md text-xs sm:text-sm font-mono bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
