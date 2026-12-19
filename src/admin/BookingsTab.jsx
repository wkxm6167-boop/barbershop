import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { formatMoney } from "../utils/format";

export default function BookingsTab({ bookings, t, onStatusChange }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = useMemo(() => {
    return bookings.filter((b) => {
      const matchesStatus = statusFilter === "all" || b.status === statusFilter;
      const q = search.toLowerCase();
      const matchesQuery =
        !q ||
        b.clientName.toLowerCase().includes(q) ||
        b.phone.toLowerCase().includes(q) ||
        b.barberName.toLowerCase().includes(q) ||
        b.id.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [bookings, statusFilter, search]);

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-[#151519] border border-zinc-200 dark:border-zinc-800/80 space-y-5">
      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800/80 text-sm outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800/80 text-sm outline-none focus:ring-2 focus:ring-amber-500"
        >
          <option value="all">{t.allStatuses}</option>
          <option value="pending">{t.statusPending}</option>
          <option value="completed">{t.statusCompleted}</option>
          <option value="cancelled">{t.statusCancelled}</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 text-xs uppercase">
              <th className="py-3 px-3">ID</th>
              <th className="py-3 px-3">{t.clientName}</th>
              <th className="py-3 px-3">{t.clientPhone}</th>
              <th className="py-3 px-3">{t.selectBarber}</th>
              <th className="py-3 px-3">{t.selectTime}</th>
              <th className="py-3 px-3">{t.price}</th>
              <th className="py-3 px-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/70">
            {filtered.map((item) => (
              <tr key={item.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/30">
                <td className="py-3.5 px-3 font-mono text-xs text-amber-500">{item.id}</td>
                <td className="py-3.5 px-3 font-semibold">{item.clientName}</td>
                <td className="py-3.5 px-3 text-zinc-500 dark:text-zinc-400">{item.phone}</td>
                <td className="py-3.5 px-3">{item.barberName}</td>
                <td className="py-3.5 px-3 whitespace-nowrap">
                  {item.date} • <strong>{item.time}</strong>
                </td>
                <td className="py-3.5 px-3 font-semibold whitespace-nowrap">
                  {formatMoney(item.price)} {t.sum}
                </td>
                <td className="py-3.5 px-3">
                  <select
                    value={item.status}
                    onChange={(e) => onStatusChange(item.id, e.target.value)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold outline-none cursor-pointer ${
                      item.status === "completed"
                        ? "bg-emerald-500/15 text-emerald-500"
                        : item.status === "cancelled"
                        ? "bg-rose-500/15 text-rose-500"
                        : "bg-amber-500/15 text-amber-500"
                    }`}
                  >
                    <option value="pending">{t.statusPending}</option>
                    <option value="completed">{t.statusCompleted}</option>
                    <option value="cancelled">{t.statusCancelled}</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}