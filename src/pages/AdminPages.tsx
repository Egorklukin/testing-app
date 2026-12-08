import { useAuth } from "../hooks/useAuth";

export function AdminMainPage() {
  const { logout } = useAuth();
  return (
    <main>
      <h1>Личный кабинет администратора</h1>
      <p>Страница находится в разработке.</p>
      <button onClick={logout}>Выйти</button>
    </main>
  );
}
export function AdminTestsPage() {
  return (
    <main>
      <h1>управление тестированиями</h1>
      <p>Страница находится в разработке.</p>
    </main>
  );
}

export function AdminUsersPage() {
  return (
    <main>
      <h1>управление пользователями</h1>
      <p>Страница находится в разработке.</p>
    </main>
  );
}
