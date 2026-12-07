import Link from "next/link";

const Footer = () => {
  return (
    <footer className="border-t border-ink">
      <div className="wrap py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
        <p className="font-mono text-muted">
          &copy; {new Date().getFullYear()} Ahmad Zaki Rizqullah
        </p>
        <div className="flex flex-wrap items-center gap-x-6">
          <Link href="/#projects" className="btn-link font-medium">
            Proyek
          </Link>
          <Link href="/#contact" className="btn-link font-medium">
            Kontak
          </Link>
          <a href="#top" className="btn-link font-medium">
            Kembali ke atas
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
