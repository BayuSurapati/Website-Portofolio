# Personal Portfolio Landing Page — Template "Kosongan"

Template landing page portofolio bergaya **Neo-Playful / Bento** dengan dukungan dua bahasa (ID / EN).
Dibangun dengan **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, dan **Lucide React**.

## ✏️ Cara mengedit isi website

Semua teks, label, tautan, dan path gambar ada di **satu file**:

```
src/data/portfolioData.ts
```

- `SHARED` (bagian paling atas): data yang sama untuk kedua bahasa (nama, email, path gambar, tautan).
- `id`: konten Bahasa Indonesia (bahasa default).
- `en`: konten English.

Kedua bahasa wajib punya struktur yang sama. Jika ada properti yang lupa diisi atau salah tipe,
TypeScript akan langsung memberi peringatan (tipe ada di `src/types/portfolio.ts`).

### Mengganti gambar
Timpa file di `public/images/` (nama file sama), atau simpan gambar baru di folder itu lalu ubah path-nya
di `SHARED`. Rekomendasi ukuran: avatar persegi (mis. 800×800), thumbnail proyek rasio 3:2 (mis. 1200×800).

### Menyembunyikan tombol Live Demo / Source Code / Kredensial
Isi URL-nya dengan string kosong `""`.

### Menambah ikon
Ikon dipilih lewat nama (mis. `"rocket"`, `"palette"`). Daftar lengkap ada di tipe `IconName`
(`src/types/portfolio.ts`). Untuk menambah ikon Lucide baru, daftarkan di `src/lib/icons.ts`.

### Mengganti warna & font
Palet warna, bayangan, dan font ada di blok `@theme` pada `src/app/globals.css`.

## 🚀 Menjalankan secara lokal

```bash
npm install
npm run dev     # buka http://localhost:3000
npm run lint    # cek ESLint
npm run build   # build produksi
```

Butuh Node.js 20.9 atau lebih baru.

## ▲ Deploy ke Vercel

1. Push folder proyek ini ke repository GitHub.
2. Buka [vercel.com/new](https://vercel.com/new), pilih repository tersebut.
3. Biarkan pengaturan default (Framework: Next.js) lalu klik **Deploy**.

Font sudah di-*self-host* lewat paket `@fontsource`, jadi build tidak bergantung pada Google Fonts.
