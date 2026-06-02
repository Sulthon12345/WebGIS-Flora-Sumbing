import prisma from "@/lib/prisma";
import { sampleFlora } from "@/lib/sampleFlora";

const toDateString = (value) => {
  if (!value) return "";
  if (typeof value === "string") return value.slice(0, 10);
  return value.toISOString().slice(0, 10);
};

export const serializeFlora = (flora) => ({
  id: flora.id,
  name: flora.name ?? flora.namaLokal,
  latinName: flora.latinName ?? flora.namaLatin,
  description: flora.description ?? flora.deskripsi,
  conservationStatus: flora.conservationStatus ?? flora.status?.namaStatus ?? "",
  category: flora.category ?? flora.kategori?.namaKategori ?? "",
  statusId: flora.statusId ?? flora.status?.id ?? null,
  kategoriId: flora.kategoriId ?? flora.kategori?.id ?? null,
  habitat: flora.habitat,
  latitude: Number(flora.latitude),
  longitude: Number(flora.longitude),
  altitude: flora.altitude ?? null,
  imageUrl: flora.imageUrl || flora.foto?.[0]?.filePath || "",
  imageCaption: flora.foto?.[0]?.caption || "",
  observationDate: toDateString(flora.observationDate),
  dataSource: flora.dataSource || "",
  createdAt: toDateString(flora.createdAt),
  updatedAt: toDateString(flora.updatedAt)
});

export const listFlora = async () => {
  if (!process.env.DATABASE_URL) {
    return sampleFlora;
  }

  try {
    const flora = await prisma.flora.findMany({
      include: { status: true, kategori: true, foto: true },
      orderBy: [{ namaLokal: "asc" }]
    });
    return flora.map(serializeFlora);
  } catch (error) {
    console.warn("Database flora tidak tersedia, memakai data contoh.", error.message);
    return sampleFlora;
  }
};

export const getFloraById = async (id) => {
  const numericId = Number(id);

  if (!process.env.DATABASE_URL) {
    return sampleFlora.find((flora) => flora.id === numericId) || null;
  }

  try {
    const flora = await prisma.flora.findUnique({
      where: { id: numericId },
      include: { status: true, kategori: true, foto: true }
    });

    if (!flora) return null;
    return {
      ...serializeFlora(flora),
      images: flora.foto || []
    };
  } catch (error) {
    console.warn("Detail flora memakai data contoh.", error.message);
    return sampleFlora.find((flora) => flora.id === numericId) || null;
  }
};

const ensureDatabase = () => {
  if (!process.env.DATABASE_URL) {
    throw new Error("Database MySQL belum dikonfigurasi. Isi DATABASE_URL pada file .env.");
  }
};

export const parseFloraPayload = (payload) => {
  const requiredFields = [
    "name",
    "latinName",
    "description",
    "statusId",
    "kategoriId",
    "habitat",
    "latitude",
    "longitude"
  ];

  requiredFields.forEach((field) => {
    if (!String(payload[field] ?? "").trim()) {
      throw new Error(`Field ${field} wajib diisi.`);
    }
  });

  const latitude = Number(payload.latitude);
  const longitude = Number(payload.longitude);
  const altitude = payload.altitude === "" || payload.altitude == null ? null : Number(payload.altitude);
  const statusId = Number(payload.statusId);
  const kategoriId = Number(payload.kategoriId);

  if (Number.isNaN(latitude) || latitude < -90 || latitude > 90) {
    throw new Error("Latitude harus berupa angka antara -90 sampai 90.");
  }

  if (Number.isNaN(longitude) || longitude < -180 || longitude > 180) {
    throw new Error("Longitude harus berupa angka antara -180 sampai 180.");
  }

  if (altitude !== null && Number.isNaN(altitude)) {
    throw new Error("Ketinggian lokasi harus berupa angka.");
  }

  if (Number.isNaN(statusId)) {
    throw new Error("Status konservasi wajib dipilih.");
  }

  if (Number.isNaN(kategoriId)) {
    throw new Error("Kategori flora wajib dipilih.");
  }

  return {
    namaLokal: payload.name.trim(),
    namaLatin: payload.latinName.trim(),
    deskripsi: payload.description.trim(),
    habitat: payload.habitat.trim(),
    latitude,
    longitude,
    altitude,
    statusId,
    kategoriId,
    imageUrl: payload.imageUrl?.trim() || "",
    imageCaption: payload.imageCaption?.trim() || payload.name.trim(),
    observationDate: payload.observationDate ? new Date(payload.observationDate) : null,
    dataSource: payload.dataSource?.trim() || null
  };
};

