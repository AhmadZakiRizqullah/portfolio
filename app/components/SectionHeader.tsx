import Detect from "./Detect";

interface SectionHeaderProps {
  index: string;
  title: string;
  meta: string;
  intro?: string;
  introClassName?: string;
}

const SectionHeader = ({
  index,
  title,
  meta,
  intro,
  introClassName = "text-muted",
}: SectionHeaderProps) => {
  return (
    <div className="section-head grid gap-6 md:grid-cols-12 md:items-end mb-12 sm:mb-16">
      <div className="md:col-span-7 pt-8">
        <Detect
          label={`${index} · ${meta}`}
          className="det-lock inline-block [--det-pad:12px] ml-3"
        >
          <h2 className="display text-[clamp(2.25rem,4.5vw,3.75rem)]">{title}</h2>
        </Detect>
      </div>
      {intro && (
        <p
          className={`md:col-span-5 text-base sm:text-lg leading-relaxed max-w-md ${introClassName}`}
        >
          {intro}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
