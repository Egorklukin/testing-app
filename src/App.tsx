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
import { ProtectedRoute } from "./components/ProtectedRoute";
import { ResultPage } from "./pages/ResultPage";
import { useAuth } from "./hooks/useAuth";

function App() {
  const { role } = useAuth();
  return (
    <>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<ProtectedRoute allow="admin" />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminMainPage />} />
            <Route path="tests" element={<AdminTestsPage />} />
            <Route path="users" element={<AdminUsersPage />} />
          </Route>
        </Route>
        <Route element={<ProtectedRoute allow="student" />}>
          <Route path="/student" element={<StudentLayout />}>
            <Route path="tests" element={<TestsPage />} />
            <Route path="tests/:testId" element={<TestPage />} />
            <Route path="stats" element={<StatisticsPage />} />
            <Route path="result" element={<ResultPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;
