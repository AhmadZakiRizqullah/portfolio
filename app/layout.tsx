import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

// Archivo: a grotesk with a real width axis, so headings can run heavy and
// condensed (the "spec plate" voice) while body text stays at normal width.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

// IBM Plex Mono: used only for detection labels, dates and tech names,
// the places where the page speaks like model output.
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ahmad Zaki Rizqullah | Computer Vision & IoT",
  description:
    "Portofolio Ahmad Zaki Rizqullah, mahasiswa Teknik Komputer UPI dan Engineer Intern yang membangun face recognition, smart CCTV, dan vehicle counter.",
};

// Applies the saved or system theme before first paint, so dark mode does not flash.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        {/* The site ships its own dark theme; this tells the Dark Reader extension
            to leave the page alone, so it does not rewrite the DOM before hydration. */}
        <meta name="darkreader-lock" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${archivo.variable} ${plexMono.variable} font-sans antialiased bg-paper text-ink`}
      >
        {children}
      </body>
    </html>
  );
}
