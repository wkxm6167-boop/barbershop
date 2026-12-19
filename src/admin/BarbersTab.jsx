import { useState } from "react";
import { Edit3, Check } from "lucide-react";
import { formatMoney } from "../utils/format";

export default function BarbersTab({ barbers, lang, t, onToggleStatus, onUpdatePrice }) {
  const [editingId, setEditingId] = useState(null);
  const [tempPrice, setTempPrice] = useState("");

  const handleSave = (id) => {
    const parsed = parseInt(tempPrice.replace(/\s+/g, ""), 10);
    if (!isNaN(parsed) && parsed > 0) {
      onUpdatePrice(id, parsed);
    }
    setEditingId(null);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      {barbers.map((b) => (
        <div
          key={b.id}
          className="p-5 rounded-2xl bg-white dark:bg-[#151519] border border-zinc-200 dark:border-zinc-800/80 flex flex-col justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <img
              src={b.avatar}
              alt={b.name}
              className="w-16 h-16 rounded-2xl object-cover border border-amber-500/30"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-bold truncate">{b.name}</h3>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    b.status === "free"
                      ? "bg-emerald-500/15 text-emerald-500"
                      : "bg-rose-500/15 text-rose-500"
                  }`}
                >
                  {b.status === "free" ? t.free : t.busy}
                </span>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                {b.specialty[lang]} • {b.experience} {t.years}
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                {t.clientsServed}: <strong>{b.clientsCount}</strong> • {t.earned}:{" "}
                <strong className="text-amber-500">{formatMoney(b.revenue)}</strong>
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-2">
            {editingId === b.id ? (
              <div className="flex items-center gap-1.5 flex-1">
                <input
                  type="number"
                  value={tempPrice}
                  onChange={(e) => setTempPrice(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-sm outline-none border border-amber-500"
                />
                <button
                  onClick={() => handleSave(b.id)}
                  className="p-2 rounded-lg bg-amber-500 text-black"
                >
                  <Check className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setEditingId(b.id);
                  setTempPrice(String(b.price));
                }}
                className="flex items-center gap-1.5 text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:text-amber-500"
              >
                <Edit3 className="w-3.5 h-3.5 text-amber-500" />
                <span>
                  {formatMoney(b.price)} {t.sum}
                </span>
              </button>
            )}

            <button
              onClick={() => onToggleStatus(b.id)}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-zinc-100 dark:bg-zinc-800 hover:bg-amber-500 hover:text-black transition"
            >
              {t.toggleStatus}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}