import Image from "next/image";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  APK_CUSTOMER,
  APK_DRIVER,
  APK_VERSION_CUSTOMER,
  APK_VERSION_DRIVER,
  WA_ADMIN_LINK,
} from "@/lib/constants";

const FEATURES = [
  {
    icon: <IconReceipt />,
    title: "Harga Langsung Kelihatan",
    desc: "Rincian harga dan biaya transparan sejak awal. Tidak ada biaya tersembunyi.",
    live: false,
  },
  {
    icon: <IconQr />,
    title: "Bayar DP atau Lunas",
    desc: "Kemudahan pembayaran fleksibel dengan QRIS. Bisa pilih bayar DP dulu atau langsung lunas.",
    live: false,
  },
  {
    icon: <IconPin />,
    title: "Pantau Posisi Armada",
    desc: "Lacak armada secara real-time via aplikasi. Memberikan kepastian posisi kendaraan Anda.",
    live: true,
  },
];

const STEPS = [
  { n: "1", t: "Unduh APK", d: "Install aplikasi GoElf dari tombol di atas." },
  { n: "2", t: "Google Login", d: "Masuk sekali dengan akun Google Anda." },
  { n: "3", t: "Isi Titik Jalan & Tanggal", d: "Tentukan rute jemput, tujuan, dan jadwal rombongan." },
  { n: "4", t: "Bayar / Cash → Live Tracking", d: "Lunasi DP atau cash, lalu pantau armada bergerak." },
];

const FAQS = [
  {
    q: "Bagaimana cara bayarnya?",
    a: "Kami mendukung pembayaran fleksibel melalui QRIS, DP (Down Payment), atau langsung Lunas saat pemesanan.",
  },
  {
    q: "Apakah semua driver terverifikasi?",
    a: "Ya, seluruh mitra driver GoElf telah melalui proses verifikasi dokumen dan pelatihan standar pelayanan.",
  },
  {
    q: "Area layanan GoElf?",
    a: "Saat ini kami fokus melayani area Indramayu dan sekitarnya untuk perjalanan ke berbagai destinasi.",
  },
  {
    q: "Bahasa apa yang didukung?",
    a: "Aplikasi kami saat ini mendukung Bahasa Indonesia untuk memudahkan pengguna lokal.",
  },
];

export function Landing() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Nav />
      <Hero />
      <Features />
      <HowToOrder />
      <CtaBanner />
      <Downloads />
      <Faq />
      <Footer />
    </div>
  );
}

/* ---------- Nav ---------- */

