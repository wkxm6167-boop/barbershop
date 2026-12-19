
import { useState } from "react";
import { X, Lock } from "lucide-react";

export default function LoginModal({ isOpen, onClose, onLogin, t }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = onLogin(username, password);
    if (!ok) {
      setError(t?.loginError || "Login yoki parol noto'g'ri");
    } else {
      setError("");
      setUsername("");
      setPassword("");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <div className="modal-header">
          <h3 className="modal-title" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Lock size={18} color="#f59e0b" />
            <span>{t?.adminLogin || "Admin kirish"}</span>
          </h3>
          <button type="button" onClick={onClose} className="btn btn-outline">
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>{t?.usernameLabel || "Login"}</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label>{t?.passwordLabel || "Parol"}</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••"
              required
              className="form-input"
            />
          </div>

          {error && <p className="error-text">{error}</p>}

          <button type="submit" className="btn btn-primary btn-full">
            {t?.loginBtn || "Kirish"}
          </button>
        </form>
      </div>
    </div>
  );
}