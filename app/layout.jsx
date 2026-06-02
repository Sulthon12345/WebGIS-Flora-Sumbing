import "leaflet/dist/leaflet.css";
import "./globals.css";

export const metadata = {
  title: "WebGIS Flora Konservasi Gunung Sumbing",
  description: "Sistem Informasi Geografis berbasis web untuk pemetaan flora konservasi di kawasan Gunung Sumbing."
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
