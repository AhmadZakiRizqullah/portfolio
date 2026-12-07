import Image from "next/image";
import Detect from "./Detect";

// Box positions are percentages of the square Profile.jpg, placed by hand.
const detections = [
  { label: "face: ahmad_zaki", variant: "box" as const, side: "top" as const, style: { left: "41%", top: "13.5%", width: "17%", height: "19%" }, delay: 200 },
  { label: "microphone", variant: "box" as const, side: "bottom" as const, style: { left: "31.5%", top: "28.5%", width: "12.5%", height: "12.5%" }, delay: 450 },
];

const focusAreas = ["face_recognition", "smart_cctv", "vehicle_counter"];

const Hero = () => {
  return (
    <section id="top" className="pt-10 sm:pt-16">
      <div className="wrap grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-end">
        <div className="lg:col-span-7">
          <h1 className="display text-[clamp(3rem,7vw,5.75rem)]">
            Ahmad Zaki
            <br />
            Rizqullah
          </h1>

          <p className="mt-8 text-xl sm:text-2xl leading-snug font-medium max-w-xl">
            Engineer Intern di PT Irostech Solusi Inteligen. Saya membangun face
            recognition untuk smart home, serta smart CCTV dan vehicle counter
            untuk smart city.
          </p>
          <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed max-w-xl">
            Mahasiswa S1 Teknik Komputer, Universitas Pendidikan Indonesia.
            Sebelumnya meneliti computer vision di Badan Riset dan Inovasi
            Nasional.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary">
              Lihat Proyek
            </a>
            <a href="/cv.pdf" download="CV-Ahmad-Zaki.pdf" className="btn-secondary">
              Unduh CV (PDF)
            </a>
            <a href="#contact" className="btn-link ml-2">
              Kirim pesan
            </a>
          </div>
        </div>

        <figure className="lg:col-span-5 w-full max-w-[480px] lg:justify-self-end">
          <Detect className="[--det-pad:10px] [--det-color:var(--ink)] [--det-arm:22px]">
            <div className="relative aspect-square w-full bg-surface">
              <Image
                src="/image/Profile.jpg"
                alt="Ahmad Zaki Rizqullah berbicara memegang mikrofon, memakai jas almamater UPI"
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 92vw, 480px"
                className="object-cover"
              />
              {detections.map((d) => (
                <Detect
                  key={d.label}
                  label={d.label}
                  variant={d.variant}
                  labelSide={d.side}
                  className="det-draw !absolute"
                  style={{ ...d.style, ["--delay" as string]: `${d.delay}ms` }}
                />
              ))}
            </div>
          </Detect>
          <figcaption className="mt-5 flex flex-wrap justify-between gap-x-4 gap-y-1 font-mono text-xs text-muted">
            <span>Bandung, Indonesia</span>
            <span>Kotak deteksi di foto ini ilustrasi, bukan output model</span>
          </figcaption>
        </figure>
      </div>

      <div className="mt-16 sm:mt-24 border-y border-line">
        <div className="wrap py-4 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-sm">
          <span className="text-muted">Sedang dikerjakan, sejak Juni 2026:</span>
          {focusAreas.map((area) => (
            <span key={area} className="font-medium">
              {area}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
