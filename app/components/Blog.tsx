"use client";

import { useState, useRef, useEffect } from "react";
import SectionHeader from "./SectionHeader";

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  tags: string[];
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Membangun Sistem IoT untuk Monitoring Lingkungan Kampus",
    excerpt:
      "Studi kasus lengkap tentang pengembangan sistem monitoring suhu, kelembaban, dan kualitas udara menggunakan Arduino dan Node.js.",
    category: "IoT & Embedded Systems",
    date: "15 Desember 2024",
    tags: ["IoT", "Arduino", "Node.js", "Sensor"],
  },
  {
    id: 2,
    title: "Optimasi Performa Website dengan Next.js dan Lighthouse",
    excerpt:
      "Panduan mengenai teknik peningkatan performa halaman web modern di Next.js dengan pengukuran yang terstruktur.",
    category: "Web Development",
    date: "10 Desember 2024",
    tags: ["Next.js", "Performance", "Lighthouse", "SEO"],
  },
  {
    id: 3,
    title: "Implementasi Machine Learning untuk Prediksi IPK Mahasiswa",
    excerpt:
      "Proyek penelitian menggunakan algoritma Random Forest untuk memprediksi IPK mahasiswa berdasarkan data akademik.",
    category: "Machine Learning",
    date: "5 Desember 2024",
    tags: ["Python", "Scikit-learn", "Data Science", "Education"],
  },
  {
    id: 4,
    title: "Tutorial: Membuat REST API dengan Express.js dan MongoDB",
    excerpt:
      "Panduan bertahap membangun REST API yang terstruktur menggunakan Express.js, MongoDB, dan autentikasi JWT.",
    category: "Backend Development",
    date: "1 Desember 2024",
    tags: ["Express.js", "MongoDB", "JWT", "API"],
  },
];

const Blog = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedPost) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedPost]);

  return (
    <section id="blog" className="py-20 sm:py-28 border-t border-line">
      <div className="wrap">
        <SectionHeader
          index="05"
          title="Tulisan"
          meta={`${blogPosts.length} draf`}
          intro="Catatan teknis yang sedang saya tulis. Naskah lengkap belum terbit, tiap judul sudah punya ringkasan."
        />

        <ul className="border-t border-ink">
          {blogPosts.map((post) => (
            <li
              key={post.id}
              className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-7 border-b border-line md:items-center"
            >
              <div className="md:col-span-3 font-mono text-sm text-muted">
                <p>{post.date}</p>
                <p>{post.category}</p>
              </div>

              <div className="md:col-span-6">
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight leading-snug">
                  {post.title}
                </h3>
                <p className="mt-2 font-mono text-xs text-muted">
                  {post.tags.map((tag) => `#${tag}`).join("  ")}
                </p>
              </div>

              <div className="md:col-span-3 md:text-right">
                <button
                  type="button"
                  onClick={() => setSelectedPost(post)}
                  className="btn-link"
                >
                  Baca ringkasan
                  <span className="sr-only">: {post.title}</span>
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setSelectedPost(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setSelectedPost(null);
        }}
        aria-labelledby="blog-dialog-title"
        className="w-[calc(100%-2rem)] max-w-xl rounded-[2px] border border-ink bg-paper text-ink p-0 backdrop:bg-black/60"
      >
        {selectedPost && (
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-muted">
                  {selectedPost.category} · {selectedPost.date}
                </p>
                <h3 id="blog-dialog-title" className="mt-2 text-2xl font-bold tracking-tight leading-snug">
                  {selectedPost.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                aria-label="Tutup ringkasan tulisan"
                className="inline-flex items-center justify-center w-11 h-11 shrink-0 rounded-[2px] border border-line hover:border-ink active:bg-ink/10 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="square" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <p className="mt-5 text-base leading-relaxed">{selectedPost.excerpt}</p>

            <p className="mt-5 p-4 bg-surface border border-line text-sm text-muted">
              {/* TODO: Link to dedicated /blog/[id] route once full markdown articles are published. */}
              Naskah lengkap segera hadir. Ringkasan di atas adalah abstrak topik yang akan dibahas.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-xs text-muted">
                {selectedPost.tags.map((tag) => `#${tag}`).join("  ")}
              </p>
              <button type="button" onClick={() => setSelectedPost(null)} className="btn-secondary">
                Tutup
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};

export default Blog;
