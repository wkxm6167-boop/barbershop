import { useState } from "react";
import { X, User, Phone } from "lucide-react";
import { TIME_SLOTS } from "../data/mockData";
import { formatMoney } from "../utils/format";

export default function BookingModal({ isOpen, onClose, barbers, initialBarberId, t, onSubmit }) {
  const [formData, setFormData] = useState({
    barberId: initialBarberId || barbers[0]?.id,
    serviceKey: "fade",
    date: new Date().toISOString().split("T")[0],
    time: "18:30",
    clientName: "",
    phone: "",
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData((prev) => ({ ...prev, clientName: "", phone: "" }));
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <div className="modal-header">
          <h3 className="modal-title">{t.bookingTitle}</h3>
          <button type="button" onClick={onClose} className="btn btn-outline">
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>{t.barberLabel}</label>
            <select
              value={formData.barberId || ""}
              onChange={(e) => setFormData((prev) => ({ ...prev, barberId: e.target.value }))}
              className="form-input"
            >
              {barbers.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name} — {formatMoney(b.price)} {t.sum}
                </option>
              ))}
            </select>
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label>{t.dateLabel}</label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData((prev) => ({ ...prev, date: e.target.value }))}
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label>{t.timeLabel}</label>
              <select
                value={formData.time}
                onChange={(e) => setFormData((prev) => ({ ...prev, time: e.target.value }))}
                className="form-input"
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>{t.nameLabel}</label>
            <div className="input-icon-wrap">
              <User size={15} className="input-icon" />
              <input
                type="text"
                value={formData.clientName}
                onChange={(e) => setFormData((prev) => ({ ...prev, clientName: e.target.value }))}
                placeholder={t.namePlaceholder}
                required
                className="form-input has-icon"
              />
            </div>
          </div>

          <div className="form-group">
            <label>{t.phoneLabel}</label>
            <div className="input-icon-wrap">
              <Phone size={15} className="input-icon" />
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                placeholder="+998 90 123 45 67"
                required
                className="form-input has-icon"
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-full">
            {t.confirmBooking}
          </button>
        </form>
      </div>
    </div>
  );
}