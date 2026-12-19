import { Calendar, Sparkles } from "lucide-react";

export default function Hero({ barbersCount, availableCount, avgWait, onOpenBooking, t }) {
  return (
    <section id="top" className="hero">
      <div className="hero-badge">
        <Sparkles size={14} />
        <span>{t.heroBadge}</span>
      </div>

      <h1>{t.heroTitle}</h1>
      <p>{t.heroSubtitle}</p>

      <div className="hero-buttons">
        <button type="button" onClick={onOpenBooking} className="btn btn-primary">
          <Calendar size={16} />
          <span>{t.bookNow}</span>
        </button>
        <a href="#barbers" className="btn btn-outline">
          {t.chooseBarber}
        </a>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{barbersCount}</div>
          <div className="stat-label">{t.statBarbers}</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{availableCount}</div>
          <div className="stat-label">{t.statAvailable}</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">~{avgWait} min</div>
          <div className="stat-label">{t.statWait}</div>
        </div>
      </div>
    </section>
  );
}