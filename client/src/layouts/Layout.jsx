import { NavLink, Outlet } from 'react-router-dom';
import { FaHeartbeat, FaHome, FaUserMd, FaClipboardList, FaHospital, FaShieldAlt } from 'react-icons/fa';

const Layout = ({ auth }) => {
  const { user, token, setUser, setToken } = auth;

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-cyan-50 to-blue-100 text-slate-800">
      <header className="sticky top-0 z-20 border-b border-white/60 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <NavLink to="/" className="flex items-center gap-3 text-xl font-semibold text-slate-900">
            <div className="rounded-2xl bg-brand-500 p-2 text-white shadow-soft">
              <FaHeartbeat />
            </div>
            AI Rural Healthcare Guardian
          </NavLink>
          <nav className="hidden items-center gap-6 md:flex">
            <NavLink to="/" className="text-sm font-medium hover:text-brand-600">Home</NavLink>
            {token ? (
              <>
                <NavLink to="/dashboard" className="text-sm font-medium hover:text-brand-600">Dashboard</NavLink>
                <NavLink to="/chat" className="text-sm font-medium hover:text-brand-600">Chat</NavLink>
                <NavLink to="/reports" className="text-sm font-medium hover:text-brand-600">Reports</NavLink>
                <NavLink to="/schemes" className="text-sm font-medium hover:text-brand-600">Schemes</NavLink>
                <NavLink to="/hospitals" className="text-sm font-medium hover:text-brand-600">Hospitals</NavLink>
                <NavLink to="/appointments" className="text-sm font-medium hover:text-brand-600">Appointments</NavLink>
                <NavLink to="/reminders" className="text-sm font-medium hover:text-brand-600">Reminders</NavLink>
                <NavLink to="/contacts" className="text-sm font-medium hover:text-brand-600">Contacts</NavLink>
                <NavLink to="/notifications" className="text-sm font-medium hover:text-brand-600">Notifications</NavLink>
                <button onClick={handleLogout} className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Logout</button>
              </>
            ) : (
              <>
                <NavLink to="/login" className="rounded-full border border-brand-500 px-4 py-2 text-sm font-semibold text-brand-600">Login</NavLink>
                <NavLink to="/register" className="rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white">Sign Up</NavLink>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 bg-white/70 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
          <p>© 2026 AI Rural Healthcare Guardian. Built for accessible, equitable healthcare.</p>
          <div className="flex flex-wrap gap-4">
            <span className="flex items-center gap-2"><FaShieldAlt /> Secure & private</span>
            <span className="flex items-center gap-2"><FaUserMd /> AI-guided health support</span>
            <span className="flex items-center gap-2"><FaClipboardList /> Downloadable reports</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
