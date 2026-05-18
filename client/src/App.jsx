import { useMemo, useState } from "react";

import DashboardLayout from "./layouts/DashboardLayout";
import ApplicantsPage from "./pages/ApplicantsPage";
import DashboardPage from "./pages/DashboardPage";
import JobsPage from "./pages/JobsPage";
import LoginPage from "./pages/LoginPage";
import ReportsPage from "./pages/ReportsPage";

const AUTH_STORAGE_KEY = "smartResumeAuth";

export default function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [authUser, setAuthUser] = useState(() => {
    const storedUser = window.localStorage.getItem(AUTH_STORAGE_KEY);
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const currentLabel = useMemo(() => {
    if (currentPage === "applicants") return "Applicants";
    if (currentPage === "jobs") return "Jobs";
    if (currentPage === "reports") return "Reports";
    return "Dashboard";
  }, [currentPage]);

  const pageContent = useMemo(() => {
    if (currentPage === "applicants") return <ApplicantsPage />;
    if (currentPage === "jobs") return <JobsPage />;
    if (currentPage === "reports") return <ReportsPage />;
    return <DashboardPage />;
  }, [currentPage]);

  function handleLogin(user) {
    window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    setAuthUser(user);
  }

  function handleLogout() {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
    setAuthUser(null);
    setCurrentPage("dashboard");
  }

  if (!authUser) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <DashboardLayout currentPage={currentPage} currentLabel={currentLabel} onNavigate={setCurrentPage} onLogout={handleLogout}>
      {pageContent}
    </DashboardLayout>
  );
}
