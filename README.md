# Social Media Link Tool

Website minimal berbasis Node.js + Express untuk membaca **preview / embed resmi** dari link Facebook, Instagram, dan TikTok.

## Penting

Project ini **bukan downloader umum** untuk Facebook / Instagram / TikTok. Aplikasi ini menggunakan jalur yang lebih aman dan lebih tahan lama, yaitu **oEmbed resmi** dan metadata publik yang memang disediakan platform.

## Fitur

- Input 1 link dari Facebook, Instagram, atau TikTok
- Deteksi platform otomatis
- Ambil embed HTML resmi dan metadata dasar
- Tampilan sederhana
- Siap deploy ke Vercel atau hosting Node.js lain

## Kebutuhan

- Node.js 18 atau lebih baru
- Untuk Facebook/Instagram: `META_ACCESS_TOKEN`

## Struktur

```txt
social-media-link-tool/
├─ package.json
├─ vercel.json
├─ .env.example
├─ app.js
├─ README.md
└─ public/
   ├─ index.html
   ├─ app.js
   └─ style.css
```

## Jalankan lokal

```bash
npm install
cp .env.example .env
npm run dev
```

Buka `http://localhost:3000`

## Environment variable

Buat file `.env` dari `.env.example`:

```env
PORT=3000
META_ACCESS_TOKEN=isi_token_meta_anda_di_sini
```

## Deploy ke Vercel

1. Upload folder project ke GitHub
2. Import repository ke Vercel
3. Tambahkan environment variable:
   - `META_ACCESS_TOKEN`
4. Deploy

## Deploy ke Hostinger / hosting Node.js lain

1. Upload semua file project
2. Jalankan `npm install`
3. Buat file `.env`
4. Jalankan `npm start`
5. Arahkan domain/subdomain ke aplikasi Node.js

## Endpoint API

### Cek kesehatan

```http
GET /api/health
```

### Resolve link

```http
POST /api/resolve
Content-Type: application/json

{
  "url": "https://www.tiktok.com/@user/video/1234567890"
}
```

## Catatan

- Facebook dan Instagram memakai endpoint Meta oEmbed yang memerlukan token.
- TikTok memakai endpoint oEmbed publik untuk preview/embed.
- Jika kamu ingin versi berikutnya, project ini bisa dikembangkan menjadi:
  - riwayat link
  - autentikasi admin
  - pembatasan domain
  - rate limit
  - logging request
