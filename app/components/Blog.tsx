"use client";

import { useState, useRef, useEffect } from "react";
import SectionHeader from "./SectionHeader";

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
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
    readTime: "8 min read",
    tags: ["IoT", "Arduino", "Node.js", "Sensor"],
  },
  {
    id: 2,
    title: "Optimasi Performa Website dengan Next.js dan Lighthouse",
    excerpt:
      "Panduan mengenai teknik peningkatan performa halaman web modern di Next.js dengan pengukuran yang terstruktur.",
    category: "Web Development",
    date: "10 Desember 2024",
    readTime: "6 min read",
    tags: ["Next.js", "Performance", "Lighthouse", "SEO"],
  },
  {
    id: 3,
    title: "Implementasi Machine Learning untuk Prediksi IPK Mahasiswa",
    excerpt:
      "Proyek penelitian menggunakan algoritma Random Forest untuk memprediksi IPK mahasiswa berdasarkan data akademik.",
    category: "Machine Learning",
    date: "5 Desember 2024",
    readTime: "10 min read",
    tags: ["Python", "Scikit-learn", "Data Science", "Education"],
  },
  {
    id: 4,
    title: "Tutorial: Membuat REST API dengan Express.js dan MongoDB",
    excerpt:
      "Panduan bertahap membangun REST API yang terstruktur menggunakan Express.js, MongoDB, dan autentikasi JWT.",
    category: "Backend Development",
    date: "1 Desember 2024",
    readTime: "12 min read",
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
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedPost]);

  return (
    <section id="blog" className="py-14 sm:py-16">
      <SectionHeader
        index="06"
        title="Tulisan Teknis"
        subtitle="Catatan teknis seputar pengembangan web, sistem tertanam, dan machine learning."
      />

      <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border-b border-zinc-200 dark:border-zinc-800">
        {blogPosts.map((post) => (
          <article
            key={post.id}
            className="py-6 first:pt-0 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
          >
            <div className="md:col-span-4 flex flex-col gap-1">
              <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400">
                {post.category}
              </span>
              <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                {post.date} · {post.readTime}
              </span>
            </div>

            <div className="md:col-span-8">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                {post.title}
              </h3>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
                {post.excerpt}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <ul className="flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <li
                      key={tag}
                      className="px-2 py-0.5 rounded text-xs font-mono bg-stone-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                    >
                      #{tag}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => setSelectedPost(post)}
                  className="inline-flex items-center min-h-[44px] px-3 text-sm font-medium text-emerald-700 dark:text-emerald-400 hover:underline underline-offset-4"
                >
                  Baca Ringkasan
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setSelectedPost(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            setSelectedPost(null);
          }
        }}
        aria-labelledby="blog-dialog-title"
        className="w-[calc(100%-2rem)] max-w-xl rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-50 p-0 shadow-xl backdrop:bg-zinc-950/50"
      >
        {selectedPost && (
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="font-mono text-xs text-emerald-700 dark:text-emerald-400 mb-1">
                  {selectedPost.category} · {selectedPost.date}
                </p>
                <h3
                  id="blog-dialog-title"
                  className="text-xl font-semibold text-zinc-900 dark:text-zinc-50"
                >
                  {selectedPost.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                aria-label="Tutup ringkasan tulisan"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 shrink-0"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.75}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed mb-5">
              {selectedPost.excerpt}
            </p>

            <div className="p-4 rounded-lg bg-stone-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 mb-6">
              {/* TODO: Link to dedicated /blog/[id] route once full markdown articles are published. */}
              Naskah lengkap artikel ini sedang disiapkan (Segera hadir). Ringkasan di atas merupakan abstrak topik yang dibahas.
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <ul className="flex flex-wrap gap-1.5">
                {selectedPost.tags.map((tag) => (
                  <li
                    key={tag}
                    className="px-2 py-0.5 rounded text-xs font-mono bg-stone-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                  >
                    #{tag}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="btn-secondary"
              >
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
