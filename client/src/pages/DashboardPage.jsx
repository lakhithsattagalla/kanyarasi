import { useEffect, useState } from 'react';
import axios from 'axios';
import { FaHeartbeat, FaClipboardList, FaHospital, FaShieldAlt, FaBell } from 'react-icons/fa';

const DashboardPage = ({ auth }) => {
  const { user } = auth;
  const [reports, setReports] = useState([]);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await axios.get('/api/data/reports', { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
        setReports(res.data.reports || []);
      } catch (error) {
        console.error(error);
      }
    };
    fetchReports();
  }, []);

  return (
    <div className="space-y-8">
      <section className="rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-soft backdrop-blur-xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700"><FaHeartbeat /> Health dashboard</div>
            <h1 className="text-3xl font-semibold text-slate-900">Welcome back, {user?.name || 'there'}.</h1>
            <p className="mt-3 max-w-2xl text-slate-600">Monitor your health timeline, find care nearby, review reports, and access preventive guidance from one place.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-brand-50 p-4">
              <div className="text-sm text-brand-700">Reports</div>
              <div className="text-2xl font-semibold text-slate-900">{reports.length}</div>
            </div>
            <div className="rounded-2xl bg-accent/10 p-4">
              <div className="text-sm text-accent">Emergency alerts</div>
              <div className="text-2xl font-semibold text-slate-900">Ready</div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-soft">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-slate-900">Recent reports</h2>
            <a href="/reports" className="text-sm font-semibold text-brand-600">View all</a>
          </div>
          <div className="space-y-4">
            {reports.length ? reports.slice(0, 3).map((report) => (
              <div key={report._id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between">
                  <div className="font-semibold text-slate-900">{report.riskLevel}</div>
                  <div className="text-xs text-slate-500">{new Date(report.generatedAt).toLocaleDateString()}</div>
                </div>
                <p className="mt-2 text-sm text-slate-600">{report.summary}</p>
              </div>
            )) : <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-sm text-slate-500">No reports yet. Generate one from the chat workflow.</div>}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-soft">
            <div className="mb-4 flex items-center gap-3"><FaHospital className="text-brand-600" /> <h3 className="text-xl font-semibold">Quick actions</h3></div>
            <div className="space-y-3">
              <a href="/chat" className="block rounded-2xl bg-brand-50 p-4 text-sm font-semibold text-brand-700">Chat with the AI assistant</a>
              <a href="/hospitals" className="block rounded-2xl bg-slate-50 p-4 text-sm font-semibold text-slate-700">Find nearby hospitals</a>
              <a href="/schemes" className="block rounded-2xl bg-slate-50 p-4 text-sm font-semibold text-slate-700">Explore government schemes</a>
            </div>
          </div>
          <div className="rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-soft">
            <div className="mb-4 flex items-center gap-3"><FaBell className="text-accent" /> <h3 className="text-xl font-semibold">Care reminders</h3></div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">Hydration, nutrition, and medication reminders are available through the AI companion experience.</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
