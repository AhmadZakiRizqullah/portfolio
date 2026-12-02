"use client";

import { useState, FormEvent } from "react";
import SectionHeader from "./SectionHeader";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "sent">("idle");
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim()) nextErrors.name = "Nama lengkap wajib diisi.";
    if (!email.trim()) {
      nextErrors.email = "Email wajib diisi.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Format email belum valid.";
    }
    if (!subject.trim()) nextErrors.subject = "Subjek pesan wajib diisi.";
    if (!message.trim()) nextErrors.message = "Isi pesan wajib diisi.";
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("idle");
      return;
    }

    setErrors({});
    setStatus("submitting");

    const mailtoUrl = `mailto:ahmadzakirizqullah05@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(
      `Nama: ${name}\nEmail: ${email}\n\n${message}`
    )}`;

    window.location.href = mailtoUrl;
    setStatus("sent");
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("ahmadzakirizqullah05@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="py-14 sm:py-16">
      <SectionHeader
        index="07"
        title="Hubungi Saya"
        subtitle="Terbuka untuk diskusi proyek perangkat lunak, riset AI, dan peluang kolaborasi."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="surface-card p-6 space-y-5">
            <div>
              <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                Email
              </p>
              <a
                href="mailto:ahmadzakirizqullah05@gmail.com"
                className="text-sm sm:text-base font-medium text-zinc-900 dark:text-zinc-100 hover:text-emerald-700 dark:hover:text-emerald-400 break-all transition-colors"
              >
                ahmadzakirizqullah05@gmail.com
              </a>
            </div>

            <div>
              <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                Telepon
              </p>
              <a
                href="tel:+6281220842580"
                className="text-sm sm:text-base font-medium text-zinc-900 dark:text-zinc-100 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
              >
                +62 812-2084-2580
              </a>
            </div>

            <div>
              <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                Lokasi & Institusi
              </p>
              <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300">
                Bandung, Indonesia
              </p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                S1 Teknik Komputer, Universitas Pendidikan Indonesia
              </p>
            </div>

            <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800">
              <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400 mb-3">
                Media Sosial
              </p>
              <div className="flex flex-wrap gap-2">
                <a
                  href="https://github.com/AhmadZakiRizqullah"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Profil GitHub Ahmad Zaki"
                  className="inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-stone-50 dark:bg-zinc-950 text-sm text-zinc-800 dark:text-zinc-200 hover:border-zinc-900 dark:hover:border-zinc-400 transition-colors"
                >
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  <span>GitHub</span>
                </a>
                <a
                  href="https://linkedin.com/in/ahmadzakirizqullah"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Profil LinkedIn Ahmad Zaki"
                  className="inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-stone-50 dark:bg-zinc-950 text-sm text-zinc-800 dark:text-zinc-200 hover:border-zinc-900 dark:hover:border-zinc-400 transition-colors"
                >
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://instagram.com/zakirzqllh_"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Profil Instagram Ahmad Zaki"
                  className="inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-stone-50 dark:bg-zinc-950 text-sm text-zinc-800 dark:text-zinc-200 hover:border-zinc-900 dark:hover:border-zinc-400 transition-colors"
                >
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.418-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.928.875 1.418 2.026 1.418 3.323s-.49 2.448-1.418 3.244c-.875.807-2.026 1.297-3.323 1.297zm7.83-9.781c-.49 0-.928-.175-1.297-.49-.368-.315-.49-.753-.49-1.243 0-.49.122-.928.49-1.243.369-.315.807-.49 1.297-.49s.928.175 1.297.49c.368.315.49.753.49 1.243 0 .49-.122.928-.49 1.243-.369.315-.807.49-1.297.49z" />
                  </svg>
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 surface-card p-6 sm:p-8">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-5">
            Kirim Pesan
          </h3>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                >
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors({ ...errors, name: undefined });
                  }}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className="form-input"
                  placeholder="Nama Anda"
                />
                {errors.name && (
                  <p id="name-error" className="mt-1 text-xs text-red-700 dark:text-red-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors({ ...errors, email: undefined });
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className="form-input"
                  placeholder="email@example.com"
                />
                {errors.email && (
                  <p id="email-error" className="mt-1 text-xs text-red-700 dark:text-red-400">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
              >
                Subjek
              </label>
              <input
                type="text"
                id="subject"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (errors.subject) setErrors({ ...errors, subject: undefined });
                }}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? "subject-error" : undefined}
                className="form-input"
                placeholder="Topik diskusi atau kolaborasi"
              />
              {errors.subject && (
                <p id="subject-error" className="mt-1 text-xs text-red-700 dark:text-red-400">
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
              >
                Pesan
              </label>
              <textarea
                id="message"
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors({ ...errors, message: undefined });
                }}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
                className="form-input resize-y"
                placeholder="Tulis pesan Anda di sini..."
              />
              {errors.message && (
                <p id="message-error" className="mt-1 text-xs text-red-700 dark:text-red-400">
                  {errors.message}
                </p>
              )}
            </div>

            {status === "sent" && (
              <div
                role="status"
                className="p-3.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-sm text-emerald-900 dark:text-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <span>
                  Draf pesan dibuka di aplikasi email Anda. Jika tidak terbuka otomatis, salin alamat email saya.
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="text-xs font-medium underline underline-offset-4 shrink-0 text-left"
                >
                  {copied ? "Email tersalin" : "Salin email"}
                </button>
              </div>
            )}

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="btn-primary disabled:opacity-60"
              >
                {status === "submitting" ? "Membuka Email..." : "Kirim Pesan"}
              </button>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn-secondary"
              >
                {copied ? "Alamat Email Tersalin" : "Salin Alamat Email"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