export const createFlora = async (payload) => {
  ensureDatabase();
  const { imageUrl, imageCaption, ...data } = parseFloraPayload(payload);
  const flora = await prisma.flora.create({
    data: {
      ...data,
      foto: imageUrl
        ? {
            create: {
              filePath: imageUrl,
              caption: imageCaption
            }
          }
        : undefined
    },
    include: { status: true, kategori: true, foto: true }
  });
  return serializeFlora(flora);
};

export const updateFlora = async (id, payload) => {
  ensureDatabase();
  const { imageUrl, imageCaption, ...data } = parseFloraPayload(payload);
  await prisma.flora.update({
    where: { id: Number(id) },
    data
  });
  await prisma.fotoFlora.deleteMany({ where: { floraId: Number(id) } });
  if (imageUrl) {
    await prisma.fotoFlora.create({
      data: {
        floraId: Number(id),
        filePath: imageUrl,
        caption: imageCaption
      }
    });
  }
  const flora = await prisma.flora.findUnique({
    where: { id: Number(id) },
    include: { status: true, kategori: true, foto: true }
  });
  return serializeFlora(flora);
};

export const deleteFlora = async (id) => {
  ensureDatabase();
  await prisma.flora.delete({
    where: { id: Number(id) }
  });
};

export const listStatuses = async () => {
  if (!process.env.DATABASE_URL) {
    return [...new Set(sampleFlora.map((flora) => flora.conservationStatus))].map((name, index) => ({
      id: index + 1,
      name,
      description: ""
    }));
  }

  const statuses = await prisma.statusKonservasi.findMany({ orderBy: { namaStatus: "asc" } });
  return statuses.map((item) => ({ id: item.id, name: item.namaStatus, description: item.deskripsi || "" }));
};

export const listCategories = async () => {
  if (!process.env.DATABASE_URL) {
    return [...new Set(sampleFlora.map((flora) => flora.category))].map((name, index) => ({
      id: index + 1,
      name,
      description: ""
    }));
  }

  const categories = await prisma.kategoriFlora.findMany({ orderBy: { namaKategori: "asc" } });
  return categories.map((item) => ({ id: item.id, name: item.namaKategori, description: item.deskripsi || "" }));
};

export const createStatus = async (payload) => {
  ensureDatabase();
  const item = await prisma.statusKonservasi.create({
    data: {
      namaStatus: payload.name.trim(),
      deskripsi: payload.description?.trim() || null
    }
  });
  return { id: item.id, name: item.namaStatus, description: item.deskripsi || "" };
};

export const updateStatus = async (id, payload) => {
  ensureDatabase();
  const item = await prisma.statusKonservasi.update({
    where: { id: Number(id) },
    data: {
      namaStatus: payload.name.trim(),
      deskripsi: payload.description?.trim() || null
    }
  });
  return { id: item.id, name: item.namaStatus, description: item.deskripsi || "" };
};

export const deleteStatus = async (id) => {
  ensureDatabase();
  await prisma.statusKonservasi.delete({ where: { id: Number(id) } });
};

export const createCategory = async (payload) => {
  ensureDatabase();
  const item = await prisma.kategoriFlora.create({
    data: {
      namaKategori: payload.name.trim(),
      deskripsi: payload.description?.trim() || null
    }
  });
  return { id: item.id, name: item.namaKategori, description: item.deskripsi || "" };
};

export const updateCategory = async (id, payload) => {
  ensureDatabase();
  const item = await prisma.kategoriFlora.update({
    where: { id: Number(id) },
    data: {
      namaKategori: payload.name.trim(),
      deskripsi: payload.description?.trim() || null
    }
  });
  return { id: item.id, name: item.namaKategori, description: item.deskripsi || "" };
};

export const deleteCategory = async (id) => {
  ensureDatabase();
  await prisma.kategoriFlora.delete({ where: { id: Number(id) } });
};
