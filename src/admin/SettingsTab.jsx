export default function SettingsTab({ settings, setSettings, t, onSave }) {
  return (
    <div className="max-w-2xl p-6 rounded-2xl bg-white dark:bg-[#151519] border border-zinc-200 dark:border-zinc-800/80 space-y-5">
      <div>
        <label className="block text-sm font-medium mb-1.5">{t.tgBotToken}</label>
        <input
          type="text"
          value={settings.botToken}
          onChange={(e) => setSettings({ ...settings, botToken: e.target.value })}
          placeholder="123456789:ABCdefGhIJKlmNoPQRsTUVwxyz"
          className="w-full px-4 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-sm outline-none focus:ring-2 focus:ring-amber-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1.5">{t.tgChatId}</label>
        <input
          type="text"
          value={settings.chatId}
          onChange={(e) => setSettings({ ...settings, chatId: e.target.value })}
          placeholder="-1001234567890"
          className="w-full px-4 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-sm outline-none focus:ring-2 focus:ring-amber-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1.5">{t.workingHours}</label>
        <input
          type="text"
          value={settings.workingHours}
          onChange={(e) => setSettings({ ...settings, workingHours: e.target.value })}
          className="w-full px-4 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-sm outline-none focus:ring-2 focus:ring-amber-500"
        />
      </div>
      <button
        onClick={onSave}
        className="px-6 py-3 rounded-xl bg-amber-500 text-black font-bold text-sm hover:bg-amber-400 transition"
      >
        {t.saveSettings}
      </button>
    </div>
  );
} 