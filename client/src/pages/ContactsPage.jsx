import { useEffect, useState } from 'react';
import axios from 'axios';

const ContactsPage = () => {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({ name: '', relationship: '', phone: '', address: '', notes: '' });
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem('token');

  const fetchContacts = async () => {
    try {
      const res = await axios.get('/api/data/contacts', { headers: { Authorization: `Bearer ${token}` } });
      setContacts(res.data.contacts || []);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      await axios.post('/api/data/contacts', form, { headers: { Authorization: `Bearer ${token}` } });
      setForm({ name: '', relationship: '', phone: '', address: '', notes: '' });
      fetchContacts();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/data/contacts/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      fetchContacts();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="space-y-8">
      <section className="rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-soft">
        <h1 className="text-3xl font-semibold text-slate-900">Emergency contacts</h1>
        <p className="mt-3 text-slate-600">Store critical contacts for trusted family members, caregivers, and local help.</p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.9fr_0.7fr]">
        <div className="rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-soft">
          <h2 className="text-2xl font-semibold text-slate-900">Saved contacts</h2>
          <div className="mt-6 space-y-4">
            {contacts.length ? contacts.map((contact) => (
              <div key={contact._id} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{contact.name}</h3>
                    <p className="text-sm text-slate-600">{contact.relationship}</p>
                  </div>
                  <button onClick={() => handleDelete(contact._id)} className="rounded-full bg-rose-500 px-4 py-2 text-sm font-semibold text-white">Delete</button>
                </div>
                <div className="mt-3 text-sm text-slate-600">Phone: {contact.phone}</div>
                <div className="mt-2 text-sm text-slate-600">Address: {contact.address}</div>
                {contact.notes ? <div className="mt-2 text-sm text-slate-500">Notes: {contact.notes}</div> : null}
              </div>
            )) : <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-slate-500">No emergency contacts saved yet.</div>}
          </div>
        </div>

        <div className="rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-soft">
          <h2 className="text-2xl font-semibold text-slate-900">Add emergency contact</h2>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-700">Name</label>
              <input name="name" value={form.name} onChange={handleChange} required className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-brand-500" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Relationship</label>
              <input name="relationship" value={form.relationship} onChange={handleChange} className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-brand-500" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Phone</label>
              <input name="phone" value={form.phone} onChange={handleChange} required className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-brand-500" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Address</label>
              <input name="address" value={form.address} onChange={handleChange} className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-brand-500" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Notes</label>
              <textarea name="notes" value={form.notes} onChange={handleChange} rows="4" className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-brand-500" />
            </div>
            <button type="submit" disabled={loading} className="mt-4 w-full rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-600">
              {loading ? 'Saving...' : 'Save contact'}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default ContactsPage;
