import { useContext } from "react";
import { useAuth } from "../hooks/useAuth";

export function StatisticsPage() {
  return <h1>Статистика</h1>;
}
export function ProfilePage() {
  const { login, logout } = useAuth();
  return (
    <>
      <h1>Профиль</h1>
      <button onClick={logout}>Выйти</button>
    </>
  );
}
