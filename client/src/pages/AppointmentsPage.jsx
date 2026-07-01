import { useEffect, useState } from 'react';
import axios from 'axios';

const AppointmentsPage = () => {
  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState({ provider: '', specialization: '', date: '', reason: '', notes: '' });
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem('token');

  const fetchAppointments = async () => {
    try {
      const res = await axios.get('/api/data/appointments', { headers: { Authorization: `Bearer ${token}` } });
      setAppointments(res.data.appointments || []);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      await axios.post('/api/data/appointments', form, { headers: { Authorization: `Bearer ${token}` } });
      setForm({ provider: '', specialization: '', date: '', reason: '', notes: '' });
      fetchAppointments();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/data/appointments/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      fetchAppointments();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="space-y-8">
      <section className="rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-soft">
        <h1 className="text-3xl font-semibold text-slate-900">Appointments</h1>
        <p className="mt-3 text-slate-600">Schedule follow-ups with local healthcare providers and keep your care plan organized.</p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.9fr_0.7fr]">
        <div className="rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-soft">
          <h2 className="text-2xl font-semibold text-slate-900">Upcoming appointments</h2>
          <div className="mt-6 space-y-4">
            {appointments.length ? appointments.map((item) => (
              <div key={item._id} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{item.provider}</h3>
                    <p className="text-sm text-slate-600">{item.specialization || 'General care'}</p>
                  </div>
                  <button onClick={() => handleDelete(item._id)} className="rounded-full bg-rose-500 px-4 py-2 text-sm font-semibold text-white">Cancel</button>
                </div>
                <div className="mt-3 text-sm text-slate-600">{new Date(item.date).toLocaleString()}</div>
                <div className="mt-2 text-sm text-slate-600">Reason: {item.reason || 'Routine checkup'}</div>
                {item.notes ? <div className="mt-2 text-sm text-slate-500">Notes: {item.notes}</div> : null}
              </div>
            )) : <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-slate-500">No appointments scheduled yet.</div>}
          </div>
        </div>

        <div className="rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-soft">
          <h2 className="text-2xl font-semibold text-slate-900">Book a new appointment</h2>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-700">Provider</label>
              <input name="provider" value={form.provider} onChange={handleChange} required className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-brand-500" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Specialization</label>
              <input name="specialization" value={form.specialization} onChange={handleChange} className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-brand-500" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Date & time</label>
              <input name="date" type="datetime-local" value={form.date} onChange={handleChange} required className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-brand-500" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Reason</label>
              <input name="reason" value={form.reason} onChange={handleChange} className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-brand-500" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Notes</label>
              <textarea name="notes" value={form.notes} onChange={handleChange} rows="4" className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-brand-500" />
            </div>
            <button type="submit" disabled={loading} className="mt-4 w-full rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-600">
              {loading ? 'Saving...' : 'Schedule appointment'}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default AppointmentsPage;
