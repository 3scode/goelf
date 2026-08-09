import Image from "next/image";
import Link from "next/link";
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
  },
  {
    icon: <IconQr />,
    title: "Bayar DP atau Lunas",
    desc: "Kemudahan pembayaran fleksibel dengan QRIS. Bisa pilih bayar DP dulu atau langsung lunas.",
  },
  {
    icon: <IconPin />,
    title: "Pantau Posisi Armada",
    desc: "Lacak armada secara real-time via aplikasi. Memberikan kepastian posisi kendaraan Anda.",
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
      <Downloads />
      <Faq />
      <Footer />
    </div>
  );
}

function Nav() {
  const links = [
    { href: "#features", label: "Features" },
    { href: "#how-to-order", label: "How to Order" },
    { href: "#faq", label: "FAQ" },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid size-9 place-items-center rounded-xl bg-primary text-lg font-extrabold text-primary-on">
            G
          </span>
          <span className="text-lg font-bold">GoElf</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-foreground sm:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-primary">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#download" className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-on hover:bg-primary-hover">
          Unduh APK
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
        <div>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
            Sewa Elf Rombongan, <span className="text-primary">No Ribet</span>
          </h1>
          <p className="mt-4 max-w-md text-base text-muted">
            Booking sendiri, harga transparan, bayar DP/Lunas, pantau armada live.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={APK_CUSTOMER} className="btn-apk">
              <IconDownload />
              <span>
                <span className="block text-xs opacity-80">Unduh</span>
                APK Customer
              </span>
            </a>
            <a href={APK_DRIVER} className="btn-apk">
              <IconDownload />
              <span>
                <span className="block text-xs opacity-80">Unduh</span>
                APK Driver
              </span>
            </a>
          </div>
          <p className="mt-3 text-xs text-muted">Tersedia untuk Android</p>
        </div>
        <div className="relative mx-auto w-full max-w-sm">
          <Image
            src="/images/goelf_live_tracking_mockup.png"
            alt="GoElf Live Tracking Mockup"
            width={640}
            height={800}
            priority
            className="w-full rounded-2xl border border-border shadow-e5"
          />
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-2xl font-bold md:text-3xl">Kenapa GoElf?</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-2xl border border-border bg-background p-6">
              <div className="grid size-12 place-items-center rounded-xl bg-primary-container text-primary">
                {f.icon}
              </div>
              <h3 className="mt-4 text-lg font-bold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowToOrder() {
  return (
    <section id="how-to-order" className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-center text-2xl font-bold md:text-3xl">Cara Mudah Memesan</h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s) => (
          <div key={s.n} className="rounded-2xl border border-border bg-surface p-6">
            <span className="grid size-10 place-items-center rounded-full bg-primary text-lg font-extrabold text-primary-on">
              {s.n}
            </span>
            <h3 className="mt-4 font-bold">{s.t}</h3>
            <p className="mt-1 text-sm text-muted">{s.d}</p>
          </div>
        ))}
      </div>
      <div className="mt-10 flex flex-col items-center gap-3 rounded-2xl bg-primary-container p-8 text-center">
        <p className="text-lg font-bold">Ada pertanyaan? Chat Admin</p>
        <a href={WA_ADMIN_LINK} target="_blank" rel="noreferrer" className="btn-wa">
          <IconChat /> WhatsApp
        </a>
      </div>
    </section>
  );
}

function Downloads() {
  return (
    <section id="download" className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-2xl font-bold md:text-3xl">Unduh Aplikasi</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <AppCard
            id="download-customer"
            name="GoElf Customer"
            desc="Solusi perjalanan rombongan dalam satu genggaman."
            points={["Booking Instan", "Live Tracking", "Pembayaran QRIS"]}
            version={APK_VERSION_CUSTOMER}
            href={APK_CUSTOMER}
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
}: {
  id: string;
  name: string;
  desc: string;
  points: string[];
  version: string;
  href: string;
}) {
  return (
    <div id={id} className="rounded-2xl border border-border bg-background p-6">
      <div className="flex items-center gap-3">
        <span className="grid size-12 place-items-center rounded-2xl bg-primary text-xl font-extrabold text-primary-on">
          {name[0]}
        </span>
        <div>
          <h3 className="text-lg font-bold">{name}</h3>
          <p className="text-sm text-muted">{desc}</p>
        </div>
      </div>
      <ul className="mt-4 space-y-2">
        {points.map((p) => (
          <li key={p} className="flex items-center gap-2 text-sm">
            <IconCheck /> {p}
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-muted">Versi {version}</span>
        <a href={href} className="btn-apk">
          <IconDownload /> Unduh APK
        </a>
      </div>
      <p className="mt-2 text-xs text-muted">Install manual - izinkan sumber tidak dikenal</p>
    </div>
  );
}

function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-16">
      <h2 className="text-center text-2xl font-bold md:text-3xl">Pertanyaan Umum</h2>
      <div className="mt-8 space-y-3">
        {FAQS.map((f) => (
          <details key={f.q} className="group rounded-xl border border-border bg-surface p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between font-semibold [&::-webkit-details-marker]:hidden">
              {f.q}
              <span className="text-primary transition-transform group-open:rotate-45">＋</span>
            </summary>
            <p className="mt-3 text-sm text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="font-bold">Reliable Indramayu Transportation.</p>
          <p className="mt-2 text-sm text-muted">
            Solusi transportasi rombongan terpercaya.
          </p>
        </div>
        <div>
          <p className="font-semibold">Quick Links</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {[
              ["#features", "Features"],
              ["#how-to-order", "How to Order"],
              ["#faq", "FAQ"],
              ["#download", "Contact Us"],
            ].map(([href, label]) => (
              <li key={label}>
                <a href={href} className="hover:text-primary">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold">Kontak</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>
              <a href={WA_ADMIN_LINK} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-primary">
                <IconChat /> WhatsApp Admin
              </a>
            </li>
            <li className="flex items-center gap-2">
              <IconPin /> Jl. Gatot Subroto No. 12, Indramayu
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted">
        © 2024 GoElf Transport. All rights reserved.
      </div>
    </footer>
  );
}

/* ---------- ikon inline (material symbols outline, stroke 1.8) ---------- */

type IconProps = { className?: string };

function base(className?: string) {
  return `size-5 ${className ?? ""}`;
}

function IconDownload({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={base(className)}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

function IconReceipt({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={base(className)}>
      <path d="M4 2v20l2-1.5L8 22l2-1.5L12 22l2-1.5L16 22l2-1.5L20 22V2l-2 1.5L16 2l-2 1.5L12 2l-2 1.5L8 2 6 3.5 4 2z" />
      <path d="M8 8h8M8 12h8M8 16h5" />
    </svg>
  );
}

function IconQr({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={base(className)}>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <path d="M14 14h3v3h-3zM20 14h1M14 20h1M18 18h3v3h-3z" />
    </svg>
  );
}

function IconPin({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={base(className)}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function IconChat({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={base(className)}>
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function IconCheck({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={base(className)}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}