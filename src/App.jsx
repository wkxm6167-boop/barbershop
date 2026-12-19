import { useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BarberCard from "./components/BarberCard";
import BookingModal from "./components/BookingModal";
import LoginModal from "./components/LoginModal";
import ToastContainer from "./components/ToastContainer";
import { BARBERS } from "./data/mockData";
import { TRANSLATIONS } from "./data/translations";

export default function App() {
  const [lang, setLang] = useState("uz");
  const [darkMode, setDarkMode] = useState(true);
  const [filter, setFilter] = useState("all");
  const [selectedBarberId, setSelectedBarberId] = useState(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.uz;

  const addToast = (message) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3000);
  };

  const filteredBarbers = useMemo(() => {
    const list = [...BARBERS];
    if (filter === "available") {
      return list.filter((b) => b.available !== false);
    }
    if (filter === "price") {
      return list.sort((a, b) => Number(a.price || 0) - Number(b.price || 0));
    }
    return list;
  }, [filter]);

  const availableCount = BARBERS.filter((b) => b.available !== false).length;

  const handleOpenBooking = () => {
    setSelectedBarberId(BARBERS[0]?.id || null);
    setIsBookingOpen(true);
  };

  const handleOpenBookingForBarber = (barberId) => {
    setSelectedBarberId(barberId);
    setIsBookingOpen(true);
  };

  const handleBookingSubmit = () => {
    setIsBookingOpen(false);
    addToast(t.bookingSuccess || "Navbat muvaffaqiyatli qabul qilindi!");
  };

  const handleLogin = (username, password) => {
    if (username === "admin" && password === "1234") {
      setIsLoginOpen(false);
      addToast(t.loginSuccess || "Admin panelga kirdingiz!");
      return true;
    }
    return false;
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      <Navbar
        lang={lang}
        setLang={setLang}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenLogin={() => setIsLoginOpen(true)}
        t={t}
      />

      <main>
        <Hero
          barbersCount={BARBERS.length}
          availableCount={availableCount}
          avgWait={27}
          onOpenBooking={handleOpenBooking}
          t={t}
        />

        <section id="barbers" className="container">
          <div className="section-header">
            <h2>{t.barbersTitle}</h2>
            <p>{t.barbersSubtitle}</p>
          </div>

          <div className="filter-bar">
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={filter === "all" ? "filter-btn active" : "filter-btn"}
            >
              {t.filterAll || "Barchasi"}
            </button>
            <button
              type="button"
              onClick={() => setFilter("available")}
              className={filter === "available" ? "filter-btn active" : "filter-btn"}
            >
              {t.filterAvailable || "Hozir bo'sh"}
            </button>
            <button
              type="button"
              onClick={() => setFilter("price")}
              className={filter === "price" ? "filter-btn active" : "filter-btn"}
            >
              {t.filterPrice || "Narx bo'yicha"}
            </button>
          </div>

          <div className="barbers-grid">
            {filteredBarbers.map((barber) => (
              <BarberCard
                key={barber.id}
                barber={barber}
                onSelectBarber={handleOpenBookingForBarber}
                t={t}
              />
            ))}
          </div>
        </section>
      </main>

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        barbers={BARBERS}
        initialBarberId={selectedBarberId}
        t={t}
        onSubmit={handleBookingSubmit}
      />

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLogin={handleLogin}
        t={t}
      />

      <ToastContainer toasts={toasts} />
    </div>
  );
}