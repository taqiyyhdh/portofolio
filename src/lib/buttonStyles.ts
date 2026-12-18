// Gaya tombol berbentuk pill yang dipakai bersama (Hero dan kartu proyek).
// Ukuran horizontal (px-*) ditambahkan oleh pemakainya. Tinggi 44px: py-3 + text-sm (20px).

const buttonBase =
  "inline-flex items-center justify-center gap-2 py-3 rounded-full text-sm transition-colors";

/** Tombol utama: latar amber. Hover di mode terang memakai amber gelap agar tidak menyatu dengan latar krem. */
export const buttonPrimary = `${buttonBase} font-bold bg-accent-amber text-dark-bg shadow-md hover:bg-accent-amber-deep hover:text-accent-cream dark:hover:bg-accent-cream dark:hover:text-dark-bg`;

/** Tombol sekunder: bergaris tepi, latar kartu. */
export const buttonSecondary = `${buttonBase} font-semibold border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card/30 text-light-text dark:text-accent-cream hover:border-accent-amber hover:text-accent-amber-deep dark:hover:text-accent-amber`;
