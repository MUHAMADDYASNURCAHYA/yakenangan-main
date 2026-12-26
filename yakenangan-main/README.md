# ❤️ Yakenangan — Website Kado & Kenangan Romantis

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

Website kado digital interaktif bertema **Velvet Rose & Champagne Gold** untuk merayakan dan menyimpan kenangan bersama orang tersayang — lengkap dengan amplop 3D bersegel emas, surat cinta efek mengetik, galeri foto polaroid, hitung mundur kebersamaan, timeline perjalanan, alasan sayang, kuis pasangan, musik latar romantis, serta kejutan konfeti.

---

## ✨ Fitur Utama

- **Halaman Pembuka & Amplop 3D** — Kartu pembuka bergaya *glassmorphism* dan amplop 3D dengan segel hati emas yang dapat dibuka.
- **Surat Cinta & Pratinjau Foto** — Pesan romantis dengan efek *typewriter* (mengetik otomatis) serta deretan *mini polaroid* foto kenangan yang langsung terhubung ke galeri.
- **Galeri Kenangan** — Tampilan ala *polaroid keepsake* dengan tombol navigasi, *thumbnail strip*, titik indikator slide, transisi halus, dan *auto-slide*.
- **Sudah Bersama (Countdown)** — Penghitung waktu real-time (hari, jam, menit, detik) sejak tanggal spesial.
- **Timeline Perjalanan Kita** — Cerita momen-momen penting dengan garis *rose-gold* bercahaya dan animasi muncul saat di-scroll.
- **Alasan Aku Sayang Kamu** — Kartu kutipan romantis acak yang tidak mengulang sebelum semua alasan ditampilkan.
- **Kuis Pasangan** — Kuis interaktif dengan *progress bar*, penghitung skor, dan halaman hasil.
- **Kejutan Akhir (Surprise)** — Kotak kado yang membuka foto utama berbingkai cincin emas-rose dengan animasi **konfeti canvas** serta tombol **Simpan Kenangan** (dukungan cetak bersih).
- **Musik Latar di Semua Halaman** — Tombol putar/jeda melayang di pojok kanan atas yang menyimpan status & posisi lagu lewat `sessionStorage` saat berpindah halaman.
- **Responsif & Estetik** — Mendukung tampilan desktop maupun mobile dengan perpaduan font *Playfair Display*, *Great Vibes*, dan *Plus Jakarta Sans*, serta partikel kilau lembut.

---

## 📁 Struktur Folder

```text
yakenangan-main/
├── index.html               # Pembuka, amplop 3D, surat cinta & mini polaroid
├── README.md
├── assets/
│   ├── img/
│   │   ├── foto1.jpeg
│   │   ├── foto2.jpeg
│   │   ├── foto3.jpeg
│   │   └── foto4.jpeg
│   └── music/
│       └── lagu.mp3         # Musik latar romantis
├── css/
│   ├── theme.css            # Design system, bokeh backdrop, tombol & musik pill
│   ├── style.css            # Styling halaman pembuka & surat cinta
│   ├── envelope.css         # Animasi amplop 3D & segel lilin emas
│   ├── gallery.css          # Galeri polaroid & thumbnail strip
│   ├── countdown.css        # Kartu hitung mundur kebersamaan
│   ├── timeline.css         # Timeline vertikal rose-gold
│   ├── reasons.css          # Kartu kutipan alasan sayang
│   ├── quiz.css             # Styling kuis pasangan
│   ├── surprise.css         # Halaman kejutan akhir
│   └── animation.css        # Utilitas animasi
├── js/
│   ├── theme.js             # Partikel ambient & kontrol musik lintas halaman
│   ├── main.js              # Interaksi pembuka & hati jatuh
│   ├── envelope.js          # Logika amplop & teks surat typewriter
│   ├── gallery.js           # Slider galeri, dot, thumbnail & query ?foto=
│   ├── countdown.js         # Logika penghitung waktu bersama
│   ├── timeline.js          # Animasi scroll timeline
│   ├── reasons.js           # Pengacak alasan tanpa duplikat beruntun
│   ├── quiz.js              # Data & logika kuis pasangan
│   └── confetti.js          # Animasi konfeti canvas halaman surprise
└── pages/
    ├── gallery.html         # Galeri foto kenangan
    ├── countdown.html       # Penghitung hari bersama
    ├── timeline.html        # Perjalanan kita
    ├── reasons.html         # Alasan aku sayang kamu
    ├── quiz.html            # Kuis pasangan
    └── surprise.html        # Kejutan akhir
```

---

## 🚀 Cara Menjalankan

Proyek ini menggunakan HTML, CSS, dan JavaScript murni tanpa perlu instalasi *dependency*.

1. **Clone repository:**
   ```bash
   git clone https://github.com/MUHAMADDYASNURCAHYA/yakenangan-main.git
   ```
2. **Buka proyek:**
   - Buka langsung file `yakenangan-main/index.html` di browser, **atau**
   - Gunakan ekstensi **Live Server** di VS Code agar navigasi dan audio berjalan lebih mulus.

> **Tips:** Klik tombol **Buka Kado** atau tombol **Musik** di pojok kanan atas untuk mulai memutar musik latar (browser modern memerlukan interaksi pengguna sebelum memutar audio otomatis).

---

## 🎨 Cara Kustomisasi

| Bagian | File yang Diedit |
| --- | --- |
| Nama & judul pembuka | `yakenangan-main/index.html` |
| Isi surat cinta | `yakenangan-main/js/envelope.js` (variabel `message`) |
| Foto & caption galeri | `yakenangan-main/assets/img/` dan `yakenangan-main/js/gallery.js` |
| Lagu latar | Ganti file `yakenangan-main/assets/music/lagu.mp3` |
| Tanggal mulai bersama | `yakenangan-main/js/countdown.js` (`relationshipDate`) & `pages/countdown.html` |
| Momen perjalanan | `yakenangan-main/pages/timeline.html` |
| Daftar alasan sayang | `yakenangan-main/js/reasons.js` (array `reasons`) |
| Pertanyaan kuis | `yakenangan-main/js/quiz.js` (array `quizData`) |
| Warna & font tema | `yakenangan-main/css/theme.css` (`:root` variables) |

---

## 🎵 Kredit Musik

- **Lagu:** *Romantic* — Francisco Alvear
- **Sumber:** [Mixkit Free Stock Music](https://mixkit.co/free-stock-music/romantic/)

---
