# Public Assets

Semua file di folder ini di-serve dari root URL.
Contoh: `public/images/space/01.jpg` → diakses sebagai `/images/space/01.jpg`.

Tinggal **drop file** dengan nama yang sesuai — website otomatis pakai foto baru.
Kalau file belum ada / nama salah, gradient placeholder tetap muncul (no broken image).

## Daftar file

### 1. Galeri "The Space" — `public/images/space/`
6 foto, rasio **4:5** (portrait), ukuran rekomendasi ~1200×1500px

| File         | Caption                                                  |
| ------------ | -------------------------------------------------------- |
| `01.jpg`     | The main hall — concrete, mint, and a single sun stripe. |
| `02.jpg`     | Bar at the back — brass rail, lime stools, slow ice.     |
| `03.jpg`     | Terrace — open to the breeze, closed to the world.       |
| `04.jpg`     | Counter — first stop, last temptation.                   |
| `05.jpg`     | Garden booth — green on green on green.                  |
| `06.jpg`     | Window seat — for one, for the morning.                  |

### 2. Grid Instagram di Footer — `public/images/instagram/`
6 foto, rasio **1:1** (square), ukuran rekomendasi ~800×800px

| File         | Caption                          |
| ------------ | -------------------------------- |
| `01.jpg`     | Wagyu burger / 04 May            |
| `02.jpg`     | Brunch table 06 / 03 May         |
| `03.jpg`     | Sunday set 02 May                |
| `04.jpg`     | Terrace · 18:42 / 01 May         |
| `05.jpg`     | Syrniki, three ways / 28 Apr     |
| `06.jpg`     | New cocktails / 24 Apr           |

### 3. Hero background (opsional) — `public/images/hero/`
Sekarang Hero pakai gradient + bubbles. Folder ini disiapkan untuk pengembangan ke depan kalau mau pakai foto interior sebagai background.

### 4. Favicon & icon — root `public/`
| File                      | Ukuran    | Fungsi                      |
| ------------------------- | --------- | --------------------------- |
| `favicon.ico`             | 32×32     | Icon di tab browser         |
| `apple-touch-icon.png`    | 180×180   | Icon iOS saat "add to home" |

### 5. Open Graph image — root `public/`
| File         | Ukuran     | Fungsi                                          |
| ------------ | ---------- | ----------------------------------------------- |
| `og.jpg`     | 1200×630   | Preview saat link di-share di WA / IG / Twitter |

## Tips
- Format `.webp` lebih hemat ~30% vs `.jpg`. Aman dipakai di semua browser modern.
  Kalau pakai `.webp`, **ubah ekstensi** di [lib/data.ts](../lib/data.ts) (`SPACE_PHOTOS` & `IG_POSTS`).
- Compress dulu sebelum upload (mis. via [squoosh.app](https://squoosh.app)). Target < 200KB per foto.
- Caption foto bisa diubah di [lib/data.ts](../lib/data.ts).

## Logo
Logo SODA digenerate dari SVG inline di [components/ui/SodaLogo.tsx](../components/ui/SodaLogo.tsx).
Kalau mau ganti dengan file logo custom, edit komponen tersebut langsung (atau ganti dengan `<img src="/logo.svg">`).
