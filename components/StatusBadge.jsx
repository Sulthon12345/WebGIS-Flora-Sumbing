const toneByStatus = {
  Dilindungi: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Rentan: "border-amber-200 bg-amber-50 text-amber-700",
  "Perlu pemantauan": "border-sky-200 bg-sky-50 text-sky-700"
};

export default function StatusBadge({ status }) {
  const tone = toneByStatus[status] || "border-slate-200 bg-slate-50 text-slate-700";

  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${tone}`}>
      {status}
    </span>
  );
}
