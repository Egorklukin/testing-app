import { Route, Routes } from "react-router";
import { LoginPage } from "./pages/LoginPage";
import { ProfilePage, StatisticsPage } from "./pages/StudentPages";
import { StudentLayout } from "./components/Layouts/StudentLayout";
import { NotFoundPage } from "./pages/NotFoundPage";
import { AdminLayout } from "./components/Layouts/AdminLayout";
import {
  AdminMainPage,
  AdminTestsPage,
  AdminUsersPage,
} from "./pages/AdminPages";
import { TestsPage } from "./pages/TestsPage";
import { TestPage } from "./pages/TestPage";
import { useState } from "react";
import type { User } from "./utils/types";
import { ProtectedRoute } from "./components/ProtectedRoute";

const STORAGE_KEY = "role";
function getSavedUser(): User | null {
  const currentUser =
    localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY);
  return currentUser === "student" || currentUser === "admin"
    ? currentUser
    : null;
}
function App() {
  const [auth, isAuth] = useState(false);
  const [user, setUser] = useState<User | null>(getSavedUser);

  function login(role: User, remember: boolean) {
    remember
      ? localStorage.setItem(STORAGE_KEY, role)
      : sessionStorage.setItem(STORAGE_KEY, role);
    setUser(role);
  }

  function logout() {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }

  return (
    <>
      <Routes>
        <Route
          path="/login"
          element={<LoginPage role={user} login={login} />}
        />
        <Route element={<ProtectedRoute role={user} allow="admin" />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminMainPage logout={logout} />} />
            <Route path="tests" element={<AdminTestsPage />} />
            <Route path="users" element={<AdminUsersPage />} />
          </Route>
        </Route>
        <Route element={<ProtectedRoute role={user} allow="student" />}>
          <Route path="/student" element={<StudentLayout />}>
            <Route path="tests" element={<TestsPage />} />
            <Route path="tests/:testId" element={<TestPage />} />
            <Route path="stats" element={<StatisticsPage />} />
            <Route path="profile" element={<ProfilePage logout={logout} />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;
