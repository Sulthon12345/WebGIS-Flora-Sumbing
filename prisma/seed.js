const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const statuses = [
  { namaStatus: "Dilindungi", deskripsi: "Flora yang memiliki perlindungan khusus dan perlu dijaga keberadaannya." },
  { namaStatus: "Langka", deskripsi: "Flora dengan jumlah atau sebaran yang terbatas." },
  { namaStatus: "Rentan", deskripsi: "Flora yang memiliki potensi ancaman terhadap kelestariannya." },
  { namaStatus: "Perlu pemantauan", deskripsi: "Flora yang perlu diamati secara berkala dalam kawasan kajian." }
];

const categories = [
  { namaKategori: "Pohon", deskripsi: "Flora berkayu dengan batang utama yang jelas." },
  { namaKategori: "Semak", deskripsi: "Flora berkayu rendah dengan percabangan dekat permukaan tanah." },
  { namaKategori: "Anggrek", deskripsi: "Flora dari kelompok Orchidaceae." },
  { namaKategori: "Paku", deskripsi: "Flora pteridophyta yang berkembang biak dengan spora." },
  { namaKategori: "Herba pegunungan", deskripsi: "Flora tidak berkayu yang umum ditemukan pada zona pegunungan." },
  { namaKategori: "Tumbuhan karnivora", deskripsi: "Flora yang memperoleh nutrisi tambahan dari serangga atau hewan kecil." }
];

const flora = [
  {
    namaLokal: "Edelweis Jawa",
    namaLatin: "Anaphalis javanica",
    deskripsi:
      "Flora pegunungan yang umum dijumpai pada zona subalpin dan memiliki nilai konservasi tinggi karena habitatnya terbatas.",
    status: "Dilindungi",
    kategori: "Herba pegunungan",
    habitat: "Padang terbuka subalpin",
    latitude: -7.38384,
    longitude: 110.07135,
    altitude: 2870,
    filePath:
      "https://upload.wikimedia.org/wikipedia/commons/6/68/Anaphalis_javanica_01.jpg",
    observationDate: new Date("2025-08-12"),
    dataSource: "Observasi lapangan dan studi literatur"
  },
  {
    namaLokal: "Kantong Semar",
    namaLatin: "Nepenthes gymnamphora",
    deskripsi:
      "Tumbuhan karnivora yang hidup pada area lembap dengan kantong modifikasi daun untuk menangkap serangga.",
    status: "Rentan",
    kategori: "Tumbuhan karnivora",
    habitat: "Lereng lembap dan semak pegunungan",
    latitude: -7.37712,
    longitude: 110.05892,
    altitude: 2380,
    filePath:
      "https://upload.wikimedia.org/wikipedia/commons/9/9f/Nepenthes_gymnamphora.jpg",
    observationDate: new Date("2025-08-14"),
    dataSource: "Studi literatur"
  },
  {
    namaLokal: "Puspa",
    namaLatin: "Schima wallichii",
    deskripsi:
      "Pohon hutan pegunungan yang berperan penting dalam struktur vegetasi dan perlindungan tanah di kawasan lereng.",
    status: "Perlu pemantauan",
    kategori: "Pohon",
    habitat: "Hutan pegunungan bawah",
    latitude: -7.39572,
    longitude: 110.08145,
    altitude: 1760,
    filePath:
      "https://upload.wikimedia.org/wikipedia/commons/e/e4/Schima_wallichii_flowers.jpg",
    observationDate: new Date("2025-08-16"),
    dataSource: "Observasi lapangan"
  },
  {
    namaLokal: "Rasamala",
    namaLatin: "Altingia excelsa",
    deskripsi:
      "Pohon besar penyusun hutan pegunungan yang memiliki fungsi ekologis sebagai penahan air dan habitat biota.",
    status: "Perlu pemantauan",
    kategori: "Pohon",
    habitat: "Hutan pegunungan",
    latitude: -7.40231,
    longitude: 110.06517,
    altitude: 1925,
    filePath:
      "https://upload.wikimedia.org/wikipedia/commons/5/52/Altingia_excelsa.jpg",
    observationDate: new Date("2025-08-18"),
    dataSource: "Observasi lapangan dan wawancara"
  },
  {
    namaLokal: "Anggrek Tanah",
    namaLatin: "Phaius tankervilleae",
    deskripsi:
      "Anggrek terestrial yang dapat ditemukan pada area teduh dan lembap dengan intensitas cahaya sedang.",
    status: "Dilindungi",
    kategori: "Anggrek",
    habitat: "Lantai hutan lembap",
    latitude: -7.39028,
    longitude: 110.05083,
    altitude: 2140,
    filePath:
      "https://upload.wikimedia.org/wikipedia/commons/5/5d/Phaius_tankervilleae.jpg",
    observationDate: new Date("2025-08-20"),
    dataSource: "Studi literatur"
  }
];

async function main() {
  await prisma.fotoFlora.deleteMany();
  await prisma.flora.deleteMany();
  await prisma.statusKonservasi.deleteMany();
  await prisma.kategoriFlora.deleteMany();
  await prisma.user.deleteMany();

  const admin = await prisma.user.create({
    data: {
      name: "Administrator",
      email: "admin@sumbing.local",
      password: "admin12345",
      role: "admin"
    }
  });

  for (const item of statuses) {
    await prisma.statusKonservasi.create({ data: item });
  }

  for (const item of categories) {
    await prisma.kategoriFlora.create({ data: item });
  }

  const statusRecords = await prisma.statusKonservasi.findMany();
  const categoryRecords = await prisma.kategoriFlora.findMany();

  for (const item of flora) {
    const status = statusRecords.find((record) => record.namaStatus === item.status);
    const kategori = categoryRecords.find((record) => record.namaKategori === item.kategori);

    await prisma.flora.create({
      data: {
        namaLokal: item.namaLokal,
        namaLatin: item.namaLatin,
        deskripsi: item.deskripsi,
        habitat: item.habitat,
        latitude: item.latitude,
        longitude: item.longitude,
        altitude: item.altitude,
        observationDate: item.observationDate,
        dataSource: item.dataSource,
        statusId: status.id,
        kategoriId: kategori.id,
        createdBy: admin.id,
        foto: {
          create: {
            filePath: item.filePath,
            caption: item.namaLokal
          }
        }
      }
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
