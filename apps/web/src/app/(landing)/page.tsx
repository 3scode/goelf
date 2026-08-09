import type { Metadata } from "next";
import { Landing } from "@/components/landing";

export const metadata: Metadata = {
  title: "GoElf — Sewa Elf Rombongan, No Ribet",
  description:
    "Booking elf rombongan online: harga transparan, bayar DP/Lunas via QRIS, pantau armada live. Melayani Indramayu dan sekitarnya.",
  keywords: ["sewa elf", "elf rombongan", "travel rombongan", "indramayu", "booking elf online"],
  openGraph: {
    title: "GoElf — Sewa Elf Rombongan, No Ribet",
    description:
      "Booking sendiri, harga transparan, bayar DP/Lunas, pantau armada live.",
    type: "website",
    images: [{ url: "/og-landing.png", width: 1200, height: 630, alt: "GoElf Landing" }],
  },
};

export default function LandingPage() {
  return <Landing />;
}