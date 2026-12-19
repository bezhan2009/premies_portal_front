import React from "react";
import { animateHorizon } from "./loginHorizon.js";

const icon = (children) => (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{children}</svg>
);
const USER = icon(<><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>);
const LOCK = icon(<><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>);
const SHIELD = icon(<><path d="M20 13c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V6l8-3 8 3z" /><path d="m9 12 2 2 4-4" /></>);
const ARROW = icon(<><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>);
const EYE = icon(<><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>);
const EYE_OFF = icon(<><path d="M10 5.2A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-2.7 3.6M6.6 6.6A16 16 0 0 0 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2" /><path d="m3 3 18 18" /></>);

function Horizon() {
  const canvas = React.useRef(null);
  React.useEffect(() => (canvas.current ? animateHorizon(canvas.current) : undefined), []);
  return <canvas ref={canvas} aria-hidden="true" className="lh-horizon" />;
}

/** Presentation of the login page only; signing in stays in LoginPage. */
export default function LoginView({ username, password, error, loading, showPassword, onUsername, onPassword, onTogglePassword, onSubmit }) {
  return (
    <div className="login-wrapper daily-login lh" data-login-surface>
      <div className="login-card lh-card">
        <aside className="lh-scene">
          <span className="lh-brand">ACTIV DAILY</span>
          <div className="lh-sky"><Horizon /></div>
          <div className="lh-about">
            <span className="lh-badge">{SHIELD}Доступ для сотрудников</span>
            <h2>Вся работа с клиентом — в одном окне.</h2>
            <p>Клиенты, карты, кредиты, депозиты и отчёты ActivBank.</p>
          </div>
        </aside>

        <form className="lh-form" onSubmit={onSubmit}>
          <h1>С возвращением</h1>
          <p className="lh-lead">Войдите в рабочее пространство Activ Daily</p>

          <label className="lh-label" htmlFor="daily-login-username">{USER}Имя пользователя</label>
          <input id="daily-login-username" className="lh-input" type="text" name="username" autoComplete="username" autoFocus
            value={username} onChange={(e) => onUsername(e.target.value)} placeholder="Введите логин" required disabled={loading} />

          <label className="lh-label" htmlFor="daily-login-password">{LOCK}Пароль</label>
          <span className="lh-password">
            <input id="daily-login-password" className="lh-input" type={showPassword ? "text" : "password"} name="current-password" autoComplete="current-password"
              value={password} onChange={(e) => onPassword(e.target.value)} placeholder="Введите пароль" required disabled={loading} />
            <button type="button" className="lh-eye" onClick={onTogglePassword} disabled={loading} aria-pressed={showPassword}
              aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}>{showPassword ? EYE_OFF : EYE}</button>
          </span>

          <p className="lh-error" role="alert">{error}</p>

          <button type="submit" className="lh-submit" disabled={loading}>
            {loading ? <span className="lh-spin" aria-hidden="true" /> : ARROW}{loading ? "Вход…" : "Войти"}
          </button>
          <p className="lh-foot">© {new Date().getFullYear()} ActivBank. Все права защищены.</p>
        </form>
      </div>
    </div>
  );
}
