CREATE DATABASE IF NOT EXISTS webgis_flora_sumbing
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE webgis_flora_sumbing;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin') NOT NULL DEFAULT 'admin',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS status_konservasi (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama_status VARCHAR(100) NOT NULL,
  deskripsi TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS kategori_flora (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama_kategori VARCHAR(100) NOT NULL,
  deskripsi TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS flora (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama_lokal VARCHAR(150) NOT NULL,
  nama_latin VARCHAR(150) NOT NULL,
  deskripsi TEXT NOT NULL,
  habitat TEXT NOT NULL,
  latitude DECIMAL(10,8) NOT NULL,
  longitude DECIMAL(11,8) NOT NULL,
  altitude INT,
  status_id INT NOT NULL,
  kategori_id INT NOT NULL,
  created_by INT,
  observation_date DATE,
  data_source VARCHAR(180),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_flora_status
    FOREIGN KEY (status_id) REFERENCES status_konservasi(id)
    ON UPDATE CASCADE,
  CONSTRAINT fk_flora_kategori
    FOREIGN KEY (kategori_id) REFERENCES kategori_flora(id)
    ON UPDATE CASCADE,
  CONSTRAINT fk_flora_user
    FOREIGN KEY (created_by) REFERENCES users(id)
    ON DELETE SET NULL
    ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS foto_flora (
  id INT AUTO_INCREMENT PRIMARY KEY,
  flora_id INT NOT NULL,
  file_path VARCHAR(255) NOT NULL,
  caption VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_foto_flora
    FOREIGN KEY (flora_id) REFERENCES flora(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

INSERT IGNORE INTO users (id, name, email, password, role)
VALUES
  (1, 'Administrator', 'admin@sumbing.local', 'admin12345', 'admin');

INSERT IGNORE INTO status_konservasi (id, nama_status, deskripsi)
VALUES
  (1, 'Dilindungi', 'Flora yang memiliki perlindungan khusus dan perlu dijaga keberadaannya.'),
  (2, 'Langka', 'Flora dengan jumlah atau sebaran yang terbatas.'),
  (3, 'Rentan', 'Flora yang memiliki potensi ancaman terhadap kelestariannya.'),
  (4, 'Perlu pemantauan', 'Flora yang perlu diamati secara berkala dalam kawasan kajian.');

INSERT IGNORE INTO kategori_flora (id, nama_kategori, deskripsi)
VALUES
  (1, 'Pohon', 'Flora berkayu dengan batang utama yang jelas.'),
  (2, 'Semak', 'Flora berkayu rendah dengan percabangan dekat permukaan tanah.'),
  (3, 'Anggrek', 'Flora dari kelompok Orchidaceae.'),
  (4, 'Paku', 'Flora pteridophyta yang berkembang biak dengan spora.'),
  (5, 'Herba pegunungan', 'Flora tidak berkayu yang umum ditemukan pada zona pegunungan.'),
  (6, 'Tumbuhan karnivora', 'Flora yang memperoleh nutrisi tambahan dari serangga atau hewan kecil.');

INSERT IGNORE INTO flora (
  id,
  nama_lokal,
  nama_latin,
  deskripsi,
  habitat,
  latitude,
  longitude,
  altitude,
  status_id,
  kategori_id,
  created_by,
  observation_date,
  data_source
)
VALUES
  (
    1,
    'Edelweis Jawa',
    'Anaphalis javanica',
    'Flora pegunungan yang umum dijumpai pada zona subalpin dan memiliki nilai konservasi tinggi karena habitatnya terbatas.',
    'Padang terbuka subalpin',
    -7.38384000,
    110.07135000,
    2870,
    1,
    5,
    1,
    '2025-08-12',
    'Observasi lapangan dan studi literatur'
  ),
  (
    2,
    'Kantong Semar',
    'Nepenthes gymnamphora',
    'Tumbuhan karnivora yang hidup pada area lembap dengan kantong modifikasi daun untuk menangkap serangga.',
    'Lereng lembap dan semak pegunungan',
    -7.37712000,
    110.05892000,
    2380,
    3,
    6,
    1,
    '2025-08-14',
    'Studi literatur'
  ),
  (
    3,
    'Puspa',
    'Schima wallichii',
    'Pohon hutan pegunungan yang berperan penting dalam struktur vegetasi dan perlindungan tanah di kawasan lereng.',
    'Hutan pegunungan bawah',
    -7.39572000,
    110.08145000,
    1760,
    4,
    1,
    1,
    '2025-08-16',
    'Observasi lapangan'
  ),
  (
    4,
    'Rasamala',
    'Altingia excelsa',
    'Pohon besar penyusun hutan pegunungan yang memiliki fungsi ekologis sebagai penahan air dan habitat biota.',
    'Hutan pegunungan',
    -7.40231000,
    110.06517000,
    1925,
    4,
    1,
    1,
    '2025-08-18',
    'Observasi lapangan dan wawancara'
  ),
  (
    5,
    'Anggrek Tanah',
    'Phaius tankervilleae',
    'Anggrek terestrial yang dapat ditemukan pada area teduh dan lembap dengan intensitas cahaya sedang.',
    'Lantai hutan lembap',
    -7.39028000,
    110.05083000,
    2140,
    1,
    3,
    1,
    '2025-08-20',
    'Studi literatur'
  );

INSERT IGNORE INTO foto_flora (id, flora_id, file_path, caption)
VALUES
  (
    1,
    1,
    'https://upload.wikimedia.org/wikipedia/commons/6/68/Anaphalis_javanica_01.jpg',
    'Edelweis Jawa'
  ),
  (
    2,
    2,
    'https://upload.wikimedia.org/wikipedia/commons/9/9f/Nepenthes_gymnamphora.jpg',
    'Kantong Semar'
  ),
  (
    3,
    3,
    'https://upload.wikimedia.org/wikipedia/commons/e/e4/Schima_wallichii_flowers.jpg',
    'Puspa'
  ),
  (
    4,
    4,
    'https://upload.wikimedia.org/wikipedia/commons/5/52/Altingia_excelsa.jpg',
    'Rasamala'
  ),
  (
    5,
    5,
    'https://upload.wikimedia.org/wikipedia/commons/5/5d/Phaius_tankervilleae.jpg',
    'Anggrek Tanah'
  );

SELECT
  flora.id,
  flora.nama_lokal,
  flora.nama_latin,
  kategori_flora.nama_kategori,
  status_konservasi.nama_status,
  flora.latitude,
  flora.longitude,
  flora.altitude
FROM flora
JOIN kategori_flora ON kategori_flora.id = flora.kategori_id
JOIN status_konservasi ON status_konservasi.id = flora.status_id
ORDER BY flora.nama_lokal ASC;
