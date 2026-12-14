"use client";

import { MotionConfig } from "framer-motion";

// Semua animasi framer-motion mengikuti pengaturan "kurangi gerakan" (prefers-reduced-motion)
// di perangkat pengguna: gerakan (transform) dimatikan, perubahan opasitas tetap berjalan.
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
