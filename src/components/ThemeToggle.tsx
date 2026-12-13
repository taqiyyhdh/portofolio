"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";

// Kelas bentuk & warna dipakai bersama oleh placeholder dan tombol, agar tidak berkedip saat mount
const toggleBaseClass =
  "w-10 h-10 rounded-full border border-light-border bg-dark-card dark:bg-light-card";

export function ThemeToggle() {
  // resolvedTheme selalu "light" atau "dark", termasuk saat tema mengikuti sistem
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Menggunakan requestAnimationFrame untuk menghindari peringatan linter
    const handle = requestAnimationFrame(() => {
      setMounted(true);
    });
    return () => cancelAnimationFrame(handle);
  }, []);

  if (!mounted) {
    return <div className={toggleBaseClass} />;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={`${toggleBaseClass} relative flex items-center justify-center hover:opacity-80 transition-opacity focus:outline-none`}
      aria-label="Toggle Theme"
    >
      <motion.div
        initial={{ scale: 0.5, rotate: -90, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ duration: 0.2 }}
        key={resolvedTheme}
      >
        {isDark ? (
          <Sun className="w-5 h-5 text-light-text" />
        ) : (
          <Moon className="w-5 h-5 text-light-bg" />
        )}
      </motion.div>
    </button>
  );
}