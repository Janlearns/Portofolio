# Portfolio

Dibangun dengan **Vite + React + TypeScript**, di-deploy otomatis ke GitHub Pages lewat GitHub Actions.

## Menjalankan di lokal

```bash
npm install      # sekali saja
npm run dev      # buka alamat yang muncul (biasanya http://localhost:5173)
npm run build    # cek TypeScript + build ke folder dist/
```

## Struktur

- `src/data/profile.ts` — profil, kontak, skill, prinsip, pendidikan
- `src/data/projects.ts` — daftar project utama
- `public/projects.json` — project tambahan dari form admin (tampil paling depan)
- `src/components/` — bagian-bagian halaman (Header, Hero, Work, About, dll.)
- `src/styles.css` — semua gaya

## Menambah project, pendidikan, sertifikat, skill, atau CV

1. Jalankan `npm run admin`. Form terbuka di browser (folder `admin/` hanya ada di laptop pemilik, tidak ikut ke GitHub).
2. Isi link GitHub, dokumen (file atau link), dan kategori, lalu klik **Simpan dan tayangkan**.
3. Data tersimpan di `public/projects.json`, file dokumen di `public/docs/`, dan pendidikan, sertifikat, skill, serta CV di `src/data/extras.json`. Form hanya meng-commit dan push lokasi-lokasi itu.

Gambar project digambar oleh `src/components/coverMotifs.tsx`; daftar nama dan kata kuncinya ada di `src/lib/covers.ts`.

## Deploy ke GitHub Pages

Setiap push ke `main` menjalankan `.github/workflows/deploy.yml`, yang membangun situs dan mempublikasikannya.

Sekali saja: di GitHub buka **Settings → Pages → Build and deployment → Source** lalu pilih **GitHub Actions**.
