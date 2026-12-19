import { useState } from "react";
import {
  LayoutDashboard,
  Scissors,
  Users,
  TrendingUp,
  Settings,
  ExternalLink,
  LogOut,
  Menu,
  X,
  Sun,
  Moon,
} from "lucide-react";
import DashboardTab from "./DashboardTab";
import BarbersTab from "./BarbersTab";
import BookingsTab from "./BookingsTab";
import StatsTab from "./StatsTab";
import SettingsTab from "./SettingsTab";

export default function AdminPanel({
  t,
  lang,
  setLang,
  theme,
  setTheme,
  barbers,
  bookings,
  settings,
  setSettings,
  totalRevenue,
  occupancyPercent,
  busyCount,
  onToggleBarberStatus,
  onUpdateBarberPrice,
  onUpdateBookingStatus,
  onSaveSettings,
  onExitSite,
  onLogout,
}) {
  const [tab, setTab] = useState("dashboard");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navItems = [
    { id: "dashboard", label: t.sidebarDashboard, icon: LayoutDashboard },
    { id: "barbers", label: t.sidebarBarbers, icon: Scissors },
    { id: "bookings", label: t.sidebarBookings, icon: Users },
    { id: "stats", label: t.sidebarStats, icon: TrendingUp },
    { id: "settings", label: t.sidebarSettings, icon: Settings },
  ];

  return (
    <div className="min-h-screen flex bg-zinc-50 dark:bg-[#0b0b0d] text-zinc-900 dark:text-zinc-100">
      {drawerOpen && (
        <div
          onClick={() => setDrawerOpen(false)}
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-white dark:bg-[#131316] border-r border-zinc-200 dark:border-zinc-800/80 flex flex-col justify-between transition-transform duration-300 ${
          drawerOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div>
          <div className="h-20 px-6 flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800/80">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500 text-black flex items-center justify-center font-bold">
                <Scissors className="w-5 h-5" />
              </div>
              <div>
                <span className="font-serif font-bold text-lg">
                  Ibo<span className="text-amber-500">Admin</span>
                </span>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Ibo aka boshqaruvi</p>
              </div>
            </div>
            <button
              onClick={() => setDrawerOpen(false)}
              className="lg:hidden p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="p-4 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setTab(item.id);
                    setDrawerOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    active
                      ? "bg-amber-500 text-black font-semibold shadow-md shadow-amber-500/20"
                      : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/70 hover:text-zinc-900 dark:hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-zinc-200 dark:border-zinc-800/80 space-y-2">
          <button
            onClick={onExitSite}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
          >
            <ExternalLink className="w-4 h-4 text-amber-500" />
            <span>{t.exitToSite}</span>
          </button>
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-500/10 transition"
          >
            <LogOut className="w-4 h-4" />
            <span>{t.logout}</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-20 px-4 sm:px-8 border-b border-zinc-200 dark:border-zinc-800/80 bg-white/80 dark:bg-[#131316]/80 backdrop-blur-md flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-lg sm:text-xl font-bold tracking-tight">
              {navItems.find((n) => n.id === tab)?.label}
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="flex bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl">
              {["uz", "ru", "en"].map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold uppercase transition ${
                    lang === l
                      ? "bg-amber-500 text-black"
                      : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:border-amber-500/50 border border-transparent transition"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-zinc-700" />
              )}
            </button>
          </div>
        </header>

        <main className="p-4 sm:p-8 max-w-7xl w-full mx-auto">
          {tab === "dashboard" && (
            <DashboardTab
              t={t}
              totalRevenue={totalRevenue}
              bookingsCount={bookings.length}
              occupancyPercent={occupancyPercent}
              busyCount={busyCount}
              totalBarbers={barbers.length}
              barbers={barbers}
            />
          )}
          {tab === "barbers" && (
            <BarbersTab
              barbers={barbers}
              lang={lang}
              t={t}
              onToggleStatus={onToggleBarberStatus}
              onUpdatePrice={onUpdateBarberPrice}
            />
          )}
          {tab === "bookings" && (
            <BookingsTab bookings={bookings} t={t} onStatusChange={onUpdateBookingStatus} />
          )}
          {tab === "stats" && <StatsTab barbers={barbers} bookings={bookings} t={t} />}
          {tab === "settings" && (
            <SettingsTab
              settings={settings}
              setSettings={setSettings}
              t={t}
              onSave={onSaveSettings}
            />
          )}
        </main>
      </div>
    </div>
  );
}