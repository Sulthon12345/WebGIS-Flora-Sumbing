# WebGIS Flora Konservasi Gunung Sumbing

Prototype Sistem Informasi Geografis berbasis web untuk pemetaan flora konservasi di kawasan Gunung Sumbing.

## Stack

- Next.js dan React
- Tailwind CSS
- Leaflet.js dan OpenStreetMap
- MySQL
- Prisma ORM
- Login admin sederhana berbasis cookie

## 1. Syarat Awal

Pastikan perangkat sudah memiliki:

- Node.js LTS versi 18 atau 20
- npm, biasanya otomatis ikut saat instalasi Node.js
- MySQL atau XAMPP dengan service MySQL aktif
- Visual Studio Code atau terminal PowerShell

Cek instalasi Node.js dan npm:

```bash
node --version
npm --version
```

Jika muncul error seperti `node is not recognized` atau `npm is not recognized`, berarti Node.js belum terpasang atau PATH belum aktif. Install Node.js LTS dari `https://nodejs.org`, lalu tutup dan buka ulang terminal.

Pada PowerShell Windows, jika `npm --version` menampilkan error `npm.ps1 cannot be loaded because running scripts is disabled`, gunakan `npm.cmd` sebagai pengganti `npm`.

Contoh:

```bash
npm.cmd --version
npm.cmd install
```

## 2. Instalasi Dependency

Jalankan perintah ini dari folder proyek:

```bash
cd "D:\dokumen sulthon\penelitian RTI 2\RTI"
npm install
```

Jika menggunakan PowerShell dan `npm` diblokir oleh execution policy, jalankan:

```bash
npm.cmd install
```

Jika masih error, coba:

```bash
npm.cmd cache clean --force
npm.cmd install
```

## 3. Konfigurasi Environment

Salin file `.env.example` menjadi `.env`, lalu sesuaikan isinya.

Contoh konfigurasi:

```env
DATABASE_URL="mysql://root:@localhost:3306/webgis_flora_sumbing"
ADMIN_EMAIL="admin@sumbing.local"
ADMIN_PASSWORD="admin12345"
ADMIN_SESSION_SECRET="ganti-dengan-string-panjang-acak"
```

Jika MySQL menggunakan password, contoh:

```env
DATABASE_URL="mysql://root:passwordmysql@localhost:3306/webgis_flora_sumbing"
```

## 4. Membuat Database MySQL

Buka XAMPP Control Panel, lalu klik `Start` pada service `MySQL`.

Setelah MySQL aktif, database dapat dibuat dengan salah satu cara berikut.

Cara A, melalui phpMyAdmin:

1. Buka `http://localhost/phpmyadmin`.
2. Pilih menu `SQL`.
3. Jalankan perintah:

```sql
CREATE DATABASE IF NOT EXISTS webgis_flora_sumbing
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
```

Cara B, melalui terminal PowerShell:

```bash
& "C:\xampp\mysql\bin\mysql.exe" -u root < database\create_database.sql
```

Jika MySQL memakai password:

```bash
& "C:\xampp\mysql\bin\mysql.exe" -u root -p < database\create_database.sql
```

## 5. Menjalankan Prisma

Generate Prisma Client:

```bash
npm.cmd run prisma:generate
```

Membuat tabel database:

```bash
npm.cmd run prisma:migrate -- --name init
```

Mengisi data contoh flora:

```bash
npm.cmd run prisma:seed
```

## 6. Menjalankan Website

Jalankan server development:

```bash
npm.cmd run dev
```

Buka browser:

```text
http://localhost:3000
```

Halaman admin:

```text
http://localhost:3000/admin/login
```

Login default:

```text
Email: admin@sumbing.local
Password: admin12345
```

## 7. Perintah Lain

Menjalankan lint:

```bash
npm.cmd run lint
```

Build untuk produksi:

```bash
npm.cmd run build
```

Menjalankan hasil build:

```bash
npm.cmd run start
```

Membuka Prisma Studio untuk melihat data database:

```bash
npx.cmd prisma studio
```

## 8. Catatan Prototype

Jika database belum dikonfigurasi, halaman publik tetap menampilkan data contoh dari `lib/sampleFlora.js`. Fitur tambah, ubah, dan hapus data admin membutuhkan koneksi MySQL melalui Prisma.
