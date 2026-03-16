import { Route, Routes, Navigate, useLocation, useNavigate } from "react-router-dom";

import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";
import { StaffList } from "./components/StaffList";
import ImportExcelPage from "./pages/ImportExcelPage";

import AttestationPage from "./pages/AttestationPage";
import DocumentsPage from "./pages/DocumentsPage";
import TestPage from "./pages/TestPage";
import TariffPage from "./pages/TariffPage";
import GuidePage from "./pages/GuidePage";
import ReportsPage from "./pages/ReportsPage";

const pathToKey: Record<string, string> = {
  "/staff": "staff",
  "/attestation": "attestation",
  "/documents": "documents",
  "/test": "test",
  "/tariff": "tariff",
  "/guide": "guide",
  "/reports": "reports",
  "/import": "import",
};

const keyToPath: Record<string, string> = {
  staff: "/staff",
  attestation: "/attestation",
  documents: "/documents",
  test: "/test",
  tariff: "/tariff",
  guide: "/guide",
  reports: "/reports",
  import: "/import",
};

const titles: Record<string, string> = {
  staff: "Сотрудники",
  attestation: "Аттестация",
  documents: "Сбор документов",
  test: "Тестирование (ОЗП)",
  tariff: "Тариф (1 сентября / 5 января)",
  guide: "Руководство",
  reports: "Отчеты",
  import: "Импорт Excel",
};

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();

  const activeMenuItem = pathToKey[location.pathname] ?? "staff";
  const pageTitle = titles[activeMenuItem] ?? "Сотрудники";

  const handleMenuClick = (key: string) => {
    navigate(keyToPath[key] ?? "/staff");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <Sidebar activeItem={activeMenuItem} onItemClick={handleMenuClick} />

      {/* Main Content Area */}
      <div className="ml-64">
        {/* Header */}
        <Header title={pageTitle} />

        {/* Page Content */}
        <main className="pt-16">
          <div className="p-8">
            <Routes>
              <Route path="/" element={<Navigate to="/staff" replace />} />

              <Route path="/staff" element={<StaffList />} />
              <Route path="/attestation" element={<AttestationPage />} />
              <Route path="/documents" element={<DocumentsPage />} />
              <Route path="/test" element={<TestPage />} />
              <Route path="/tariff" element={<TariffPage />} />
              <Route path="/guide" element={<GuidePage />} />
              <Route path="/reports" element={<ReportsPage />} />
              <Route path="/import" element={<ImportExcelPage />} />

              <Route path="*" element={<div>404</div>} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
}
