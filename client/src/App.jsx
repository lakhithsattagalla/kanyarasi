import { Routes, Route, Navigate } from 'react-router-dom';
import { useMemo, useState } from 'react';
import Layout from './layouts/Layout';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import ChatPage from './pages/ChatPage';
import ReportsPage from './pages/ReportsPage';
import SchemesPage from './pages/SchemesPage';
import HospitalsPage from './pages/HospitalsPage';
import AppointmentsPage from './pages/AppointmentsPage';
import RemindersPage from './pages/RemindersPage';
import ContactsPage from './pages/ContactsPage';
import NotificationsPage from './pages/NotificationsPage';

const getStoredUser = () => {
  try {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  } catch (error) {
    localStorage.removeItem('user');
    return null;
  }
};

function App() {
  const [user, setUser] = useState(() => getStoredUser());
  const [token, setToken] = useState(() => localStorage.getItem('token'));

  const authValue = useMemo(() => ({ user, token, setUser, setToken }), [user, token]);

  return (
    <Routes>
      <Route path="/" element={<Layout auth={authValue} />}>
        <Route index element={<HomePage />} />
        <Route path="login" element={token ? <Navigate to="/dashboard" replace /> : <LoginPage auth={authValue} />} />
        <Route path="register" element={token ? <Navigate to="/dashboard" replace /> : <RegisterPage auth={authValue} />} />
        <Route path="dashboard" element={token ? <DashboardPage auth={authValue} /> : <Navigate to="/login" replace />} />
        <Route path="chat" element={token ? <ChatPage auth={authValue} /> : <Navigate to="/login" replace />} />
        <Route path="reports" element={token ? <ReportsPage auth={authValue} /> : <Navigate to="/login" replace />} />
        <Route path="schemes" element={token ? <SchemesPage auth={authValue} /> : <Navigate to="/login" replace />} />
        <Route path="hospitals" element={token ? <HospitalsPage auth={authValue} /> : <Navigate to="/login" replace />} />
        <Route path="appointments" element={token ? <AppointmentsPage auth={authValue} /> : <Navigate to="/login" replace />} />
        <Route path="reminders" element={token ? <RemindersPage auth={authValue} /> : <Navigate to="/login" replace />} />
        <Route path="contacts" element={token ? <ContactsPage auth={authValue} /> : <Navigate to="/login" replace />} />
        <Route path="notifications" element={token ? <NotificationsPage auth={authValue} /> : <Navigate to="/login" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
