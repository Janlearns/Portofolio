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

## Menambah project dari lokal

1. Jalankan `python manage.py` (Python 3).
2. Buka http://127.0.0.1:8000/admin.html, isi form, lalu klik **Simpan project**.
3. Data tersimpan di `public/projects.json`; foto yang diunggah ada di `public/uploads/`.
4. Lihat hasilnya dengan `npm run dev`.
5. Commit dan push `public/projects.json` (dan `public/uploads/` jika ada).

## Deploy ke GitHub Pages

Setiap push ke `main` menjalankan `.github/workflows/deploy.yml`, yang membangun situs dan mempublikasikannya.

Sekali saja: di GitHub buka **Settings → Pages → Build and deployment → Source** lalu pilih **GitHub Actions**.
