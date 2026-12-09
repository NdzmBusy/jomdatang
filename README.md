# Jom Datang · Kad Kahwin Digital

Laman jualan (landing page) untuk perkhidmatan kad kahwin digital **Jom Datang**.

Reka bentuknya (susun atur, warna, fon, animasi, menu, FAQ, harga dan footer) dimodelkan
berdasarkan [kokom.my](https://kokom.my/). Semua teks, logo, gambar, video dan ikon dalam
repo ini dibuat khas untuk Jom Datang. Tiada kandungan, logo, gambar, video atau maklumat
syarikat daripada kokom.my yang disalin.

## Struktur fail

```
index.html                  Laman utama (semua bahagian ada di sini)
contoh/amir-sarah/          Kad jemputan contoh Amir & Sarah (fail index.html asal repo ini)
assets/css/style.css        Gaya laman (warna, saiz, susun atur, animasi)
assets/js/main.js           Menu, soalan lazim (FAQ), dialog contoh kad, video
assets/fonts/               Fon Inter & Inter Tight (lesen SIL OFL)
assets/img/kad/             Halaman kad contoh (dialog "Lihat Contoh Kad" & bahagian "Apa anda dapat")
assets/img/galeri/          Kad dalam 8 warna (dinding kad yang bergerak)
assets/img/tema/            Kulit 5 tema (bahagian "Akan datang")
assets/img/majlis/          Nama jenis majlis (jalur di bawah hero)
assets/img/meja*.jpg        Gambar kad di atas meja (bahagian "Mesra Pengguna")
assets/img/og-jomdatang.jpg Gambar pratonton bila pautan dikongsi di WhatsApp/Facebook
assets/video/               Video hero, video demo RSVP dan gambar poster
favicon.ico, favicon.svg, apple-touch-icon.png, assets/icons/   Ikon laman
```

## Cara buka laman

- Klik dua kali `index.html`, atau
- Jalankan `python3 -m http.server 8000` dalam folder ini, kemudian buka <http://localhost:8000>.

## Terbitkan di GitHub Pages

1. Gabungkan (merge) perubahan ini ke cawangan `main`.
2. Di GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   pilih `main` dan folder `/ (root)`, kemudian **Save**.
3. Laman akan berada di `https://<nama-pengguna>.github.io/jomdatang/`.

## Perkara yang perlu ditukar sebelum laman digunakan

Cari perkataan `TUKAR` dalam `index.html` untuk jumpa kebanyakan tempat ini.

| Perkara | Di mana | Sekarang |
| --- | --- | --- |
| Nombor WhatsApp | Semua pautan `https://wa.me/...` dalam `index.html` (guna *Find & Replace*) | `60000000000` (format: `60123456789`) |
| Harga pakej asas | Semua `RM49` dalam `index.html`: butang, bahagian Harga dan "Cuba kita kira" (guna *Find & Replace*) | `RM49` |
| Harga Pakej Premium | Bahagian Harga | `RM????` |
| Harga asal (dipotong) | Bahagian Harga | `[RM?????]` |
| Kaedah bayaran | Bawah butang pakej asas, soalan lazim | FPX, kad atau e-wallet |
| Nama syarikat & No. SSM | Footer, baris hak cipta | `Nama Syarikat (No. SSM)` |
| Alamat perniagaan | Footer | `Alamat perniagaan anda ...` |
| Testimoni | Bahagian "APA KATA MEREKA" | 8 kad **contoh** |
| Gambar pratonton pautan | `og:image` dan `twitter:image` dalam `<head>` | Alamat relatif |

Nota penting:

- **Testimoni ialah contoh sahaja.** Gantikan dengan ulasan sebenar pelanggan (dengan izin
  mereka). Jangan terbitkan ulasan rekaan sebagai ulasan sebenar. Bahagian ini ada dua set
  kad yang sama (set kedua untuk animasi bergerak), jadi kemas kini kedua-duanya.
- **Gambar pratonton**: WhatsApp dan Facebook hanya membaca alamat penuh. Selepas laman
  online, tukar `og:image` dan `twitter:image` kepada alamat penuh, contohnya
  `https://<nama-pengguna>.github.io/jomdatang/assets/img/og-jomdatang.jpg`.
- Borang RSVP dalam `contoh/amir-sarah/` belum menyimpan data.

## Tukar gambar dan video

Gantikan fail dalam `assets/` dengan fail baharu yang **sama nama dan sama nisbah saiz**:

| Fail | Saiz |
| --- | --- |
| `assets/video/hero.mp4` + `hero-poster.jpg` | 1280 × 720 (16:9), MP4 H.264 |
| `assets/video/demo.mp4` + `demo-poster.jpg` | 960 × 720 (4:3), MP4 H.264 |
| `assets/img/kad/*.webp` (dialog) | 880 × 1245 |
| `assets/img/kad/*-500.webp` | 500 × 707 |
| `assets/img/galeri/*.webp` | 440 × 622 |
| `assets/img/tema/*.webp` | 600 × 849 |
| `assets/img/meja.jpg`, `meja-1280.jpg`, `meja-800.jpg` | 1500 × 1000, 1280 × 853, 800 × 533 |
| `assets/img/og-jomdatang.jpg` | 1200 × 630 |

Video dimainkan secara automatik (tanpa bunyi) bila kelihatan di skrin, dan dijeda bila
keluar dari skrin. Pengguna yang memilih "kurangkan gerakan" pada peranti mereka hanya
akan nampak gambar poster.

## Warna dan fon

- Warna utama ialah oren `#f86517` (`--accent` dalam `assets/css/style.css`).
- Fon: Inter Tight (tajuk) dan Inter, disimpan dalam `assets/fonts/` di bawah
  [SIL Open Font License](assets/fonts/LICENSE-Inter.txt).
