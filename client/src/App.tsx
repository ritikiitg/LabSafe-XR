import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useUserStore } from './stores/userStore';
import RoleSelectPage from './pages/RoleSelectPage';
import AccessPage from './pages/AccessPage';
import CatalogPage from './pages/CatalogPage';
import LessonBriefPage from './pages/LessonBriefPage';
import XRSessionPage from './pages/XRSessionPage';
import AssessmentPage from './pages/AssessmentPage';
import ResultsPage from './pages/ResultsPage';
import ProfilePage from './pages/ProfilePage';
import TeacherDashboardPage from './pages/TeacherDashboardPage';
import './index.css';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isLoggedIn = useUserStore((s) => s.isLoggedIn);
  if (!isLoggedIn) return <Navigate to="/" replace />;
  return <>{children}</>;
}

// Map settings to actual DOM side-effects
const TEXT_SIZE_MAP = { small: '14px', medium: '16px', large: '20px' };

function App() {
  const settings = useUserStore((s) => s.settings);

  // Apply settings to the DOM whenever they change
  useEffect(() => {
    const root = document.documentElement;
    root.style.fontSize = TEXT_SIZE_MAP[settings.textSize] || '16px';
    root.classList.toggle('high-contrast', settings.highContrast);
  }, [settings.textSize, settings.highContrast]);

  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/" element={<RoleSelectPage />} />
        <Route path="/access" element={<AccessPage />} />

        {/* Protected */}
        <Route path="/catalog" element={<ProtectedRoute><CatalogPage /></ProtectedRoute>} />
        <Route path="/teacher" element={<ProtectedRoute><TeacherDashboardPage /></ProtectedRoute>} />
        <Route path="/lesson/:moduleId" element={<ProtectedRoute><LessonBriefPage /></ProtectedRoute>} />
        <Route path="/xr/:moduleId" element={<ProtectedRoute><XRSessionPage /></ProtectedRoute>} />
        <Route path="/assessment/:moduleId" element={<ProtectedRoute><AssessmentPage /></ProtectedRoute>} />
        <Route path="/results/:moduleId" element={<ProtectedRoute><ResultsPage /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
