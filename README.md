# Shoppe Bond

Shoppe Bond adalah project ecommerce sederhana yang saya buat untuk latihan React. Di project ini saya mencoba membuat halaman produk, detail produk, dan keranjang belanja menggunakan React Context.

Data produk diambil dari Fake Store API, jadi isi produk akan muncul dari API saat aplikasi dijalankan.

## Fitur

- Menampilkan daftar produk.
- Melihat detail produk.
- Menambahkan produk ke keranjang.
- Menambah dan mengurangi jumlah item di keranjang.
- Menghitung total item dan total harga.
- Sidebar keranjang belanja.

## Tech Stack

- React
- Vite
- React Router
- React Context
- Tailwind CSS
- React Icons

## Cara Menjalankan Project

Install dependency:

```bash
npm install
```

Jalankan project:

```bash
npm run dev
```

Build project:

```bash
npm run build
```

Preview hasil build:

```bash
npm run preview
```

Lint:

```bash
npm run lint
```

## API

Project ini memakai Fake Store API:

```text
https://fakestoreapi.com/products
```

## Catatan Deploy

Project ini sudah bisa dibuat build production dengan `npm run build`.

Kalau deploy ke Vercel atau Netlify, perlu setting fallback ke `index.html` supaya halaman detail produk seperti `/product/1` tetap bisa dibuka saat refresh.

Untuk Vercel bisa pakai `vercel.json` seperti ini:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/" }
  ]
}
```

Untuk Netlify bisa pakai `netlify.toml` seperti ini:

```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## Yang Masih Bisa Diperbaiki

- Menambahkan error handling kalau API gagal.
- Menyimpan data keranjang ke localStorage.
- Membuat tampilan mobile lebih rapi.
- Menambahkan fitur search atau filter kategori.
- Menambahkan halaman checkout sederhana.
- Mengganti beberapa nama file agar lebih konsisten.
