import { formatMoney } from "../utils/format";

export default function BarberCard({ barber, onSelectBarber, t }) {
  return (
    <article className="card">
      <img src={barber.photo} alt={barber.name} />
      <div className="card-body">
        <div className="barber-top">
          <h3 className="barber-name">{barber.name}</h3>
          <span>★ {barber.rating}</span>
        </div>
        <p className="barber-role">{barber.role}</p>

        <div className="barber-footer">
          <span className="barber-price">
            {formatMoney(barber.price)} {t.sum}
          </span>
          <button
            type="button"
            onClick={() => onSelectBarber(barber.id)}
            className="btn btn-primary"
          >
            {t.bookNow}
          </button>
        </div>
      </div>
    </article>
  );
}