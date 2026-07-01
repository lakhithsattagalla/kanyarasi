import { useEffect, useState } from 'react';
import axios from 'axios';

const RemindersPage = () => {
  const [reminders, setReminders] = useState([]);
  const [form, setForm] = useState({ medicineName: '', dosage: '', frequency: '', schedule: '', notes: '' });
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem('token');

  const fetchReminders = async () => {
    try {
      const res = await axios.get('/api/data/reminders', { headers: { Authorization: `Bearer ${token}` } });
      setReminders(res.data.reminders || []);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchReminders();
  }, []);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const scheduleDates = form.schedule.split(',').map((item) => new Date(item.trim())).filter(Boolean);
      await axios.post('/api/data/reminders', { ...form, schedule: scheduleDates }, { headers: { Authorization: `Bearer ${token}` } });
      setForm({ medicineName: '', dosage: '', frequency: '', schedule: '', notes: '' });
      fetchReminders();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/data/reminders/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      fetchReminders();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="space-y-8">
      <section className="rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-soft">
        <h1 className="text-3xl font-semibold text-slate-900">Medicine reminders</h1>
        <p className="mt-3 text-slate-600">Keep your medication schedule organized with automated reminders.</p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.9fr_0.7fr]">
        <div className="rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-soft">
          <h2 className="text-2xl font-semibold text-slate-900">Active reminders</h2>
          <div className="mt-6 space-y-4">
            {reminders.length ? reminders.map((reminder) => (
              <div key={reminder._id} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{reminder.medicineName}</h3>
                    <p className="text-sm text-slate-600">{reminder.dosage} • {reminder.frequency}</p>
                  </div>
                  <button onClick={() => handleDelete(reminder._id)} className="rounded-full bg-rose-500 px-4 py-2 text-sm font-semibold text-white">Remove</button>
                </div>
                <div className="mt-3 text-sm text-slate-600">Schedule: {reminder.schedule?.map((date) => new Date(date).toLocaleString()).join(', ')}</div>
                {reminder.notes ? <div className="mt-2 text-sm text-slate-500">Notes: {reminder.notes}</div> : null}
              </div>
            )) : <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-slate-500">No reminders added yet.</div>}
          </div>
        </div>

        <div className="rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-soft">
          <h2 className="text-2xl font-semibold text-slate-900">Add a reminder</h2>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-700">Medicine</label>
              <input name="medicineName" value={form.medicineName} onChange={handleChange} required className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-brand-500" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Dosage</label>
              <input name="dosage" value={form.dosage} onChange={handleChange} className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-brand-500" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Frequency</label>
              <input name="frequency" value={form.frequency} onChange={handleChange} className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-brand-500" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Schedule dates</label>
              <input name="schedule" value={form.schedule} onChange={handleChange} placeholder="2026-06-30T08:00, 2026-07-01T08:00" className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-brand-500" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Notes</label>
              <textarea name="notes" value={form.notes} onChange={handleChange} rows="4" className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-brand-500" />
            </div>
            <button type="submit" disabled={loading} className="mt-4 w-full rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-600">
              {loading ? 'Saving...' : 'Add reminder'}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default RemindersPage;
