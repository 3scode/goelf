"use client";

import { useEffect, useState } from "react";
import { MdOutlineDarkMode, MdOutlineLightMode } from "react-icons/md";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync-once dari document class (mount client)
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  return (
    <button
      onClick={() => {
        const next = !document.documentElement.classList.toggle("dark");
        localStorage.setItem("gf-theme", next ? "light" : "dark");
        setDark(!next);
      }}
      aria-label="Ganti tema"
      className="grid size-10 place-items-center rounded-full border border-border bg-surface text-foreground hover:bg-background"
    >
      {dark ? <MdOutlineLightMode className="size-5" /> : <MdOutlineDarkMode className="size-5" />}
    </button>
  );
}