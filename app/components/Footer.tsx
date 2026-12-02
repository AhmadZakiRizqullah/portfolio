import Link from "next/link";

const Footer = () => {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 mt-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-zinc-600 dark:text-zinc-400">
        <p>
          &copy; {new Date().getFullYear()} Ahmad Zaki. Teknik Komputer, Universitas Pendidikan Indonesia.
        </p>
        <div className="flex items-center gap-6">
          <Link
            href="/#projects"
            className="inline-flex items-center min-h-[44px] hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors"
          >
            Proyek
          </Link>
          <Link
            href="/#contact"
            className="inline-flex items-center min-h-[44px] hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors"
          >
            Kontak
          </Link>
          <a
            href="#top"
            className="inline-flex items-center min-h-[44px] font-medium text-emerald-700 dark:text-emerald-400 hover:underline"
          >
            Kembali ke atas
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
