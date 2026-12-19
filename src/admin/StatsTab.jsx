import { formatMoney } from "../utils/format";

export default function StatsTab({ barbers, bookings, t }) {
  const avgPrice = Math.round(
    barbers.reduce((acc, b) => acc + b.price, 0) / Math.max(barbers.length, 1)
  );
  const completedCount = bookings.filter((b) => b.status === "completed").length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="p-6 rounded-2xl bg-white dark:bg-[#151519] border border-zinc-200 dark:border-zinc-800/80">
        <h3 className="font-bold mb-4">{t.barberStatsTitle}</h3>
        <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {barbers
            .slice()
            .sort((a, b) => b.revenue - a.revenue)
            .map((b, idx) => (
              <div key={b.id} className="py-3 flex items-center justify-between text-sm">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-amber-500/15 text-amber-500 font-bold text-xs flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <span className="font-medium">{b.name}</span>
                </div>
                <span className="font-bold text-amber-500">
                  {formatMoney(b.revenue)} {t.sum}
                </span>
              </div>
            ))}
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-white dark:bg-[#151519] border border-zinc-200 dark:border-zinc-800/80 flex flex-col justify-between">
        <div>
          <h3 className="font-bold mb-2">Xulosa ko'rsatkichlari</h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">
            Barcha ma'lumotlar localStorage orqali real vaqtda yangilanadi.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/60">
            <p className="text-xs text-zinc-500">O'rtacha narx</p>
            <p className="text-lg font-extrabold text-amber-500 mt-1">
              {formatMoney(avgPrice)} {t.sum}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/60">
            <p className="text-xs text-zinc-500">{t.statusCompleted}</p>
            <p className="text-lg font-extrabold text-emerald-500 mt-1">{completedCount} ta</p>
          </div>
        </div>
      </div>
    </div>
  );
}