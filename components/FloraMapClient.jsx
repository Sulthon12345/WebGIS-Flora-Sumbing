"use client";

import { useEffect, useMemo } from "react";
import Link from "next/link";
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import StatusBadge from "@/components/StatusBadge";
import { sumbingCenter } from "@/lib/sampleFlora";

const statusClass = (status) => {
  if (status === "Dilindungi") return "flora-marker--protected";
  if (status === "Rentan") return "flora-marker--vulnerable";
  return "flora-marker--monitoring";
};

const markerIcon = (status) =>
  L.divIcon({
    className: "flora-marker-shell",
    html: `<span class="flora-marker ${statusClass(status)}"><span></span></span>`,
    iconSize: [28, 28],
    iconAnchor: [14, 28],
    popupAnchor: [0, -28]
  });

function FitBounds({ flora }) {
  const map = useMap();

  useEffect(() => {
    if (!flora.length) return;
    const bounds = L.latLngBounds(flora.map((item) => [item.latitude, item.longitude]));
    map.fitBounds(bounds, { padding: [38, 38], maxZoom: 14 });
  }, [flora, map]);

  return null;
}

export default function FloraMapClient({ flora = [], compact = false }) {
  const validFlora = useMemo(
    () => flora.filter((item) => Number.isFinite(Number(item.latitude)) && Number.isFinite(Number(item.longitude))),
    [flora]
  );

  return (
    <div className={compact ? "map-shell map-shell-compact" : "map-shell"}>
      <MapContainer center={sumbingCenter} zoom={12} scrollWheelZoom className="h-full w-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FitBounds flora={validFlora} />
        {validFlora.map((item) => (
          <Marker
            key={item.id}
            position={[Number(item.latitude), Number(item.longitude)]}
            icon={markerIcon(item.conservationStatus)}
          >
            <Popup minWidth={240}>
              <div className="space-y-3">
                <div>
                  <p className="text-base font-bold text-canopy-900">{item.name}</p>
                  <p className="text-sm italic text-slate-500">{item.latinName}</p>
                </div>
                <StatusBadge status={item.conservationStatus} />
                <dl className="grid grid-cols-2 gap-2 text-xs text-slate-600">
                  <div>
                    <dt className="font-semibold text-slate-500">Habitat</dt>
                    <dd>{item.habitat}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-500">Elevasi</dt>
                    <dd>{item.altitude ? `${item.altitude} mdpl` : "-"}</dd>
                  </div>
                </dl>
                <Link
                  href={`/flora/${item.id}`}
                  className="inline-flex rounded-md bg-canopy-700 px-3 py-2 text-xs font-semibold text-white hover:bg-canopy-900"
                >
                  Detail
                </Link>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
