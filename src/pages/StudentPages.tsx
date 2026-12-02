export function StatisticsPage() {
  return <h1>Статистика</h1>;
}
export function ProfilePage({ logout }: { logout: () => void }) {
  return (
    <>
      <h1>Профиль</h1>
      <button onClick={logout}>Выйти</button>
    </>
  );
}
