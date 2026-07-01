import { useEffect, useState } from 'react';
import axios from 'axios';
import { FaShieldAlt } from 'react-icons/fa';

const SchemesPage = () => {
  const [schemes, setSchemes] = useState([]);

  useEffect(() => {
    const fetchSchemes = async () => {
      try {
        const res = await axios.get('/api/data/schemes', { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
        setSchemes(res.data.schemes || []);
      } catch (error) {
        console.error(error);
      }
    };
    fetchSchemes();
  }, []);

  return (
    <div className="space-y-8">
      <section className="rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-soft backdrop-blur-xl">
        <h1 className="text-3xl font-semibold text-slate-900">Government schemes</h1>
        <p className="mt-3 text-slate-600">Discover relevant healthcare schemes, eligibility, benefits, documents, and application steps.</p>
      </section>
      <section className="grid gap-6 md:grid-cols-2">
        {schemes.map((scheme) => (
          <div key={scheme._id} className="rounded-[28px] border border-slate-200 bg-white/80 p-6 shadow-sm">
            <div className="mb-3 flex items-center gap-3 text-health"><FaShieldAlt className="text-xl" /><h3 className="text-xl font-semibold text-slate-900">{scheme.title}</h3></div>
            <p className="text-sm text-slate-500">Category: {scheme.category}</p>
            <p className="mt-4 text-sm text-slate-600">Eligibility: {scheme.eligibility}</p>
            <p className="mt-2 text-sm text-slate-600">Benefits: {scheme.benefits}</p>
            <p className="mt-2 text-sm text-slate-600">Documents: {scheme.documents}</p>
            <p className="mt-2 text-sm text-slate-600">Process: {scheme.applicationProcess}</p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default SchemesPage;