function Nav() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/images/goelf_logo.png" alt="GoElf Logo" width={40} height={40} className="h-10 w-auto" />
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-muted md:flex">
          {[
            ["#features", "Features"],
            ["#how-to-order", "How to Order"],
            ["#faq", "FAQ"],
          ].map(([href, label]) => (
            <a key={href} href={href} className="transition-colors hover:text-primary">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href="#download"
            className="rounded-lg bg-primary-container px-6 py-3 text-lg font-medium text-foreground transition-transform duration-300 hover:scale-95"
          >
            Unduh APK
          </a>
        </div>
      </div>
    </header>
  );
}

/* ---------- Hero ---------- */

function Hero() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-16 pt-32">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
            Sewa Elf Rombongan, No Ribet
          </h1>
          <p className="max-w-md text-base text-muted">
            Booking sendiri, harga transparan, bayar DP/Lunas, pantau armada live.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={APK_CUSTOMER}
              className="flex items-center gap-2 rounded-lg border border-primary-container px-6 py-3 text-lg font-medium text-primary transition-colors hover:bg-primary-container/10"
            >
              <IconDownload />
              Unduh APK Customer
            </a>
            <a
              href={APK_DRIVER}
              className="flex items-center gap-2 rounded-lg border border-primary-container px-6 py-3 text-lg font-medium text-primary transition-colors hover:bg-primary-container/10"
            >
              <IconDownload />
              Unduh APK Driver
            </a>
          </div>
          <p className="text-sm text-muted">Tersedia untuk Android</p>
        </div>
        <div className="relative flex items-center justify-center">
          <div className="relative flex w-full max-w-md items-center justify-center overflow-hidden rounded-[2rem]">
            <Image
              src="/images/goelf_live_tracking_mockup.png"
              alt="GoElf Live Tracking Mockup"
              width={640}
              height={800}
              priority
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Features ---------- */

function Features() {
  return (
    <section id="features" className="mx-auto w-full max-w-7xl px-4 py-14">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {FEATURES.map((f) => (
          <div
            key={f.title}
            className="flex flex-col items-start gap-4 rounded-2xl border border-border p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-12px_rgba(0,0,0,0.08)]"
          >
            <div className="relative grid size-12 place-items-center rounded-full bg-primary-container text-foreground">
              {f.icon}
              {f.live && (
                <span className="absolute -right-0.5 -top-0.5 size-3 animate-pulse rounded-full border-2 border-surface bg-error" />
              )}
            </div>
            <h3 className="text-lg font-bold">{f.title}</h3>
            <p className="text-base text-muted">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- How to order ---------- */

function HowToOrder() {
  return (
    <section id="how-to-order" className="mx-auto my-14 w-full max-w-7xl rounded-[2rem] px-4">
      <div className="mb-14 text-center">
        <h2 className="text-3xl font-bold">Cara Mudah Memesan</h2>
      </div>
      <div className="relative grid grid-cols-1 gap-6 md:grid-cols-4">
        <div className="absolute left-[10%] right-[10%] top-6 hidden h-0.5 bg-muted/30 md:block" />
        {STEPS.map((s) => (
          <div key={s.n} className="relative z-10 flex flex-col items-center gap-4 text-center">
            <span className="grid size-12 place-items-center rounded-full bg-primary-container text-lg font-bold tabular-nums shadow-md">
              {s.n}
            </span>
            <h3 className="mt-1 font-bold">{s.t}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- CTA banner ---------- */

function CtaBanner() {
  return (
    <section className="mx-auto mb-14 w-full max-w-7xl px-4">
      <div className="flex flex-col items-center justify-between gap-6 rounded-[2rem] bg-primary-container p-14 shadow-lg md:flex-row">
        <h2 className="text-3xl font-bold">Ada pertanyaan? Chat Admin</h2>
        <a
          href={WA_ADMIN_LINK}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-lg font-medium text-white transition-colors hover:bg-[#128C7E]"
        >
          <IconChat /> WhatsApp
        </a>
      </div>
    </section>
  );
}

/* ---------- Downloads ---------- */

function Downloads() {
  return (
    <section id="download" className="mx-auto w-full max-w-7xl px-4 py-14">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <AppCard
          id="download-customer"
          name="GoElf Customer"
          desc="Solusi perjalanan rombongan dalam satu genggaman."
          points={["Booking Instan", "Live Tracking", "Pembayaran QRIS"]}
          version={APK_VERSION_CUSTOMER}
          href={APK_CUSTOMER}
          solid
        />
        <AppCard
          id="download-driver"
          name="GoElf Driver"
          desc="Kelola orderan dan navigasi rute dengan mudah."
          points={["Manajemen Order", "Navigasi Rute", "Laporan Pendapatan"]}
          version={APK_VERSION_DRIVER}
          href={APK_DRIVER}
        />
      </div>
    </section>
  );
}

function AppCard({
  id,
  name,
  desc,
  points,
  version,
  href,
  solid,
}: {
  id: string;
  name: string;
  desc: string;
  points: string[];
  version: string;
  href: string;
  solid?: boolean;
}) {
  return (
    <div id={id} className="flex flex-col gap-6 rounded-lg border border-border p-10">
      <div>
        <h2 className="text-2xl font-bold">{name}</h2>
        <p className="mt-1 text-base text-muted">{desc}</p>
      </div>
      <ul className="flex flex-col gap-2">
        {points.map((p) => (
          <li key={p} className="flex items-center gap-2 text-base">
            <IconCheck className="text-primary" /> {p}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-6">
        <p className="mb-1 text-sm text-muted tabular-nums">Versi {version}</p>
        <a
          href={href}
          className={
            solid
              ? "flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-lg font-medium text-white transition-transform duration-300 hover:scale-95"
              : "flex items-center justify-center gap-2 rounded-lg border border-primary px-6 py-3 text-lg font-medium text-primary transition-colors hover:bg-primary/10"
          }
        >
          <IconDownload /> Unduh APK
        </a>
        <p className="mt-2 text-center text-sm italic text-muted">
          Install manual - izinkan sumber tidak dikenal
        </p>
      </div>
    </div>
  );
}

/* ---------- FAQ ---------- */

function Faq() {
  return (
    <section id="faq" className="mx-auto w-full max-w-7xl px-4 py-14">
      <div className="mb-14 text-center">
        <h2 className="text-3xl font-bold">Pertanyaan Umum</h2>
      </div>
      <div className="mx-auto flex max-w-3xl flex-col gap-6">
        {FAQS.map((f) => (
          <details key={f.q} className="group rounded-lg border border-border bg-surface">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 text-lg font-bold [&::-webkit-details-marker]:hidden">
              {f.q}
              <IconChevron className="shrink-0 text-primary transition-transform group-open:rotate-180" />
            </summary>
            <p className="px-6 pb-6 text-base text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */

function Footer() {
  return (
    <footer className="mt-14 w-full border-t border-border bg-muted/10 py-14">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 md:grid-cols-3">
        <div className="flex flex-col gap-4">
          <Image src="/images/goelf_logo.png" alt="GoElf Logo" width={40} height={40} className="h-10 w-auto self-start" />
          <p className="text-base text-muted">
            Reliable Indramayu Transportation. Solusi transportasi rombongan terpercaya.
          </p>
          <p className="text-sm text-muted">© 2024 GoElf Transport. All rights reserved.</p>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="mb-1 font-bold">Quick Links</h3>
          {[
            ["#features", "Features"],
            ["#how-to-order", "How to Order"],
            ["#faq", "FAQ"],
            ["#download", "Contact Us"],
          ].map(([href, label]) => (
            <a key={label} href={href} className="text-base text-muted transition-colors hover:text-primary">
              {label}
            </a>
          ))}
        </div>
        <div className="flex flex-col gap-4">
          <h3 className="font-bold">Kontak</h3>
          <a
            href={WA_ADMIN_LINK}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-base text-muted transition-colors hover:text-primary"
          >
            <IconChat /> WhatsApp Admin
          </a>
          <p className="flex items-center gap-2 text-base text-muted">
            <IconPin /> Jl. Gatot Subroto No. 12, Indramayu
          </p>
          <div className="mt-4 flex gap-6 text-muted">
            <span aria-hidden className="transition-colors hover:text-primary">
              <IconGlobe />
            </span>
            <span aria-hidden className="transition-colors hover:text-primary">
              <IconShare />
            </span>
            <span aria-hidden className="transition-colors hover:text-primary">
              <IconMail />
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ---------- ikon inline (material symbols outline) ---------- */

type IconProps = { className?: string };
const ic = "size-5";

function IconDownload({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`${ic} ${className ?? ""}`}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

function IconReceipt({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`${ic} ${className ?? ""}`}>
      <path d="M4 2v20l2-1.5L8 22l2-1.5L12 22l2-1.5L16 22l2-1.5L20 22V2l-2 1.5L16 2l-2 1.5L12 2l-2 1.5L8 2 6 3.5 4 2z" />
      <path d="M8 8h8M8 12h8M8 16h5" />
    </svg>
  );
}

function IconQr({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`${ic} ${className ?? ""}`}>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <path d="M14 14h3v3h-3zM20 14h1M14 20h1M18 18h3v3h-3z" />
    </svg>
  );
}

function IconPin({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`${ic} ${className ?? ""}`}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function IconChat({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`${ic} ${className ?? ""}`}>
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function IconCheck({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={`size-4 ${className ?? ""}`}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function IconChevron({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`${ic} ${className ?? ""}`}>
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function IconGlobe({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`${ic} ${className ?? ""}`}>
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

function IconShare({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`${ic} ${className ?? ""}`}>
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </svg>
  );
}

function IconMail({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`${ic} ${className ?? ""}`}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}