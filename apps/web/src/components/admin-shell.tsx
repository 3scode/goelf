"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ThemeToggle } from "@/components/theme-toggle";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: "▦" },
  { href: "/admin/radar", label: "Radar", icon: "◎" },
  { href: "/admin/dispatch", label: "Dispatch", icon: "⇄" },
  { href: "/admin/drivers", label: "Drivers", icon: "👤" },
  { href: "/admin/tariffs", label: "Tariffs", icon: "₊" },
  { href: "/admin/ledger", label: "Ledger", icon: "≡" },
];

export function AdminShell({ title, children }: { title?: string; children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-dvh">
      <aside className="hidden w-60 shrink-0 flex-col border-r border-border bg-surface md:flex">
        <div className="flex h-16 items-center gap-2 border-b border-border px-5">
          <span className="grid size-9 place-items-center rounded-xl bg-primary text-lg font-extrabold text-primary-on">
            G
          </span>
          <span className="text-lg font-bold">GoElf Admin</span>
        </div>
        <nav className="flex-1 space-y-1 p-3">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-background",
                pathname === item.href && "bg-primary-container font-semibold"
              )}
            >
              <span className="w-5 text-center">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-border bg-surface px-5">
          <h1 className="text-lg font-bold">{title ?? "Dashboard"}</h1>
          <ThemeToggle />
        </header>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}