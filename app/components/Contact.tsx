"use client";

import { useState, FormEvent } from "react";
import SectionHeader from "./SectionHeader";

const EMAIL = "ahmadzakirizqullah05@gmail.com";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type Field = keyof FormErrors;

const socials = [
  { label: "GitHub", href: "https://github.com/AhmadZakiRizqullah" },
  { label: "LinkedIn", href: "https://linkedin.com/in/ahmadzakirizqullah" },
  { label: "Instagram", href: "https://instagram.com/zakirzqllh_" },
];

const Contact = () => {
  const [values, setValues] = useState<Record<Field, string>>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "sent">("idle");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");

  const update = (field: Field, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim()) next.name = "Nama wajib diisi.";
    if (!values.email.trim()) {
      next.email = "Email wajib diisi.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      next.email = "Format email belum valid, contoh: nama@domain.com.";
    }
    if (!values.subject.trim()) next.subject = "Subjek wajib diisi.";
    if (!values.message.trim()) next.message = "Pesan wajib diisi.";
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("idle");
      const firstInvalid = Object.keys(validationErrors)[0];
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setErrors({});
    setStatus("submitting");

    const mailtoUrl = `mailto:${EMAIL}?subject=${encodeURIComponent(
      values.subject
    )}&body=${encodeURIComponent(
      `Nama: ${values.name}\nEmail: ${values.email}\n\n${values.message}`
    )}`;

    window.location.href = mailtoUrl;
    setStatus("sent");
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
    setTimeout(() => setCopyState("idle"), 3000);
  };

  const copyLabel =
    copyState === "copied"
      ? "Email tersalin"
      : copyState === "failed"
        ? "Gagal menyalin, salin manual"
        : "Salin alamat email";

  const fields: { id: Field; label: string; placeholder: string; type?: string }[] = [
    { id: "name", label: "Nama", placeholder: "Nama Anda" },
    { id: "email", label: "Email", placeholder: "email@example.com", type: "email" },
    { id: "subject", label: "Subjek", placeholder: "Magang, riset, atau proyek" },
  ];

  return (
    <section id="contact" className="py-20 sm:py-28 border-t border-line">
      <div className="wrap">
        <SectionHeader index="06" title="Kontak" meta="Bandung, ID" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-2xl sm:text-3xl leading-snug font-semibold tracking-tight max-w-lg">
              Terbuka untuk magang, kolaborasi riset computer vision, dan proyek
              IoT atau web.
            </p>

            <div className="mt-10">
              <p className="font-mono text-sm text-muted">Email</p>
              <a
                href={`mailto:${EMAIL}`}
                className="mt-1 inline-flex items-center min-h-[44px] text-xl sm:text-2xl font-bold break-all underline decoration-signal decoration-2 underline-offset-[6px] hover:text-signal-ink transition-colors"
              >
                {EMAIL}
              </a>
              <div className="mt-2" aria-live="polite">
                <button type="button" onClick={handleCopyEmail} className="btn-link">
                  {copyLabel}
                </button>
              </div>
            </div>

            <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <dt className="font-mono text-sm text-muted">Telepon</dt>
                <dd>
                  <a href="tel:+6281220842580" className="inline-flex items-center min-h-[44px] text-lg font-semibold hover:text-signal-ink transition-colors">
                    +62 812-2084-2580
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-sm text-muted">Profil</dt>
                <dd className="flex flex-wrap gap-x-5">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-link text-base"
                    >
                      {s.label}
                      <span className="sr-only"> (tab baru)</span>
                    </a>
                  ))}
                </dd>
              </div>
            </dl>

            <div className="mt-10 pt-8 border-t border-line">
              <p className="font-mono text-sm text-muted">Curriculum vitae</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
                <a href="/cv.pdf" download="CV-Ahmad-Zaki.pdf" className="btn-primary">
                  Unduh CV (PDF)
                </a>
                <a href="/cv.pdf" target="_blank" rel="noopener noreferrer" className="btn-link">
                  Buka di tab baru
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-surface border border-line p-6 sm:p-9">
            <h3 className="font-mono text-sm text-muted">Kirim pesan</h3>
            <p className="mt-2 text-sm text-muted">
              Form ini membuka aplikasi email Anda dengan pesan yang sudah terisi.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              {fields.map((f) => (
                <div key={f.id}>
                  <label htmlFor={f.id} className="block text-sm font-semibold mb-1.5">
                    {f.label}
                  </label>
                  <input
                    id={f.id}
                    type={f.type ?? "text"}
                    value={values[f.id]}
                    onChange={(e) => update(f.id, e.target.value)}
                    aria-invalid={Boolean(errors[f.id])}
                    aria-describedby={errors[f.id] ? `${f.id}-error` : undefined}
                    placeholder={f.placeholder}
                    className="form-input"
                  />
                  {errors[f.id] && (
                    <p id={`${f.id}-error`} className="mt-1.5 text-sm text-red-700 dark:text-red-400">
                      {errors[f.id]}
                    </p>
                  )}
                </div>
              ))}

              <div>
                <label htmlFor="message" className="block text-sm font-semibold mb-1.5">
                  Pesan
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => update("message", e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  placeholder="Tulis pesan Anda di sini..."
                  className="form-input resize-y"
                />
                {errors.message && (
                  <p id="message-error" className="mt-1.5 text-sm text-red-700 dark:text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {status === "sent" && (
                <p role="status" className="p-4 border border-ink text-sm leading-relaxed">
                  Draf pesan dibuka di aplikasi email Anda. Kalau tidak muncul,
                  kirim langsung ke {EMAIL}.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="btn-primary w-full sm:w-auto"
              >
                {status === "submitting" ? "Membuka aplikasi email..." : "Kirim pesan"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
