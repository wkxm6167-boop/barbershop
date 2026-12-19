
import { DollarSign, Calendar, Scissors, Users } from "lucide-react";
import { formatMoney } from "../utils/format";

export default function DashboardTab({ t, totalRevenue, bookingsCount, occupancyPercent, busyCount, totalBarbers, barbers }) {
  const totalClients = barbers.reduce((acc, b) => acc + b.clientsCount, 0);
  const maxRev = Math.max(...barbers.map((x) => x.revenue), 1);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <div className="p-6 rounded-2xl bg-white dark:bg-[#151519] border border-zinc-200 dark:border-zinc-800/80 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-zinc-500 dark:text-zinc-400">{t.kpiRevenue}</span>
            <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-extrabold">
            {formatMoney(totalRevenue)} <span className="text-xs font-normal text-zinc-400">{t.sum}</span>
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-[#151519] border border-zinc-200 dark:border-zinc-800/80 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-zinc-500 dark:text-zinc-400">{t.kpiTodayOrders}</span>
            <div className="w-10 h-10 rounded-xl bg-blue-500/15 text-blue-500 flex items-center justify-center">
              <Calendar className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-extrabold">{bookingsCount}</p>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-[#151519] border border-zinc-200 dark:border-zinc-800/80 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-zinc-500 dark:text-zinc-400">{t.kpiOccupancy}</span>
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center">
              <Scissors className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-extrabold">
            {occupancyPercent}%{" "}
            <span className="text-xs font-normal text-zinc-400">
              ({busyCount}/{totalBarbers} {t.busy.toLowerCase()})
            </span>
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-[#151519] border border-zinc-200 dark:border-zinc-800/80 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-zinc-500 dark:text-zinc-400">{t.kpiClients}</span>
            <div className="w-10 h-10 rounded-xl bg-purple-500/15 text-purple-500 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-extrabold">{totalClients}</p>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-white dark:bg-[#151519] border border-zinc-200 dark:border-zinc-800/80">
        <h2 className="text-base font-bold mb-5">{t.barberStatsTitle}</h2>
        <div className="space-y-4">
          {barbers.map((b) => {
            const pct = Math.min(100, Math.round((b.revenue / maxRev) * 100));
            return (
              <div key={b.id} className="space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{b.name}</span>
                  <span className="text-amber-500 font-semibold">
                    {formatMoney(b.revenue)} {t.sum}
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-600 transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}