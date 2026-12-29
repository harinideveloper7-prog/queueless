import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { QueueProvider } from './context/QueueContext';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CustomerDashboard from './pages/CustomerDashboard';
import ProviderDashboard from './pages/ProviderDashboard';

function TempDashboard({ title }) {
  const { currentUser, logout } = useAuth();
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="ink-card rounded-xl p-8 max-w-md w-full text-center space-y-4">
        <span className="font-mono-ticket text-xs font-bold uppercase text-[#146349]">
          LOGGED IN AS {currentUser?.role}
        </span>
        <h1 className="font-display text-2xl font-bold">{title}</h1>
        <p className="text-sm text-[#5c584f]">Welcome, {currentUser?.name}!</p>
        <button
          onClick={logout}
          className="ink-btn px-4 py-2 rounded-lg bg-[#161513] text-[#fffdf9] font-mono-ticket text-xs font-bold uppercase"
        >
          Logout
        </button>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <QueueProvider> 
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/customer"
            element={
              <ProtectedRoute allowedRole="customer">
                <CustomerDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/provider"
            element={
              <ProtectedRoute allowedRole="provider">
                <ProviderDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
      </QueueProvider>
    </AuthProvider>
  );
}