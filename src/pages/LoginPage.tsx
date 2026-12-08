import { useContext, useState, type HtmlHTMLAttributes } from "react";
import { Navigate, replace, useNavigate } from "react-router";
import type { User } from "../utils/types";
import { useAuth } from "../hooks/useAuth";
export function LoginPage() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const { login, logout } = useAuth();
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    let nextRole: User;

    if (name === "student" && password === "123456") {
      nextRole = "student";
    } else if (name === "admin" && password === "123456") {
      nextRole = "admin";
    } else {
      setError("Неверный логин или пароль");
      return;
    }

    setError("");
    login(nextRole, remember);
    navigate(setRoute(nextRole), { replace: true });
  };
  function setRoute(role: User | null) {
    return role === "admin" ? "/admin" : "/student/tests";
  }

  return (
    <main>
      <h1>Добро пожаловать!</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="username">Логин</label>

          <input
            id="username"
            autoComplete="username"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="password">Пароль</label>

          <input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>

        <label>
          <input
            type="checkbox"
            checked={remember}
            onChange={(event) => setRemember(event.target.checked)}
          />
          Запомнить меня
        </label>

        {error && <p role="alert">{error}</p>}

        <button type="submit">Войти</button>
      </form>
    </main>
  );
}
