interface SectionHeaderProps {
  index: string;
  title: string;
  subtitle?: string;
}

const SectionHeader = ({ index, title, subtitle }: SectionHeaderProps) => {
  return (
    <div className="border-t border-zinc-200 dark:border-zinc-800 pt-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-xs tracking-wider text-emerald-700 dark:text-emerald-400">
          {index}
        </span>
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-md">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
