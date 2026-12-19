import { Scissors, Sun, Moon, Lock } from "lucide-react";

export default function Navbar({ lang, setLang, darkMode, setDarkMode, onOpenLogin, t }) {
  return (
    <header className="navbar">
      <a href="#top" className="navbar-brand">
        <Scissors size={20} color="#f59e0b" />
        <span>IboBarberShop</span>
      </a>

      <div className="navbar-actions">
        <div className="nav-lang">
          {["uz", "ru", "en"].map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setLang(code)}
              className={lang === code ? "active" : ""}
            >
              {code}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setDarkMode((prev) => !prev)}
          className="btn btn-outline"
          aria-label="Theme"
        >
          {darkMode ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        <button type="button" onClick={onOpenLogin} className="btn btn-outline">
          <Lock size={15} />
          <span>{t.adminLogin}</span>
        </button>
      </div>
    </header>
  );
}