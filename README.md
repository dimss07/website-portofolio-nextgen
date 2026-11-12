# DIGITAL UNIVERSE — Portfolio 3D Interaktif

React + Vite + Three.js (@react-three/fiber, drei) + GSAP ScrollTrigger. Tanpa Next.js, tanpa Tailwind.

## 1. Struktur folder

```
digital-universe/
├── index.html
├── package.json
├── vite.config.js
├── public/favicon.svg            ← taruh foto/gambar di sini (mis. profile.jpg)
└── src/
    ├── main.jsx · App.jsx · index.css · config.js
    ├── components/
    │   ├── Navbar · CustomCursor · LoadingScreen · Hero · About · Projects
    │   ├── Skills · Journey · Terminal · Contact · Footer · Scene3D
    │   └── (pendukung) SplitText · SectionHead · MagneticButton · CanvasGuard
    │       ProjectPreview · ProjectDetail
    ├── components/3d/   DigitalCore · Particles · FloatingObjects · SkillConstellation · MiniObject
    ├── animations/      heroAnimations · scrollAnimations · magnetic · sceneState
    ├── data/            projects.js · profile.js
    └── utils/           device.js · hooks.js
```

## 2–5. Install & jalankan

Butuh Node.js 18+.

```bash
npm install
npm run dev        # buka http://localhost:5173
npm run build      # build produksi ke /dist
npm run preview    # tes hasil build
```

Dependency (sudah ada di package.json, tidak perlu install manual):
`react react-dom three @react-three/fiber @react-three/drei gsap` dan dev: `vite @vitejs/plugin-react`.

Font (Space Grotesk, Inter, JetBrains Mono) dimuat dari Google Fonts di `index.html`; jika offline, browser memakai font cadangan.

## 6. Ganti nama & data diri

Edit `src/data/profile.js`: `name`, `logo` (huruf di logo `< Y / >`), `initials`, `role`, `headline`, `location`, `focus`, `status`, `bio`, `links` (email, GitHub, Instagram, LinkedIn), daftar `skills`, dan `journey`.
Judul tab browser ada di `index.html`.

## 7. Ganti foto / profile

Taruh file di folder `public/`, misalnya `public/profile.jpg`, lalu di `src/data/profile.js` isi `photo: '/profile.jpg'`.
Kosongkan untuk menampilkan inisial. Gambar preview project: isi `image: '/projects/nama.jpg'` di `src/data/projects.js`.

## 8. Tambah project

Tambahkan satu objek di array `projects` pada `src/data/projects.js`:

```js
{
  id: '05', title: 'NAMA PROJECT', subtitle: 'Jenis project',
  description: 'Deskripsi singkat di kartu.',
  long: 'Deskripsi panjang di overlay detail.',
  features: ['Fitur 1', 'Fitur 2'],
  tech: ['React', 'Node.js'],
  accent: ['#2f6bff', '#22d3ee'],   // dua warna aksen
  preview: 'network',               // door | network | portfolio | class
  image: '', link: 'https://...', repo: 'https://github.com/...',
}
```

Galeri, penomoran, dan overlay menyesuaikan otomatis.

## 9. Ganti warna

Di `src/index.css` bagian `:root`: `--blue`, `--cyan`, `--purple`, `--white`, `--bg`.
Warna objek 3D ada di file `src/components/3d/*.jsx` dan `Scene3D.jsx` (cari kode hex seperti `#22d3ee`).

## 10. Atur intensitas animasi & performa

`src/config.js`:
- `intensity` — 0.4 (tenang) sampai 1.5 (intens). Mengatur jarak gerak, tilt, magnetic, parallax, kamera.
- `particles`, `floatingObjects`, `coreSparkles` — jumlah objek per perangkat (desktop/tablet/mobile).
- `loadingDuration` — lama loading screen.

`src/index.css`: `--fx-noise` (grain) dan `--fx-scan` (scanline), isi `0` untuk mematikan.
Pengguna dengan `prefers-reduced-motion` otomatis mendapat versi tenang (tanpa pin horizontal, gerak 3D diperlambat).

## 11. Deploy

**Vercel**: push ke GitHub → vercel.com → *Add New Project* → pilih repo. Framework otomatis terdeteksi sebagai Vite (Build: `npm run build`, Output: `dist`).
Atau via CLI: `npm i -g vercel && vercel`.

**Netlify**: push ke GitHub → *Add new site → Import from Git*. Build command `npm run build`, publish directory `dist`.
Atau drag-and-drop folder `dist` setelah `npm run build` di app.netlify.com/drop.

## Catatan teknis

- Satu `Canvas` global di belakang seluruh halaman; kamera bergerak mengikuti scroll dan "melompat" (warp) saat pindah section.
- Canvas Skills dan About di-load lazy dan dijeda saat di luar layar.
- Jika WebGL tidak tersedia atau error, `CanvasGuard` menampilkan fallback (latar gradient dan daftar skill).
- Semua ScrollTrigger dibersihkan lewat `gsap.context().revert()`; resource Three.js dibuang otomatis oleh R3F saat unmount.
