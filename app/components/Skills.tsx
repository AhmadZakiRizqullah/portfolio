import Detect from "./Detect";
import SectionHeader from "./SectionHeader";

const focus = {
  category: "Artificial Intelligence",
  skills: ["Python", "OpenCV", "YOLOv8", "TensorFlow", "PyTorch", "Keras", "CNN"],
};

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
    category: "Tools & Hardware",
    skills: ["Git", "Cisco Packet Tracer", "Figma", "Postman", "Anaconda", "Eagle PCB"],
  },
];

// The AI stack is what the experience section proves, so it gets the large,
// framed column; the supporting stacks are plain lists.
const Skills = () => {
  return (
    <section id="skills" className="py-20 sm:py-28 border-t border-line">
      <div className="wrap">
        <SectionHeader
          index="03"
          title="Keahlian"
          meta={`${skillCategories.length + 1} kategori`}
          intro="Stack yang saya pakai di riset, magang, dan proyek kuliah."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12">
          <Detect
            label="fokus utama"
            className="lg:col-span-5 [--det-pad:0px] [--det-arm:20px] mt-6 p-7 sm:p-9 bg-surface"
          >
            <h3 className="font-mono text-sm text-muted">{focus.category}</h3>
            <ul className="mt-5 space-y-1">
              {focus.skills.map((skill) => (
                <li key={skill} className="display text-[clamp(2rem,4vw,2.75rem)] leading-[1.05]">
                  {skill}
                </li>
              ))}
            </ul>
          </Detect>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10 lg:pt-6">
            {skillCategories.map((group) => (
              <div key={group.category}>
                <h3 className="font-mono text-sm text-muted pb-3 border-b border-ink">
                  {group.category}
                </h3>
                <ul className="mt-3 divide-y divide-line">
                  {group.skills.map((skill) => (
                    <li key={skill} className="py-2 text-lg font-semibold">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
